# DB Schemas — DCORE Operating System

Source: `lib/db/src/schema/` — Drizzle ORM + PostgreSQL + Zod (drizzle-zod)

## Tables

### `projects`
Core entity. Each project represents a construction job or client engagement.

| Column | Type | Notes |
|--------|------|-------|
| id | serial PK | |
| title | text | Project display name |
| description | text | Full project description |
| project_type | text | e.g. "Loft Conversion", "Kitchen" |
| location | text | e.g. "Harrow, London" |
| client_name | text | Client display name |
| status | text | draft \| ready \| posted |
| media_files | jsonb | Array of `{ id, filename, url, type, size }` |
| content_pack_id | integer | FK → content_packs.id |
| created_at | timestamptz | |
| updated_at | timestamptz | auto-updated |

### `content_packs`
One content pack per project. Contains AI-generated copy for all 6 platforms + SEO.

| Column | Type | Platform |
|--------|------|---------|
| id | serial PK | |
| project_id | integer | FK → projects.id |
| status | text | draft \| needs_review \| approved \| scheduled \| posted \| failed \| pending_connection |
| scheduled_at | timestamptz | When to publish |
| google_business | text | Google Business Profile post |
| facebook_post | text | Facebook copy |
| instagram_caption | text | Instagram copy |
| linkedin_post | text | LinkedIn copy |
| pinterest_title | text | Pinterest pin title |
| pinterest_description | text | Pinterest pin description |
| youtube_title | text | YouTube Shorts title |
| youtube_description | text | YouTube Shorts description |
| blog_draft | text | Website blog post (HTML/Markdown) |
| seo_title | text | `<title>` tag (55–65 chars) |
| seo_meta_description | text | Meta description (150–160 chars) |
| image_alt_text | text | Image alt text |
| hashtags | text | Space-separated hashtags |
| local_keywords | text | Comma-separated SEO keywords |

### `templates`
Reusable content templates per project type. Same 14-field structure as content_packs.

### `conversations` + `messages`
AI chat history. Conversations have many messages with `role` (user/assistant) and `content`.

## Critical Integration Note

The AI engine (`ai-engine/generate.ts`) contains a **hardcoded `COMPANY` object** (name, website, phone, service areas).
When integrating into DCORE OS, **replace this with a DB query to a `brand_profile` table** so the system is not locked to D-Core Construction Ltd.

Suggested `brand_profile` table:
```sql
CREATE TABLE brand_profile (
  id serial PRIMARY KEY,
  company_name text NOT NULL,
  website text,
  email text,
  phone text,
  service_areas text[],
  industry text,
  logo_url text,
  updated_at timestamptz DEFAULT now()
);
```

## Stack
- ORM: Drizzle ORM v0.x
- DB: PostgreSQL 16
- Validation: `drizzle-zod` + `zod/v4`
- Migration: `pnpm --filter @workspace/db run push` (dev only)
