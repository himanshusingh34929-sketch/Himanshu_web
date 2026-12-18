# CRAVE HOUSE — Gourmet Fast Food & Wok Kitchen

A modern, dark-editorial restaurant web application for **CRAVE HOUSE**, built with **React 18**, **Vite 6**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, **Framer Motion**, **Lenis**, and a **hardened Node.js / Express 5 backend**.

## Features

- **Editorial Dark UI & Motion Graphics**: Custom animated preloader, GSAP scroll-parallax hero, magnetic CTA buttons, 3D tilt cards with dynamic spotlight sheen, and Lenis smooth scrolling.
- **Interactive Menu & Cart**: 8 cuisine categories (*Chinese Cuisine, Burgers, Pizza, Pasta, Sandwiches, Fries & Sides, Beverages, Desserts*), 8 Best Sellers, search, Veg/Non-Veg filter, persistent shopping cart drawer with GST & free-delivery progress, and direct WhatsApp ordering (`wa.me`).
- **Special Deals, Story, Gallery & Reviews**: Claimable combo offers, asymmetrical parallax story section, lightbox gallery, auto-playing testimonial carousel, interactive location map, and newsletter signup.
- **Production Security Hardening**: Helmet CSP/HSTS headers, HMAC-signed Double-Submit Cookie CSRF protection, strict CORS allowlist, rate limiting, Zod validation, server-side authoritative cart pricing, path-traversal/dotfile blocking, and structured JSON security logging (see `SECURITY_REPORT.md`).

---

## Quick Start (Local)

```bash
npm install
npm run build
npm start
```

Open `http://localhost:5000` in your browser.

### Development Mode
```bash
npm run dev
```

### Security Verification
```bash
npm run test:security
npm audit
```

---

## Production Deployment

1. Copy `.env.example` to `.env` (or configure environment variables on Render / Railway / your host).
2. Set `NODE_ENV=production` and generate a strong 64-character `CSRF_SECRET`:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
3. Set `ALLOWED_ORIGINS` to your production domain(s), `TRUST_PROXY=true`, and `FORCE_HTTPS=true`.
4. Build and start:
   ```bash
   npm install && npm run build
   npm start
   ```

## Location & Contact
- **Owner:** Himanshu
- **Address:** Dr. Ambedkar Nagar, Sector 4, Madangir, New Delhi 110062
- **Phone / WhatsApp:** +91 97735 40166
