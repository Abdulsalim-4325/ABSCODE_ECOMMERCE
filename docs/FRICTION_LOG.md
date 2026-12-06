# Engineering Friction & Issue Log

Daily log of real technical blockers, configuration errors, UI regressions, and environment fixes encountered during development of ABS CODE (`Dec 5 – Dec 8, 2026`).

---

## 2026-12-05 (Day 1)

| Date | Error / Symptom | Root Cause | Resolution |
| :--- | :--- | :--- | :--- |
| 2026-12-05 | Shell tool exited immediately with `WEBDEV/Ecommerce1: no such directory` | Old scratch workspace folder was deleted after migrating the repo to `ABSCODE_ECOMMERCE`. | Targeted `ABSCODE_ECOMMERCE` working directory explicitly for scripts/git operations and documented IDE workspace reassignment steps. |
| 2026-12-05 | Image generation backend returned `HTTP 429 RESOURCE_EXHAUSTED` during second mockup iteration | Upstream `gemini-3.1-flash-image` daily quota exhausted for ~3h49m. | Replaced mockups with executable HTML/CSS/JS prototypes directly inside the repo. |
| 2026-12-05 | Recolored PNG logo showed rectangular green corner artifact and pink outline halo around inner crescent | Hard bounding-box coordinate check (`x < 245 and y < 95`) clipped the curved arrow pixels, and soft anti-aliased edge pixels still held `r > g`. | Implemented BFS connected-component flood-fill on core red pixels with 4px dilation to isolate the arrow cleanly and re-mapped all `r - max(g, b) > 4` pixels. |
| 2026-12-05 | Duplicate `<script src="https://cdn.tailwindcss.com"></script>` emitted in extracted `admin/index.html` | Slice `lines[0:10]` already included the Tailwind CDN line before prepending the split loader block. | Removed the duplicate `<script>` tag and added `<style>` / inline `<script>` assertions to verification scripts. |
| 2026-12-05 | Selecting UK (`GBP £`) on the storefront left `admin/app.js` missing a `GBP` rate entry on `localStorage` sync | Admin `CURRENCIES` dictionary only declared `INR`, `USD`, `EUR`, and `AED`. | Added `GBP: { symbol: '£', rate: 0.0095, label: 'GBP £', locale: 'en-GB' }` to `admin/app.js`. |

---

## 2026-12-06 (Day 2)

| Date | Error / Symptom | Root Cause | Resolution |
| :--- | :--- | :--- | :--- |
| 2026-12-06 | Host Python environment (`3.13.18`) raised `No module named 'fastapi'` / `'pytest'` / `'pydantic'` | Dependencies are not installed on the global host Python 3.13 interpreter, and some ML/async pins prefer 3.12 wheels. | Pinned `python:3.12-slim` inside `backend/Dockerfile` for reproducible Docker builds and authored stdlib `unittest` checks (`backend/tests/test_day2_core.py`) that run cleanly on both host Python 3.13 and Docker Python 3.12. |
| 2026-12-06 | `docker compose up` crashes worker service if `celery_app` module path doesn't exist yet | `docker-compose.yml` defines a `worker` container from Day 2 onward before Day 4 async tasks are built. | Created lightweight `backend/app/worker.py` with `abscode.ping` task stub so the Celery container boots cleanly without exit loops. |
| 2026-12-06 | Storefront fails or hangs if FastAPI (`:8000`) is stopped during static HTML testing | Naive `fetch('http://localhost:8000/api/catalog')` waits for OS socket timeout or throws unhandled rejections when Docker isn't running. | Wrapped `syncCatalogFromBackend()` with `AbortSignal.timeout(1200)` and silent fallback to seeded `PRODUCT_CATALOG_BASE` / `localStorage`. |
| 2026-12-06 | Footer and EMI Planner cards stayed dark charcoal (`#0B0F0E`) in Warm Alabaster Light mode | Explicit Tailwind hex classes (`bg-[#0B0F0E]`, `bg-forestDeep/70`) overrode body CSS variable swaps under `body.theme-light`. | Added explicit `body.theme-light footer` (`#EAE2D5`) and `body.theme-light #emiSection` (`#E7DFD1`) overrides in `styles.css`. |
| 2026-12-06 | Clicking `Admin Console ↗` in storefront footer navigated to storefront `index.html` instead of `/admin/` | Original single-folder anchor used `href="index.html"` prior to splitting Storefront and `admin/` directories. | Updated storefront links to `admin/index.html` and added a reciprocal `Storefront ↗` (`../index.html`) button inside `admin/index.html`. |
