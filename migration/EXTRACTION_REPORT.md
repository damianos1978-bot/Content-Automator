# Extraction Report — D-CORE Auto Publisher

**Generated:** 2026-06-30
**Source project:** D-CORE Auto Publisher (Replit workspace)
**Extraction type:** Full migration package — copy-and-organise, no code modifications

## Bundles Extracted

### D-Core Construction Website (`d-core-construction-website/`)

| Folder | Contents |
|--------|----------|
| `brand-assets/` | favicon.svg, opengraph.jpg, brand-tokens.json |
| `business-data/` | company.json, service-types.json |
| `portfolio/` | demo-projects.json (owner consent check required) |
| `seo/` | service-areas.json, README.md |

**8 files total**

### DCORE Operating System (`dcore-os/`)

| Folder | Contents |
|--------|----------|
| `db-schemas/` | 5 Drizzle ORM table files + README |
| `api/` | openapi.yaml, generated hooks, Zod schemas, validators + README |
| `ai-engine/` | generate.ts + README |
| `ui-components/` | utils.ts, theme.css, README |
| `workflows/` | 4 workflow pages + constants.ts + README |
| `templates/` | templates API route + UI page + README |

**25 files total**

## Items NOT Extracted

| Item | Reason |
|------|--------|
| Social media OAuth connections | Never implemented |
| Published posts | No posts were ever published |
| Project media files | DB references only — no physical files |
| AI conversation history | Tables exist but empty |

## Owner Actions Required Before Use

1. `opengraph.jpg` — verify copyright before publishing
2. `demo-projects.json` — confirm client name consent for all 5 entries
3. `ai-engine/generate.ts` — replace hardcoded COMPANY constant with DB query
4. AI content packs in DB — run `SELECT * FROM content_packs WHERE id IN (1, 2);` and review before publishing SEO copy
