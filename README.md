# ABS CODE Global E-Commerce Platform

Curated multi-category e-commerce platform (`Electronics`, `Watches`, `Fragrances`, `Home & Carry`) featuring an interactive Three.js 3D showroom, multi-currency & regional GST/VAT localization, multi-method 2FA verification, Luhn/BIN/3DS2 + 0% EMI checkout, an expanded 14-module Admin Command Center (`admin/`), link-only integration slots, and a FastAPI + PostgreSQL 16 + Redis + Celery backend (`backend/`).

## Repository Layout

- **Storefront (`./`):** [index.html](index.html), [styles.css](styles.css), [app.js](app.js)
- **Admin Console (`admin/`):** [admin/index.html](admin/index.html), [admin/styles.css](admin/styles.css), [admin/app.js](admin/app.js)
- **Backend API (`backend/`):** [main.py](backend/app/main.py), [models.py](backend/app/models.py), [schemas.py](backend/app/schemas.py), [seed.py](backend/app/seed.py), [catalog.py](backend/app/routers/catalog.py), [worker.py](backend/app/worker.py)
- **Infrastructure:** [docker-compose.yml](docker-compose.yml), [.env.example](.env.example), [backend/Dockerfile](backend/Dockerfile), [backend/requirements.txt](backend/requirements.txt)
- **Specs & Logs (`docs/`):** [ABS_CODE_Ecommerce_SRS.tex](docs/ABS_CODE_Ecommerce_SRS.tex), [PATCH_NOTES.md](docs/PATCH_NOTES.md), [FRICTION_LOG.md](docs/FRICTION_LOG.md), [ABS_CODE_Theme_Laptop_Design.jpg](docs/ABS_CODE_Theme_Laptop_Design.jpg), [logo.png](docs/logo.png)

## Quick Setup (Backend + Database)

```bash
cp .env.example .env
# Edit .env and set OWNER_ADMIN_PASSWORD & JWT_SECRET_KEY
docker compose up --build -d
```

- FastAPI Interactive Docs: `http://localhost:8000/docs`
- Health Check: `http://localhost:8000/health`
- Storefront Preview: open [index.html](index.html) (or serve with `python3 -m http.server 5500`)
- Admin Console Preview: open [admin/index.html](admin/index.html) (`http://localhost:5500/admin/`)

## Delivery Schedule (`Dec 5 – Dec 8, 2026`)

- **Day 1 (Dec 5):** Requirements freeze (`SRS v1.0`), themed brand assets, separated Storefront & Admin Console UI — *Done*
- **Day 2 (Dec 6):** Docker Compose, PostgreSQL 16 + Redis setup, async ORM models, seed script, Catalog/FX/EMI/Stock FastAPI routes, API sync & Day 2 logs — *Done*
- **Day 3 (Dec 7):** Owner/Customer Auth + Redis OTP + JWT/2FA endpoints, Checkout/BIN/3DS2 order persistence & RMA lifecycle
- **Day 4 (Dec 8):** Celery async workers, external integration `Test Ping` endpoints, LangChain AI Concierge, Postman collection, E2E QA & final SRS sync
