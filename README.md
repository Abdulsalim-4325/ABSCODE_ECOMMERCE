# ABS CODE Global E-Commerce Platform

Personal, globally accessible multi-category e-commerce platform (`Electronics`, `Watches`, `Fragrances`, `Home & Carry`) with multi-currency localization, flexible global payments and 0% / bank EMI options, an 8-module Admin Command Center, an HMAC-SHA256 Webhook Dispatcher, and a dedicated Product Feedback Database & REST/GraphQL API.

## Separated Frontend & Baseline Artifacts

- **Main Storefront (`./`):** [index.html](index.html), [styles.css](styles.css), [app.js](app.js) — Editorial 3D storefront (`Three.js`), split-screen 360° product studio, region/currency/VAT localization, multi-method 2FA verification, Luhn/BIN/3DS2 + 0% EMI checkout, and live sync with Admin via `abscode_console_state_v3`
- **Admin Console (`admin/`):** [admin/index.html](admin/index.html), [admin/styles.css](admin/styles.css), [admin/app.js](admin/app.js) — Operations dashboard (Laptop + Phone bottom island with icons & text, Obsidian/Forest/Brass theme)
- **Specs & Brand Assets (`docs/`):** [ABS_CODE_Ecommerce_SRS.tex](docs/ABS_CODE_Ecommerce_SRS.tex), [ABS_CODE_Theme_Laptop_Design.jpg](docs/ABS_CODE_Theme_Laptop_Design.jpg), [logo.png](docs/logo.png)

## Delivery Schedule (4-Day Milestone Plan)

- **Day 1 (Dec 5):** Requirements freeze (`SRS v1.0`), repository setup, architecture & database schema design
- **Day 2 (Dec 6):** Backend core (Auth/RBAC, multi-currency catalog, persistent cart, PostgreSQL/Prisma + Redis)
- **Day 3 (Dec 7):** Storefront & Admin Command Center (`/admin`), Payment & EMI adapters (Razorpay + Stripe)
- **Day 4 (Dec 8):** Transactional-outbox Webhook Dispatcher, Feedback API portal, E2E verification & deployment readiness
