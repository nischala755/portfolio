# Database schema

All primary keys are UUIDs. Every mutable content table includes `created_at`, `updated_at`, and optional `published_at`. Public content additionally includes `status` (`draft`, `published`, `archived`).

```text
users 1─* sessions
users 1─* audit_events

projects 1─* project_media
projects *─* skills                 project_skills
projects *─* technologies           project_technologies
projects *─* projects               project_relations

experiences *─* skills              experience_skills
research_items 1─* research_authors
research_items 1─* research_assets
posts *─* tags                      post_tags

achievements *─* project_achievements
leadership_roles *─1 organizations
certifications *─1 organizations
gallery_items *─1 media_assets

visitors 1─* page_views
contact_messages
social_links
site_settings
```

## Core records

| Table | Essential fields |
| --- | --- |
| `projects` | `slug`, `title`, `excerpt`, `body_mdx`, `started_on`, `ended_on`, `featured`, `reading_minutes` |
| `project_media` | `project_id`, `media_asset_id`, `kind`, `caption`, `sort_order` |
| `experiences` | `organization_id`, `role`, `employment_type`, `started_on`, `ended_on`, `summary_mdx` |
| `research_items` | `slug`, `title`, `abstract`, `venue`, `published_on`, `doi`, `citation_key` |
| `skills` | `slug`, `name`, `category`, `proficiency`, `sort_order` |
| `media_assets` | `cloudinary_public_id`, `kind`, `width`, `height`, `alt_text`, `blur_data_url` |
| `posts` | `slug`, `title`, `summary`, `body_mdx`, `cover_media_id`, `reading_minutes` |
| `page_views` | `visitor_id`, `path`, `referrer_host`, `occurred_at` |

## Constraints and indexes

- Unique: slugs, user emails, Cloudinary public IDs, `(project_id, media_asset_id)`, `(post_id, tag_id)`.
- Foreign keys use `RESTRICT` for published references and `CASCADE` only for join tables and draft-owned media.
- Index public listing queries on `(status, published_at DESC)`, featured projects on `(featured, published_at DESC)`, and full-text search documents with GIN.
- Retain analytics using hashed, rotating visitor identifiers—never raw IP addresses or user-agent strings.
