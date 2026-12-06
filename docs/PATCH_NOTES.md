# ABS CODE E-Commerce Platform — Patch Notes

Chronological changelog tracking daily builds across the 4-day engineering window (**Dec 5 – Dec 8, 2026**).

---

## `[v0.2.0]` — 2026-12-06 (Day 2: Infrastructure, PostgreSQL Schema, Core API & Design Polish)

### Added
- **Docker & Environment Scaffolding:** Added [docker-compose.yml](../docker-compose.yml) (PostgreSQL 16 `pgvector`, Redis 7, FastAPI backend, Celery worker), [backend/Dockerfile](../backend/Dockerfile), [backend/requirements.txt](../backend/requirements.txt), and [.env.example](../.env.example).
- **Async Database & Domain Models:** Built SQLAlchemy 2.0 async engine ([backend/app/database.py](../backend/app/database.py)) and ORM models ([backend/app/models.py](../backend/app/models.py)) covering `users`, `products`, `regional_tax_zones`, `emi_plan_configs`, `orders`, `order_items`, `integration_link_slots`, and `admin_audit_logs`.
- **Catalog, Region FX & Stock Endpoints:** Implemented [backend/app/routers/catalog.py](../backend/app/routers/catalog.py) exposing `/health`, `/api/regions`, `/api/catalog`, `/api/catalog/{sku}`, `/api/admin/catalog`, `/api/admin/stock/{sku}`, `/api/payments/emi-preview`, and `/api/admin/integrations`.
- **Automated Seeding & Verification Tests:** Added idempotent seeder ([backend/app/seed.py](../backend/app/seed.py)) and sanity unit tests ([backend/tests/test_day2_core.py](../backend/tests/test_day2_core.py)).
- **Engineering Logs:** Initialized `PATCH_NOTES.md` and `FRICTION_LOG.md`.

### Improved / Fixed
- **Progressive Storefront & Admin API Sync:** Wired `syncCatalogFromBackend()` in [app.js](../app.js) and `PATCH /api/admin/stock/{sku}` sync in [admin/app.js](../admin/app.js) with graceful offline fallback to `localStorage` (`abscode_console_state_v3`).
- **Light Mode Contrast Polish:** Updated [styles.css](../styles.css) so footer and EMI planner sections adapt cleanly under `body.theme-light`.
- **Admin ↔ Storefront Navigation:** Added direct `Storefront ↗` header link in [admin/index.html](../admin/index.html) and fixed portal links in [index.html](../index.html).

---

## `[v0.1.0]` — 2026-12-05 (Day 1: Requirements Freeze, Brand Assets & Separated Dual Frontends)

### Added
- Froze IEEE 29148:2018 SRS baseline ([ABS_CODE_Ecommerce_SRS.tex](ABS_CODE_Ecommerce_SRS.tex)).
- Recolored original ABS CODE logo to Forest Green (`#134B38`) & Antique Gold (`#C4A16B`) PNG ([logo.png](logo.png)).
- Built and separated Storefront ([index.html](../index.html), [styles.css](../styles.css), [app.js](../app.js)) featuring Three.js interactive 3D hero/studio, regional tax & currency engine, multi-method 2FA gate, and Luhn/BIN/3DS2 checkout.
- Built and separated Admin Console ([admin/index.html](../admin/index.html), [admin/styles.css](../admin/styles.css), [admin/app.js](../admin/app.js)) with expanded 14-module Command Island, phone bottom island with icon+text navigation, live stock controls, and Link-Only external integration slots.

---

## Upcoming Schedule
- **Day 3 (2026-12-07):** FastAPI Owner/Customer Auth + Redis OTP + JWT/2FA routers, full server-side Checkout/Order persistence & RMA workflows, and Alembic migration setup.
- **Day 4 (2026-12-08):** Celery async workers (FX sync, optional webhook dispatch on linked slots), LangChain AI Concierge endpoint, Postman collection export, E2E verification, and SRS sync.
