const REDACTED_KEYS = new Set([
  "password",
  "token",
  "csrftoken",
  "secret",
  "authorization",
  "cookie",
  "otp",
]);

function maskEmail(email) {
  if (typeof email !== "string" || !email.includes("@")) return "[masked]";
  const [local, domain] = email.split("@");
  const visible = local.slice(0, 2);
  return `${visible}***@${domain}`;
}

function sanitizeMeta(meta) {
  if (!meta || typeof meta !== "object") return {};
  const clean = {};
  for (const [key, value] of Object.entries(meta)) {
    const lower = key.toLowerCase();
    if (REDACTED_KEYS.has(lower)) {
      clean[key] = "[REDACTED]";
    } else if (lower === "email") {
      clean[key] = maskEmail(value);
    } else if (typeof value === "string") {
      clean[key] = value.replace(/[\r\n\u0000-\u001F]/g, " ").slice(0, 200);
    } else {
      clean[key] = value;
    }
  }
  return clean;
}

export function logSecurityEvent(eventType, meta = {}, level = "info") {
  const entry = {
    ts: new Date().toISOString(),
    level,
    event: eventType,
    ...sanitizeMeta(meta),
  };
  if (process.env.NODE_ENV === "test") return entry;
  const line = JSON.stringify(entry);
  if (level === "warn" || level === "error") {
    console.warn(line);
  } else {
    console.log(line);
  }
  return entry;
}
