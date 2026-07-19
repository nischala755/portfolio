# Architecture

## System boundary

```text
Browser
  └─ Next.js web app (Vercel)
       ├─ static public pages / MDX content
       ├─ authenticated admin routes
       └─ /api proxy or direct HTTPS
            └─ FastAPI service (Railway / Render / Fly.io)
                 ├─ PostgreSQL (Supabase)
                 ├─ Redis: rate limits, cache, background jobs
                 └─ Cloudinary: original media and derivatives
```

The web application remains a statically rendered content experience wherever possible. Dynamic server work stays in FastAPI: authentication, admin mutations, contact messages, analytics, search, and the later retrieval assistant.

## Frontend structure

```text
src/
  app/                 route shells, metadata, static pages
  components/          reusable primitives and composed sections
  features/            project, research, search, admin domains
  lib/                 API client, validation, utilities
  content/             MDX documents and source-controlled metadata
```

Phase 1 intentionally keeps the implementation compact. Introduce feature folders as routes move from static content to independently testable domains.

## Backend structure (Phase 2)

```text
backend/
  app/
    api/v1/            HTTP routers
    core/              settings, security, logging
    db/                session and model base
    models/            SQLAlchemy entities
    schemas/           Pydantic request and response DTOs
    services/          domain logic
    tasks/             queued work
  alembic/             migrations
```

## Architectural decisions

- Next.js owns rendering, SEO, and interaction; FastAPI owns durable state and business operations.
- PostgreSQL is the system of record. Search indexes are derived data and can be rebuilt.
- Media is stored in Cloudinary; only public IDs, dimensions, alt text, and relationships live in PostgreSQL.
- Public reads are cacheable. Admin writes invalidate affected content tags and search documents.
- The AI assistant in Phase 4 retrieves approved portfolio records only; it must cite the records used and decline unsupported claims.

## Quality gates

- Strict TypeScript and Pydantic validation at every external boundary.
- WCAG 2.1 AA keyboard, focus, contrast, and reduced-motion support.
- Route-level metadata, sitemap, robots, OpenGraph images, and JSON-LD.
- Unit tests for services, API contract tests, and component tests for critical public/admin flows.
