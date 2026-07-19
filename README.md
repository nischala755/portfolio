# Nischala G. S. — Engineering Platform

Dark-first personal engineering platform built as a phased, maintainable product rather than a one-page portfolio.

## Current phase

Phases 1–4 are implemented: source-bound project and research content, MDX writing, global search, motion with reduced-motion support, a retrieval-only portfolio assistant, privacy-minimal analytics, SEO foundations, automated checks, and deployment assets. The website uses only supplied profile and project information.

## Run locally

```bash
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3000`.

### Run the API locally

```bash
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
# Set ADMIN_EMAIL, ADMIN_PASSWORD, JWT_SECRET, and AUTO_CREATE_SCHEMA=true in .env
uvicorn app.main:app --reload
```

The API health check is at `http://localhost:8000/health`, interactive API docs at `http://localhost:8000/docs`, and the initial admin login at `http://localhost:3000/admin`.

## Repository map

| Path | Purpose |
| --- | --- |
| `src/app` | Next.js App Router pages and global design tokens |
| `docs/architecture.md` | System boundary, deployment topology, and phase roadmap |
| `docs/database-schema.md` | Normalized PostgreSQL model and indexing strategy |
| `docs/api-contracts.md` | Versioned REST resource contracts |
| `docs/wireframes.md` | Content-first screen layouts |
| `docs/source-coverage.md` | Verified public-source coverage and exclusions |
| `docs/deployment.md` | Vercel/API deployment and privacy guidance |

## Delivery roadmap

1. **Foundation (complete):** design language, public shell, architecture, schema, and API contracts.
2. **Platform core (complete):** FastAPI, PostgreSQL-ready models, Alembic migrations, authentication, and protected project CRUD.
3. **Content experiences (complete):** project case studies, experience, research, search, MDX publishing, and motion.
4. **Operations (complete):** source-bound assistant, privacy-minimal analytics, SEO, tests, CI, and deployment assets.

## Data policy

Content must be sourced from Nischala's approved resume, LinkedIn, project materials, publications, and media. Unknown claims, dates, links, and metrics are intentionally omitted.
