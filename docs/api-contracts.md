# API contracts

Base URL: `/api/v1`. JSON responses use camelCase. Dates are ISO 8601 UTC timestamps; day-only dates use `YYYY-MM-DD`.

## Public resources

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/projects` | Paginated published projects; filters: `tag`, `featured`, `q` |
| `GET` | `/projects/{slug}` | Full project case study |
| `GET` | `/experience` | Published experience timeline |
| `GET` | `/research` | Publications and research items |
| `GET` | `/skills` | Grouped skill inventory |
| `GET` | `/search?q=` | Cross-content search |
| `POST` | `/contact-messages` | Validated contact submission |

### Envelope

```json
{
  "data": [],
  "meta": { "page": 1, "pageSize": 12, "total": 0 }
}
```

### Project summary

```json
{
  "id": "uuid",
  "slug": "qneurogen",
  "title": "QNeuroGen",
  "excerpt": "Quantum-enhanced EEG neural decoding system.",
  "featured": true,
  "tags": ["Quantum Machine Learning"],
  "publishedAt": "2026-01-01T00:00:00Z"
}
```

## Admin resources (Phase 2)

`/admin/*` mirrors the content resources with authenticated create, update, publish, archive, and media-upload operations. Access is bearer JWT plus secure refresh cookie. All mutations emit `audit_events`.

## Shared behaviour

- Cursor or page pagination, capped at 100 records per request.
- `q`, filter, and ordering inputs validated with Pydantic enums and allowlists.
- `429` for rate limits, `401/403` for auth, `422` for validation, and RFC 7807-compatible errors.
- Search and assistant endpoints receive stricter per-IP and per-session rate limits.
