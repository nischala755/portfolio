# Verification guide

## Phase 1 — public experience

1. From the repository root, run `npm.cmd run dev`.
2. Open `http://localhost:3000` and verify the hero, work cards, experience timeline, contact links, and responsive layout.
3. Use browser DevTools responsive mode at 375 px and 1440 px widths. Navigation and content must remain readable without horizontal scrolling.
4. Run `npm.cmd run typecheck` then `npm.cmd run build`. Both must exit with code 0.

## Phase 2 — API and admin

1. Configure `backend/.env` from `backend/.env.example`. It uses local SQLite by default; use a unique, long `JWT_SECRET` and do not commit it.
2. Set `AUTO_CREATE_SCHEMA=true` only for this local smoke test, along with `ADMIN_EMAIL` and an `ADMIN_PASSWORD` of at least 12 characters.
3. Start `uvicorn app.main:app --reload` from `backend`.
4. Open `http://localhost:8000/health` and expect `{"status":"ok","service":"portfolio-api"}`.
5. Open `http://localhost:8000/docs`; verify the auth and `admin-projects` routes render.
6. Sign in at `http://localhost:3000/admin`; a successful response confirms CORS, credentials, and JWT issuance.
7. In `/docs`, authorize using the returned access token, create a draft project via `POST /api/v1/admin/projects`, list it, update it, then archive it. Each mutation must return the documented status code.

### Automated backend smoke test

From `backend`, run `.\.venv\Scripts\python.exe -m tests.smoke`. It creates a disposable SQLite database, verifies health, authentication, current-user access, and protected project create/read/update/archive operations, then deletes the database.

## Phase 3 and 4 — content and operations

1. Run `npm.cmd run test`, `npm.cmd run typecheck`, and `npm.cmd run build` from the repository root.
2. Check `/projects`, `/experience`, `/research`, `/skills`, `/about`, and `/writing/building-source-bound-systems` for sourced content and the static MDX article.
3. Press `Ctrl+K` on any page and verify a project, research title, skill, and achievement each return a relevant route.
4. Visit `/assistant` and ask about `NEXUS`, `QNeuroGen`, research, skills, or hackathons. It should only report evidence contained in the portfolio data.
5. Confirm `/robots.txt` and `/sitemap.xml` render. Set `NEXT_PUBLIC_SITE_URL` before deployment so their URLs are canonical.
6. With the API running, navigate the site and confirm `POST /api/v1/analytics/page-views` returns `202`. It must contain only path and optional referrer host.

## Before deployment

- Run Alembic migrations against PostgreSQL with `alembic upgrade head`; never rely on `AUTO_CREATE_SCHEMA` in production.
- Set `COOKIE_SECURE=true`, production `CORS_ORIGINS`, and a secret manager-backed `JWT_SECRET`.
- Add API tests and use a managed PostgreSQL instance before accepting public admin traffic.
