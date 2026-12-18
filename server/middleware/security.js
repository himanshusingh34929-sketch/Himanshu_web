import crypto from "node:crypto";
import helmet from "helmet";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import { logSecurityEvent } from "../utils/logger.js";

export function createHelmetMiddleware(isProd) {
  const helmetMw = helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        imgSrc: ["'self'", "data:"],
        frameSrc: ["https://www.openstreetmap.org"],
        connectSrc: ["'self'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: ["'none'"],
        objectSrc: ["'none'"],
        upgradeInsecureRequests: isProd ? [] : null,
      },
    },
    hsts: isProd
      ? { maxAge: 31536000, includeSubDomains: true, preload: true }
      : false,
    frameguard: { action: "deny" },
    noSniff: true,
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    crossOriginOpenerPolicy: { policy: "same-origin" },
    crossOriginEmbedderPolicy: false,
  });

  return (req, res, next) => {
    res.setHeader(
      "Permissions-Policy",
      "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
    );
    return helmetMw(req, res, next);
  };
}

export function createCorsMiddleware(allowedOrigins) {
  const allowedSet = new Set(allowedOrigins);
  return cors({
    origin(origin, callback) {
      // Allow same-origin / curl / server-to-server calls without Origin header
      if (!origin) return callback(null, true);
      if (allowedSet.has(origin)) return callback(null, true);
      logSecurityEvent("cors_blocked", { origin }, "warn");
      const err = new Error("Origin not allowed by CORS policy.");
      err.status = 403;
      return callback(err);
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "X-CSRF-Token", "Accept"],
    credentials: true,
    maxAge: 600,
  });
}

function signCsrfValue(nonce, secret) {
  const sig = crypto.createHmac("sha256", secret).update(nonce).digest("hex");
  return `${nonce}.${sig}`;
}

function verifySignedCsrfValue(signedValue, secret) {
  if (typeof signedValue !== "string" || !signedValue.includes(".")) return false;
  const parts = signedValue.split(".");
  if (parts.length !== 2) return false;
  const [nonce, providedSig] = parts;
  if (!nonce || !providedSig || nonce.length < 16) return false;
  const expectedSig = crypto.createHmac("sha256", secret).update(nonce).digest("hex");
  const a = Buffer.from(providedSig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function createCsrfHelpers(secret, isProd) {
  const cookieName = "ch_csrf";

  const issueToken = (req, res) => {
    const nonce = crypto.randomBytes(24).toString("hex");
    const signed = signCsrfValue(nonce, secret);
    res.cookie(cookieName, signed, {
      httpOnly: true,
      sameSite: "strict",
      secure: isProd,
      path: "/",
      maxAge: 60 * 60 * 1000,
    });
    return res.json({ csrfToken: signed });
  };

  const verifyCsrf = (req, res, next) => {
    const cookieVal = req.cookies?.[cookieName];
    const headerVal = req.get("X-CSRF-Token");

    if (
      !cookieVal ||
      !headerVal ||
      !verifySignedCsrfValue(cookieVal, secret) ||
      !verifySignedCsrfValue(headerVal, secret)
    ) {
      logSecurityEvent("csrf_validation_failed", { path: req.path, ip: req.ip }, "warn");
      return res.status(403).json({ error: "Invalid or missing CSRF token." });
    }

    const a = Buffer.from(cookieVal, "utf8");
    const b = Buffer.from(headerVal, "utf8");
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      logSecurityEvent("csrf_mismatch", { path: req.path, ip: req.ip }, "warn");
      return res.status(403).json({ error: "CSRF token mismatch." });
    }

    return next();
  };

  return { issueToken, verifyCsrf };
}

export function createRateLimiters(overrides = {}) {
  const apiLimiter = rateLimit({
    windowMs: overrides.windowMs || 15 * 60 * 1000,
    max: overrides.apiMax || 150,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
      logSecurityEvent("rate_limit_exceeded", { path: req.path, ip: req.ip }, "warn");
      res.status(429).json({
        error: "Too many requests. Please slow down and try again shortly.",
      });
    },
  });

  const writeLimiter = rateLimit({
    windowMs: overrides.windowMs || 15 * 60 * 1000,
    max: overrides.writeMax || 20,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
      logSecurityEvent("write_rate_limit_exceeded", { path: req.path, ip: req.ip }, "warn");
      res.status(429).json({
        error: "Too many submission attempts. Please wait a few minutes.",
      });
    },
  });

  return { apiLimiter, writeLimiter };
}

export function preventPathTraversal(req, res, next) {
  const raw = req.originalUrl || "";
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    logSecurityEvent("malformed_uri_rejected", { ip: req.ip }, "warn");
    return res.status(400).json({ error: "Malformed request URL." });
  }

  if (
    raw.includes("\0") ||
    decoded.includes("\0") ||
    decoded.includes("..") ||
    decoded.includes("\\")
  ) {
    logSecurityEvent("path_traversal_attempt", { path: raw, ip: req.ip }, "warn");
    return res.status(400).json({ error: "Invalid request path." });
  }

  // Block hidden dotfile access attempts such as /.env or /.git/config
  const pathOnly = decoded.split("?")[0];
  if (pathOnly.split("/").some((seg) => seg.startsWith(".") && seg.length > 1)) {
    logSecurityEvent("dotfile_access_blocked", { path: pathOnly, ip: req.ip }, "warn");
    return res.status(403).json({ error: "Access denied." });
  }

  return next();
}

export function enforceHttpsInProd(config) {
  return (req, res, next) => {
    if (config.isProd && config.forceHttps && !req.secure) {
      const host = req.get("host");
      if (host) {
        return res.redirect(301, `https://${host}${req.originalUrl}`);
      }
    }
    return next();
  };
}
