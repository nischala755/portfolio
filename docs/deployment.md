# Deployment guide

## Web

Deploy the Next.js application to Vercel. Configure `NEXT_PUBLIC_SITE_URL` to the deployed canonical URL and `NEXT_PUBLIC_API_URL` to the HTTPS API origin. Vercel runs `npm run build`.

## API

Deploy `backend/Dockerfile` to Railway, Render, or Fly.io. Set `DATABASE_URL` to managed PostgreSQL, a long random `JWT_SECRET`, production `CORS_ORIGINS`, and `COOKIE_SECURE=true`. Run `alembic upgrade head` as the release migration step.

## Local production-like stack

`docker compose up --build` starts PostgreSQL and the API. Never use the sample database password or JWT secret outside a disposable local environment.

## Observability and privacy

The included analytics endpoint stores only page path, referrer host, and timestamp. It intentionally does not collect IP addresses, cookies, user agents, or cross-site identifiers.
