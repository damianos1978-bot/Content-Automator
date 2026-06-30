# SEO Assets — D-Core Construction Website

## AI-Generated Content Packs in Database

Two AI-generated content packs exist in the PostgreSQL database (source: D-CORE Auto Publisher).
These contain ready-to-use SEO copy, pending owner review.

**Retrieve with:**
```sql
SELECT
  id,
  project_id,
  status,
  seo_title,
  seo_meta_description,
  image_alt_text,
  local_keywords,
  hashtags,
  blog_draft,
  google_business,
  created_at
FROM content_packs
WHERE id IN (1, 2);
```

**Pack #1** — Loft Conversion, Harrow — status: `approved`
**Pack #2** — Kitchen Refit, Ealing — status: `scheduled`

## Fields ready for website SEO use (after owner review)

| Field | Use on website |
|-------|---------------|
| `seo_title` | `<title>` tag for project/service pages |
| `seo_meta_description` | `<meta name="description">` |
| `image_alt_text` | Alt text for project gallery images |
| `local_keywords` | Meta keywords, schema markup, internal link text |
| `hashtags` | Social sharing tags |
| `blog_draft` | Blog post / case study content (requires editing) |
| `google_business` | Google Business Profile posts |

## Owner Review Required

Before publishing any AI-generated content:
1. Read and edit for accuracy — AI generates plausible but unverified copy
2. Verify all phone numbers, URLs, and service area claims
3. Remove or anonymise client names unless explicit consent obtained
4. Check blog drafts for factual accuracy (materials, dimensions, timelines)
