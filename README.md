# ABS CODE Global E-Commerce Platform

Personal, globally accessible multi-category e-commerce platform (`Electronics`, `Watches`, `Fragrances`, `Home & Carry`) with multi-currency localization, flexible global payments and 0% / bank EMI options, an 8-module Admin Command Center, an HMAC-SHA256 Webhook Dispatcher, and a dedicated Product Feedback Database & REST/GraphQL API.

## Phase 1 Baseline Artifacts (`docs/`)

- [ABS_CODE_Ecommerce_SRS.tex](docs/ABS_CODE_Ecommerce_SRS.tex) — ISO/IEC/IEEE 29148:2018 & IEEE Std 830 LaTeX (`IEEEtran`) SRS source (v1.0 Final)
- [ABS_CODE_Theme_Laptop_Design.jpg](docs/ABS_CODE_Theme_Laptop_Design.jpg) — Finalized storefront visual cover (`#121D19` Forest Slate, `#EFE7DA` Warm Parchment, `#C4A16B` Antique Gold)
- [ABS_CODE_Admin_Console_Prototype.html](docs/ABS_CODE_Admin_Console_Prototype.html) — Finalized Laptop & Phone Admin Console UI (Obsidian/Forest/Brass theme with icon+text phone bottom island & expanded left panel)
- [logo.png](docs/logo.png) — Original ABS CODE logo recolored to website Forest Green & Antique Gold theme

## Delivery Schedule (4-Day Milestone Plan)

- **Day 1 (Dec 5):** Requirements freeze (`SRS v1.0`), repository setup, architecture & database schema design
- **Day 2 (Dec 6):** Backend core (Auth/RBAC, multi-currency catalog, persistent cart, PostgreSQL/Prisma + Redis)
- **Day 3 (Dec 7):** Storefront & Admin Command Center (`/admin`), Payment & EMI adapters (Razorpay + Stripe)
- **Day 4 (Dec 8):** Transactional-outbox Webhook Dispatcher, Feedback API portal, E2E verification & deployment readiness
