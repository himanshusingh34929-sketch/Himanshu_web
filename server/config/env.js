import crypto from "node:crypto";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

export function loadConfig(overrides = {}) {
  const nodeEnv = overrides.nodeEnv || process.env.NODE_ENV || "development";
  const isProd = nodeEnv === "production";
  const port = Number(overrides.port || process.env.PORT || 5000);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("Invalid PORT configuration.");
  }

  let csrfSecret = overrides.csrfSecret ?? process.env.CSRF_SECRET ?? "";
  if (isProd && csrfSecret.length < 32) {
    throw new Error(
      "SECURITY FATAL: CSRF_SECRET must be set and at least 32 characters in production."
    );
  }
  if (!csrfSecret) {
    // Ephemeral CSPRNG secret for development/test only (never hardcoded)
    csrfSecret = crypto.randomBytes(32).toString("hex");
  }

  const rawOrigins =
    overrides.allowedOrigins ??
    process.env.ALLOWED_ORIGINS ??
    "http://localhost:5173,http://localhost:4173,http://localhost:5000";

  const allowedOrigins = rawOrigins
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

  return {
    nodeEnv,
    isProd,
    port,
    csrfSecret,
    allowedOrigins,
    trustProxy: (overrides.trustProxy ?? process.env.TRUST_PROXY) === "true",
    forceHttps: (overrides.forceHttps ?? process.env.FORCE_HTTPS) === "true",
  };
}
