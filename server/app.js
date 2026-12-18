import crypto from "node:crypto";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import express from "express";
import cookieParser from "cookie-parser";
import { z } from "zod";
import { MENU_ITEMS, SPECIAL_OFFERS } from "../src/data/menuData.js";
import {
  createCorsMiddleware,
  createCsrfHelpers,
  createHelmetMiddleware,
  createRateLimiters,
  enforceHttpsInProd,
  preventPathTraversal,
} from "./middleware/security.js";
import { logSecurityEvent } from "./utils/logger.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT_DIR, "dist");

const CATALOG = new Map();
for (const item of MENU_ITEMS) {
  CATALOG.set(item.id, { id: item.id, name: item.name, price: item.price });
}
for (const offer of SPECIAL_OFFERS) {
  CATALOG.set(offer.id, { id: offer.id, name: offer.title, price: offer.price });
}

const newsletterSchema = z
  .object({
    email: z
      .string()
      .trim()
      .toLowerCase()
      .min(5)
      .max(254)
      .email(),
  })
  .strict();

const orderSchema = z
  .object({
    items: z
      .array(
        z
          .object({
            id: z.string().trim().min(1).max(64),
            qty: z.number().int().min(1).max(50),
          })
          .strict()
      )
      .min(1)
      .max(25),
  })
  .strict();

export function createApp(config, options = {}) {
  const app = express();
  app.disable("x-powered-by");

  if (config.trustProxy) {
    app.set("trust proxy", 1);
  }

  const newsletterSubscribers = new Set();
  const orders = [];

  app.use(preventPathTraversal);
  app.use(enforceHttpsInProd(config));
  app.use(createHelmetMiddleware(config.isProd));
  app.use(createCorsMiddleware(config.allowedOrigins));
  app.use(cookieParser());
  app.use(express.json({ limit: "16kb", strict: true }));

  const { issueToken, verifyCsrf } = createCsrfHelpers(
    config.csrfSecret,
    config.isProd
  );
  const { apiLimiter, writeLimiter } = createRateLimiters(options.rateLimits);

  app.use("/api", apiLimiter);

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "crave-house" });
  });

  app.get("/api/csrf-token", issueToken);

  app.post("/api/newsletter", writeLimiter, verifyCsrf, (req, res) => {
    const parsed = newsletterSchema.safeParse(req.body);
    if (!parsed.success) {
      logSecurityEvent("newsletter_validation_failed", { ip: req.ip }, "warn");
      return res.status(400).json({ error: "Please provide a valid email address." });
    }

    const { email } = parsed.data;
    if (/[<>]/.test(email)) {
      return res.status(400).json({ error: "Invalid characters in email." });
    }

    newsletterSubscribers.add(email);
    logSecurityEvent("newsletter_subscribed", { email, ip: req.ip });
    return res.status(201).json({
      subscribed: true,
      message: "Welcome to Crave Club!",
    });
  });

  app.post("/api/orders", writeLimiter, verifyCsrf, (req, res) => {
    const parsed = orderSchema.safeParse(req.body);
    if (!parsed.success) {
      logSecurityEvent("order_validation_failed", { ip: req.ip }, "warn");
      return res.status(400).json({ error: "Invalid order items payload." });
    }

    // Deduplicate and compute totals exclusively from authoritative catalog prices
    const merged = new Map();
    for (const entry of parsed.data.items) {
      const product = CATALOG.get(entry.id);
      if (!product) {
        logSecurityEvent("order_unknown_product", { productId: entry.id, ip: req.ip }, "warn");
        return res.status(400).json({ error: "Unknown menu item in order." });
      }
      const nextQty = Math.min(50, (merged.get(entry.id)?.qty || 0) + entry.qty);
      merged.set(entry.id, { ...product, qty: nextQty });
    }

    const verifiedItems = Array.from(merged.values());
    const subtotal = verifiedItems.reduce((sum, i) => sum + i.price * i.qty, 0);
    const gst = Math.round(subtotal * 0.05);
    const deliveryFee = subtotal >= 499 ? 0 : 39;
    const grandTotal = subtotal + gst + deliveryFee;

    const orderId = `CH-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
    const record = {
      orderId,
      items: verifiedItems.map(({ id, name, qty, price }) => ({ id, name, qty, price })),
      subtotal,
      gst,
      deliveryFee,
      grandTotal,
      createdAt: new Date().toISOString(),
    };
    orders.push(record);
    if (orders.length > 500) orders.shift();

    logSecurityEvent("order_created", { orderId, itemCount: verifiedItems.length, grandTotal });
    return res.status(201).json({
      orderId,
      subtotal,
      gst,
      deliveryFee,
      grandTotal,
    });
  });

  // Reject unsupported methods on API routes
  app.all("/api/{*splat}", (req, res) => {
    res.status(405).json({ error: "Method or endpoint not allowed." });
  });

  // Serve built SPA assets securely if dist/ exists
  if (fs.existsSync(DIST_DIR)) {
    app.use(
      express.static(DIST_DIR, {
        dotfiles: "ignore",
        etag: true,
        maxAge: config.isProd ? "7d" : 0,
        index: "index.html",
      })
    );

    app.get("/{*splat}", (req, res) => {
      res.sendFile("index.html", { root: DIST_DIR });
    });
  }

  // Centralized error handler — never leak stack traces or internal details
  app.use((err, req, res, _next) => {
    const status = err.status || (err.type === "entity.too.large" ? 413 : 500);
    if (status === 413) {
      logSecurityEvent("payload_too_large", { path: req.path, ip: req.ip }, "warn");
      return res.status(413).json({ error: "Request payload exceeds allowed size limit." });
    }
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
      return res.status(400).json({ error: "Malformed JSON request body." });
    }
    if (status === 403) {
      return res.status(403).json({ error: "Forbidden." });
    }
    logSecurityEvent("server_error", { path: req.path, status }, "error");
    return res.status(status >= 400 && status < 600 ? status : 500).json({
      error: "An unexpected error occurred.",
    });
  });

  return app;
}
