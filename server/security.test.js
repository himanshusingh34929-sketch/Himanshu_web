import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { loadConfig } from "./config/env.js";
import { createApp } from "./app.js";

function startTestServer(configOverrides = {}, appOptions = {}) {
  const config = loadConfig({
    nodeEnv: "test",
    port: 5055,
    allowedOrigins: "http://localhost:5173,http://localhost:4173",
    ...configOverrides,
  });
  const app = createApp(config, appOptions);
  const server = http.createServer(app);
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({
        server,
        baseUrl: `http://127.0.0.1:${addr.port}`,
      });
    });
  });
}

async function fetchCsrf(baseUrl) {
  const res = await fetch(`${baseUrl}/api/csrf-token`);
  assert.equal(res.status, 200);
  const setCookie = res.headers.get("set-cookie") || "";
  const cookiePair = setCookie.split(";")[0];
  const body = await res.json();
  return { csrfToken: body.csrfToken, cookie: cookiePair, setCookie };
}

test("Production config rejects missing or weak CSRF_SECRET", () => {
  assert.throws(() => {
    loadConfig({ nodeEnv: "production", csrfSecret: "" });
  }, /CSRF_SECRET/);
  assert.throws(() => {
    loadConfig({ nodeEnv: "production", csrfSecret: "short-secret" });
  }, /CSRF_SECRET/);
});

test("Security headers, CSP, and HSTS (prod) are enforced without X-Powered-By", async () => {
  const { server, baseUrl } = await startTestServer({
    nodeEnv: "production",
    csrfSecret: "a".repeat(64),
  });
  try {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("x-powered-by"), null);
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    assert.equal(res.headers.get("x-frame-options"), "DENY");
    assert.equal(
      res.headers.get("referrer-policy"),
      "strict-origin-when-cross-origin"
    );
    assert.match(res.headers.get("permissions-policy") || "", /camera=\(\)/);
    assert.match(
      res.headers.get("strict-transport-security") || "",
      /max-age=31536000/
    );
    const csp = res.headers.get("content-security-policy") || "";
    assert.match(csp, /default-src 'self'/);
    assert.match(csp, /object-src 'none'/);
    assert.match(csp, /frame-ancestors 'none'/);
  } finally {
    server.close();
  }
});

test("CSRF protection sets HttpOnly SameSite=Strict cookie and blocks missing/forged tokens", async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const { setCookie, csrfToken, cookie } = await fetchCsrf(baseUrl);
    assert.match(setCookie, /HttpOnly/i);
    assert.match(setCookie, /SameSite=Strict/i);
    assert.ok(csrfToken && csrfToken.includes("."));

    // Missing CSRF token -> 403
    const missingRes = await fetch(`${baseUrl}/api/newsletter`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "guest@example.com" }),
    });
    assert.equal(missingRes.status, 403);

    // Forged mismatch token -> 403
    const forgedRes = await fetch(`${baseUrl}/api/newsletter`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookie,
        "X-CSRF-Token": "forged.token",
      },
      body: JSON.stringify({ email: "guest@example.com" }),
    });
    assert.equal(forgedRes.status, 403);
  } finally {
    server.close();
  }
});

test("Newsletter rejects XSS/invalid email and accepts valid sanitized email", async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const { csrfToken, cookie } = await fetchCsrf(baseUrl);

    const xssRes = await fetch(`${baseUrl}/api/newsletter`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookie,
        "X-CSRF-Token": csrfToken,
      },
      body: JSON.stringify({ email: "<script>alert(1)</script>@evil.com" }),
    });
    assert.equal(xssRes.status, 400);

    const validRes = await fetch(`${baseUrl}/api/newsletter`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookie,
        "X-CSRF-Token": csrfToken,
      },
      body: JSON.stringify({ email: "  Diner@Example.COM " }),
    });
    assert.equal(validRes.status, 201);
    const data = await validRes.json();
    assert.equal(data.subscribed, true);
  } finally {
    server.close();
  }
});

test("Order endpoint prevents price tampering, mass assignment, and invalid items", async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const { csrfToken, cookie } = await fetchCsrf(baseUrl);

    // Attempted price tampering via extra field -> 400 strict schema rejection
    const tamperRes = await fetch(`${baseUrl}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookie,
        "X-CSRF-Token": csrfToken,
      },
      body: JSON.stringify({
        items: [{ id: "classic-cheese-burger", qty: 2, price: 1 }],
      }),
    });
    assert.equal(tamperRes.status, 400);

    // Unknown item ID -> 400
    const unknownRes = await fetch(`${baseUrl}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookie,
        "X-CSRF-Token": csrfToken,
      },
      body: JSON.stringify({
        items: [{ id: "nonexistent-item", qty: 1 }],
      }),
    });
    assert.equal(unknownRes.status, 400);

    // Valid order -> server computes authoritative INR prices (2 * 199 = 398, GST 20, Delivery 39 = 457)
    const okRes = await fetch(`${baseUrl}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookie,
        "X-CSRF-Token": csrfToken,
      },
      body: JSON.stringify({
        items: [{ id: "classic-cheese-burger", qty: 2 }],
      }),
    });
    assert.equal(okRes.status, 201);
    const order = await okRes.json();
    assert.equal(order.subtotal, 398);
    assert.equal(order.gst, 20);
    assert.equal(order.deliveryFee, 39);
    assert.equal(order.grandTotal, 457);
    assert.match(order.orderId, /^CH-[A-F0-9]{8}$/);
  } finally {
    server.close();
  }
});

test("CORS blocks untrusted origins and allows trusted origins", async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const blocked = await fetch(`${baseUrl}/api/health`, {
      headers: { Origin: "https://untrusted-site.example" },
    });
    assert.equal(blocked.status, 403);
    assert.equal(blocked.headers.get("access-control-allow-origin"), null);

    const allowed = await fetch(`${baseUrl}/api/health`, {
      headers: { Origin: "http://localhost:5173" },
    });
    assert.equal(allowed.status, 200);
    assert.equal(
      allowed.headers.get("access-control-allow-origin"),
      "http://localhost:5173"
    );
  } finally {
    server.close();
  }
});

function rawGet(baseUrl, rawPath) {
  const url = new URL(baseUrl);
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: url.hostname,
        port: Number(url.port),
        path: rawPath,
        method: "GET",
      },
      (res) => {
        res.resume();
        resolve({ status: res.statusCode });
      }
    );
    req.on("error", reject);
    req.end();
  });
}

test("Path traversal, dotfiles, oversized payloads, unsupported HTTP methods, and rate limits are blocked", async () => {
  const { server, baseUrl } = await startTestServer(
    {},
    { rateLimits: { windowMs: 60000, apiMax: 100, writeMax: 2 } }
  );
  try {
    // Valid SPA root serves 200 OK
    const rootRes = await fetch(`${baseUrl}/`);
    assert.equal(rootRes.status, 200);

    // Path traversal via raw un-normalized HTTP path -> 400
    const traversal = await rawGet(baseUrl, "/%2e%2e/package.json");
    assert.equal(traversal.status, 400);

    // Dotfile probe -> 403
    const dotfile = await rawGet(baseUrl, "/.env");
    assert.equal(dotfile.status, 403);

    // Unsupported method -> 405
    const badMethod = await fetch(`${baseUrl}/api/orders`, { method: "DELETE" });
    assert.equal(badMethod.status, 405);

    // Oversized JSON (>16kb) -> 413 without stack trace
    const { csrfToken, cookie } = await fetchCsrf(baseUrl);
    const hugeBody = JSON.stringify({ email: `${"a".repeat(20000)}@test.com` });
    const hugeRes = await fetch(`${baseUrl}/api/newsletter`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookie,
        "X-CSRF-Token": csrfToken,
      },
      body: hugeBody,
    });
    assert.equal(hugeRes.status, 413);
    const hugeText = await hugeRes.text();
    assert.doesNotMatch(hugeText, /node_modules|at /);

    // Rate limiting on write endpoint (writeMax = 2)
    for (let i = 0; i < 2; i++) {
      await fetch(`${baseUrl}/api/newsletter`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Cookie: cookie,
          "X-CSRF-Token": csrfToken,
        },
        body: JSON.stringify({ email: `user${i}@example.com` }),
      });
    }
    const limited = await fetch(`${baseUrl}/api/newsletter`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookie,
        "X-CSRF-Token": csrfToken,
      },
      body: JSON.stringify({ email: "user3@example.com" }),
    });
    assert.equal(limited.status, 429);
  } finally {
    server.close();
  }
});
