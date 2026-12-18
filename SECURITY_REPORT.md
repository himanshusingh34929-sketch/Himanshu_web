# CRAVE HOUSE — Security Audit & Hardening Report

**Audit Date:** December 17, 2026  
**Project:** CRAVE HOUSE (`react` 18.3.1 + `vite` 6.2.2 + `tailwindcss` 4.0.14 + `express` 5.3.0)  
**Scope:** Full frontend SPA, newly added production Node.js/Express security server & API layer, dependencies, and environment configuration.

---

## 1. Architecture & Scope Honesty Statement

Prior to hardening, CRAVE HOUSE was a **pure static React + Vite single-page application** with:
- **No backend API server** (only `vite preview`)
- **No SQL/NoSQL database**
- **No user authentication, signup, passwords, or 2FA**
- **No admin panel**
- **No file upload functionality**

Per project requirements (*"Do not use fake security implementations"* and *"Do not break any existing functionality"*), we did **not** invent unused fake login screens, fake admin routes, or mock databases. Instead, we hardened every active attack surface of the existing site and added a **real, production-hardened Express server** (`server/`) that enforces HTTP security headers, CSRF protection, rate limiting, CORS, input validation, authoritative server-side order pricing, path-traversal/dotfile blocking, and structured security logging while maintaining 100% backward compatibility when served statically.

---

## 2. Security Vulnerabilities Discovered & Remediated

| # | Vulnerability / Risk | Severity | Remediation Implemented |
|---|---|---|---|
| 1 | **Client-Side Cart Price Tampering & Corrupt/Prototype-Polluted `localStorage`** (`CartContext.jsx`) | High | Replaced blind `localStorage` hydration with strict validation against the authoritative catalog (`getAuthoritativeProduct`), clamping quantities to `1..50`, blocking `__proto__` keys, and persisting only `{ id, qty }`. Added server-side authoritative price recalculation on `POST /api/orders` (`server/app.js`), rejecting client-injected prices (`strict()` Zod schema). |
| 2 | **Missing HTTP Security Headers & CSP** (`index.html`, `vite.config.js`, static server) | High | Added Content Security Policy (`default-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`, restricted fonts/frames), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`, HSTS in production (`max-age=31536000; includeSubDomains; preload`), and disabled `X-Powered-By`. |
| 3 | **Unhardened Map `<iframe>` & External Link Risks** (`ContactSection.jsx`, `MagneticButton.jsx`) | Medium | Added `sandbox="allow-scripts allow-same-origin"` and `referrerPolicy="no-referrer"` to the OpenStreetMap embed. Added `isSafeExternalUrl()` in `MagneticButton.jsx` to block `javascript:`, `data:`, and `vbscript:` URI schemes and automatically enforce `rel="noopener noreferrer"` for `target="_blank"`. |
| 4 | **Weak Input Validation & Missing CSRF / Rate Limiting** (`Footer.jsx`, `MenuShowcaseSection.jsx`, write actions) | Medium | Added length caps (`maxLength={80}` search, `maxLength={254}` email), strict RFC-safe email validation (`isValidEmail`), control-char/`< >` stripping (`sanitizeText`), HMAC-SHA256 Double-Submit Cookie CSRF protection (`HttpOnly`, `SameSite=Strict`, `Secure` in production), `16kb` JSON payload size limit, and `express-rate-limit` throttling (`150` req/15m global API, `20` req/15m write endpoints). |
| 5 | **Missing `.gitignore`, `.env.example`, & Startup Secret Validation** | Medium | Created `.gitignore` (excluding `.env*`, `node_modules`, `dist`, `logs`), `.env.example` without real secrets, and `server/config/env.js` which enforces a `>= 32` character `CSRF_SECRET` in production (`NODE_ENV=production`) and uses ephemeral CSPRNG secrets in dev/test. |
| 6 | **Express 5 Absolute Path Dotfile Issue Discovered During Testing** (`server/app.js`) | Medium | During security test execution, `res.sendFile(path.join(DIST_DIR, "index.html"))` returned `404` when the project path contained a dot-prefixed directory (`.gemini`). Fixed via `res.sendFile("index.html", { root: DIST_DIR })` combined with explicit URL-level `dotfile_access_blocked` (`/.env`, `/.git`) returning `403`. |

---

## 3. Files Created & Modified

### Created
- `.gitignore` — Excludes `.env` secrets, dependencies, build artifacts, and logs.
- `.env.example` — Non-secret configuration template for dev/prod separation.
- `src/utils/security.js` — Client-side authoritative catalog lookup, XSS/control-char sanitizer, safe URL checker, strict email validator, and CSRF-aware API helper (`submitProtectedApi`).
- `server/config/env.js` — Startup environment validation and dev/prod separation.
- `server/utils/logger.js` — Structured JSON security logger with automatic secret redaction and email masking.
- `server/middleware/security.js` — Helmet CSP/HSTS headers, strict CORS allowlist, HMAC-signed CSRF protection, rate limiters, HTTPS redirect, path traversal & dotfile guards.
- `server/app.js` — Hardened Express application serving `dist/` and protected `/api/health`, `/api/csrf-token`, `/api/newsletter`, and `/api/orders`.
- `server/index.js` — Production server entrypoint (`npm start`).
- `server/security.test.js` — Automated security test suite (`npm run test:security`).
- `SECURITY_REPORT.md` — This report.

### Modified
- `index.html` — Added CSP `<meta>` policy and `referrer` policy.
- `vite.config.js` — Added `server.headers`, `preview.headers`, and `/api` dev proxy.
- `package.json` — Added `express`, `helmet`, `express-rate-limit`, `cors`, `cookie-parser`, `zod`, `dotenv`, plus `start` and `test:security` scripts.
- `src/context/CartContext.jsx` — Hardened `localStorage` cart hydration against tampering & prototype pollution.
- `src/components/MagneticButton.jsx` — Added safe URI validation and `rel="noopener noreferrer"` enforcement.
- `src/components/MenuShowcaseSection.jsx` — Bounded & sanitized search input.
- `src/components/ContactSection.jsx` — Sandboxed OpenStreetMap `<iframe>` with `referrerPolicy="no-referrer"`.
- `src/components/Footer.jsx` — Strict email validation + CSRF-protected `/api/newsletter` submission with static fallback.
- `src/components/CartDrawer.jsx` — Submits only `{ id, qty }` to CSRF-protected `/api/orders` with server-side price recalculation.

---

## 4. Security Tests Performed & Verification Results

1. **Production Vite Build (`npm run build`)**: **PASSED** (`1970 modules transformed`, built in `4.01s`).
2. **Dependency Audit (`npm audit`)**: **PASSED** (`found 0 vulnerabilities` across all production and development dependencies).
3. **Automated Security Test Suite (`npm run test:security`)**: **7 / 7 PASSED (`0 failed`)**
   - `Production config rejects missing or weak CSRF_SECRET` — **PASS**
   - `Security headers, CSP, and HSTS (prod) are enforced without X-Powered-By` — **PASS**
   - `CSRF protection sets HttpOnly SameSite=Strict cookie and blocks missing/forged tokens` — **PASS**
   - `Newsletter rejects XSS/invalid email and accepts valid sanitized email` — **PASS**
   - `Order endpoint prevents price tampering, mass assignment, and invalid items` — **PASS**
   - `CORS blocks untrusted origins and allows trusted origins` — **PASS**
   - `Path traversal, dotfiles, oversized payloads, unsupported HTTP methods, and rate limits are blocked` — **PASS**

---

## 5. Remaining Risks & Out-of-Scope Components

- **In-Memory Persistence for Orders & Newsletter:** `server/app.js` currently keeps submitted orders (capped at 500 records) and newsletter emails in process memory so no unconfigured database credentials are required. Connect a parameterized database (e.g., PostgreSQL via Prisma/pg with least-privilege DB roles) before scaling to multiple server instances.
- **Unimplemented Subsystems (N/A in Current App):** Authentication/Signup/2FA, Admin Panel RBAC, and File Upload pipelines do not exist in this website yet. If added later, enforce **Argon2id** password hashing, TOTP 2FA for admins, server-side RBAC middleware, magic-byte file signature checks, randomized server-side filenames, and isolated object storage (e.g., S3/R2 with non-executable permissions).
- **CSP `'unsafe-inline'` for `style-src`:** Retained solely to support Framer Motion / GSAP inline style animations; `script-src` remains strictly `'self'` with no `'unsafe-inline'` or `'unsafe-eval'`.

---

## 6. Production Deployment & Manual Configuration Checklist

1. **Create `.env` from `.env.example`** on your production host (never commit `.env`):
   - Set `NODE_ENV=production`
   - Generate a 64-char hex secret for `CSRF_SECRET`:
     ```bash
     node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
     ```
   - Set `ALLOWED_ORIGINS` to your exact production domain(s), e.g., `https://cravehouse.in,https://www.cravehouse.in`.
   - Set `TRUST_PROXY=true` and `FORCE_HTTPS=true` behind your TLS reverse proxy.
2. **Run Production Server:**
   ```bash
   npm run build
   npm start
   ```
3. **Edge / DDoS & WAF Protection:**
   - Deploy behind **Cloudflare** (Full Strict TLS, WAF Managed Ruleset, Bot Fight Mode, and L7 DDoS rate-limiting rules) or equivalent edge proxy.
4. **Automated Monitoring & Backups:**
   - Forward JSON security logs from `stdout`/`stderr` to a centralized log drain (e.g., Datadog, Logtail, or CloudWatch) with alerts on spikes in `csrf_validation_failed`, `rate_limit_exceeded`, `cors_blocked`, and `path_traversal_attempt`.
