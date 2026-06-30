# Templates — DCORE Operating System

Source:
- API: `artifacts/api-server/src/routes/templates.ts`
- UI: `artifacts/dcore-publisher/src/pages/templates.tsx`

## What are templates?

Reusable content skeletons per project type. When generating a new content pack, templates provide a starting point or style guide. They use the same 14-field structure as content packs (all platform fields).

## Database

3 seeded templates exist in the PostgreSQL `templates` table.

**Retrieve all:**
```sql
SELECT id, name, project_type, created_at FROM templates;
```

**Retrieve with all content fields:**
```sql
SELECT * FROM templates ORDER BY created_at DESC;
```

## Schema (same fields as content_packs, minus status/scheduling)

| Column | Notes |
|--------|-------|
| id | serial PK |
| name | Template display name (e.g. "Loft Conversion Standard") |
| project_type | Matches PROJECT_TYPES values |
| google_business | Template copy |
| facebook_post | Template copy |
| instagram_caption | Template copy |
| linkedin_post | Template copy |
| pinterest_title | Template copy |
| pinterest_description | Template copy |
| youtube_title | Template copy |
| youtube_description | Template copy |
| blog_draft | Template copy |
| hashtags | Template hashtags |
| local_keywords | Template keywords |
| created_at | |
| updated_at | |

## API Endpoints

```
GET    /api/templates               — list (optional ?projectType=Kitchen filter)
POST   /api/templates               — create template
PATCH  /api/templates/:id          — update template
DELETE /api/templates/:id          — delete template
```

## Integration into AI Generator

Templates can optionally feed into the AI prompt as style guidance:
> "Use this template as a style reference: [template content]"

This is not yet implemented in the source — it is a suggested enhancement for OS integration.
