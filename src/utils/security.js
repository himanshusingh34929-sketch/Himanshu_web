import { MENU_ITEMS, SPECIAL_OFFERS } from "../data/menuData";

const PRODUCT_INDEX = new Map();

for (const item of MENU_ITEMS) {
  PRODUCT_INDEX.set(item.id, {
    id: item.id,
    name: item.name,
    price: item.price,
    image: item.image,
    isVeg: Boolean(item.isVeg),
    categoryLabel: item.categoryLabel,
  });
}

for (const offer of SPECIAL_OFFERS) {
  PRODUCT_INDEX.set(offer.id, {
    id: offer.id,
    name: offer.title,
    price: offer.price,
    image: offer.image,
    isVeg: Boolean(offer.isVeg),
    categoryLabel: "Special Offer",
  });
}

/**
 * Resolves a product from the authoritative catalog rather than trusting stored client payloads.
 */
export function getAuthoritativeProduct(id) {
  if (typeof id !== "string" || id.length > 64) return null;
  return PRODUCT_INDEX.get(id) || null;
}

/**
 * Strips control characters and angle brackets and enforces maximum length.
 */
export function sanitizeText(value, maxLength = 120) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates URLs against safe schemes to prevent javascript:/data:/vbscript: URI XSS.
 */
export function isSafeExternalUrl(url) {
  if (typeof url !== "string" || !url.trim()) return false;
  const trimmed = url.trim();
  if (trimmed.startsWith("#") || (trimmed.startsWith("/") && !trimmed.startsWith("//"))) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return ["https:", "http:", "tel:", "mailto:"].includes(parsed.protocol);
  } catch {
    return false;
  }
}

/**
 * Strict RFC-safe email validation bounded to 254 characters.
 */
export function isValidEmail(email) {
  if (typeof email !== "string") return false;
  const normalized = email.trim().toLowerCase();
  if (normalized.length < 5 || normalized.length > 254) return false;
  return /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(
    normalized
  );
}

/**
 * Calls a CSRF-protected backend API endpoint with graceful fallback when hosted statically.
 */
export async function submitProtectedApi(endpoint, payload) {
  try {
    const tokenRes = await fetch("/api/csrf-token", {
      method: "GET",
      credentials: "same-origin",
      headers: { Accept: "application/json" },
    });

    if (!tokenRes.ok) {
      return { ok: true, mode: "static-fallback" };
    }

    const { csrfToken } = await tokenRes.json();
    const res = await fetch(endpoint, {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-CSRF-Token": csrfToken || "",
      },
      body: JSON.stringify(payload),
    });

    const contentType = res.headers.get("content-type") || "";
    const data = contentType.includes("application/json")
      ? await res.json()
      : null;

    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        error: data?.error || "Request could not be processed.",
      };
    }

    return { ok: true, mode: "api", data };
  } catch {
    // Static preview / offline mode without backend API attached
    return { ok: true, mode: "static-fallback" };
  }
}
