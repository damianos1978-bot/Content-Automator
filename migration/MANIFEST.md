# D-CORE Migration Package — Manifest

**Source project:** D-CORE Auto Publisher (`artifacts/dcore-publisher` + `artifacts/api-server`)
**Status:** MIGRATION_COMPLETED
**Date:** 2026-06-30

---

## → D-Core Construction Website

| Source | Destination | Notes |
|--------|-------------|-------|
| `artifacts/dcore-publisher/public/favicon.svg` | `dcore-website/brand-assets/favicon.svg` | Orange square SVG logo |
| `artifacts/dcore-publisher/public/opengraph.jpg` | `dcore-website/brand-assets/opengraph.jpg` | ⚠️ Owner review required |
| *(extracted from index.css)* | `dcore-website/brand-assets/brand-tokens.json` | Colors, fonts, radius — JSON format |
| `artifacts/dcore-publisher/src/lib/constants.ts` → COMPANY_DETAILS | `dcore-website/business-data/company.json` | Name, website, email, phone, serviceAreas |
| `artifacts/dcore-publisher/src/lib/constants.ts` → PROJECT_TYPES | `dcore-website/business-data/service-types.json` | 12 construction service types |
| *(from DB seed data)* | `dcore-website/portfolio/demo-projects.json` | 5 projects ⚠️ client names need consent check |
| *(from DB seed data)* | `dcore-website/seo/service-areas.json` | West London service area array |
| *(generated)* | `dcore-website/seo/README.md` | SQL queries + instructions for AI SEO content |

**Total files → Website: 8**

---

## → DCORE Operating System

### DB Schemas

| Source | Destination | Notes |
|--------|-------------|-------|
| `lib/db/src/schema/projects.ts` | `dcore-os/db-schemas/projects.ts` | Drizzle ORM table definition |
| `lib/db/src/schema/content-packs.ts` | `dcore-os/db-schemas/content-packs.ts` | 14-field content pack model |
| `lib/db/src/schema/templates.ts` | `dcore-os/db-schemas/templates.ts` | Per-type content templates |
| `lib/db/src/schema/conversations.ts` | `dcore-os/db-schemas/conversations.ts` | AI chat history |
| `lib/db/src/schema/messages.ts` | `dcore-os/db-schemas/messages.ts` | AI chat messages |
| *(generated)* | `dcore-os/db-schemas/README.md` | Table docs + brand_profile migration note |

### API Layer

| Source | Destination | Notes |
|--------|-------------|-------|
| `lib/api-spec/openapi.yaml` | `dcore-os/api/openapi.yaml` | Full OpenAPI 3.1 spec (804 lines) |
| `lib/api-client-react/src/generated/api.ts` | `dcore-os/api/generated-hooks.ts` | TanStack Query React hooks |
| `lib/api-client-react/src/generated/api.schemas.ts` | `dcore-os/api/generated-schemas.ts` | Zod schemas |
| `lib/api-zod/src/generated/api.ts` | `dcore-os/api/zod-validators.ts` | Server-side Zod validators |
| *(generated)* | `dcore-os/api/README.md` | All endpoints + usage examples |

### AI Engine

| Source | Destination | Notes |
|--------|-------------|-------|
| `artifacts/api-server/src/routes/generate.ts` | `dcore-os/ai-engine/generate.ts` | ⚠️ COMPANY const must be DB-driven |
| *(generated)* | `dcore-os/ai-engine/README.md` | Integration guide + critical notes |

### UI Components

| Source | Destination | Notes |
|--------|-------------|-------|
| `artifacts/dcore-publisher/src/lib/utils.ts` | `dcore-os/ui-components/utils.ts` | `cn()` utility (required by all components) |
| `artifacts/dcore-publisher/src/index.css` | `dcore-os/ui-components/theme.css` | Full CSS variable theme |
| *(generated)* | `dcore-os/ui-components/README.md` | Manifest of all 40+ components + stack |

### Workflow Modules

| Source | Destination | Notes |
|--------|-------------|-------|
| `artifacts/dcore-publisher/src/pages/status-board.tsx` | `dcore-os/workflows/status-board.tsx` | Kanban pipeline (6 columns) |
| `artifacts/dcore-publisher/src/pages/calendar.tsx` | `dcore-os/workflows/calendar.tsx` | Weekly content calendar |
| `artifacts/dcore-publisher/src/pages/generate.tsx` | `dcore-os/workflows/generate-wizard.tsx` | 3-step AI generation wizard |
| `artifacts/dcore-publisher/src/pages/content-detail.tsx` | `dcore-os/workflows/content-pack-editor.tsx` | Per-platform content editor |
| `artifacts/dcore-publisher/src/lib/constants.ts` | `dcore-os/workflows/constants.ts` | Status colors, project types, company data |
| *(generated)* | `dcore-os/workflows/README.md` | Workflow module documentation |

### Templates

| Source | Destination | Notes |
|--------|-------------|-------|
| `artifacts/api-server/src/routes/templates.ts` | `dcore-os/templates/templates-api.ts` | Express routes for templates CRUD |
| `artifacts/dcore-publisher/src/pages/templates.tsx` | `dcore-os/templates/templates-page.tsx` | Templates management UI |
| *(generated)* | `dcore-os/templates/README.md` | DB data + API docs |

**Total files → DCORE OS: 22**

---

## Blocked Items (not transferred)

| Item | Reason |
|------|--------|
| Social media OAuth connections | Never implemented — all placeholder cards with no OAuth code |
| Actual published posts | No posts were ever published — system was not connected to platforms |
| Media files (photos/videos) | Stored as JSONB references in DB only — no physical files in filesystem |
| AI conversation history | `conversations` + `messages` tables exist but are empty |
| `opengraph.jpg` content | Transferred but ⚠️ requires owner verification of copyright before use |
| Client names in portfolio | Transferred but ⚠️ requires consent confirmation before public use |

---

## Summary

| Target | Files transferred |
|--------|------------------|
| D-Core Construction Website | 8 |
| DCORE Operating System | 22 |
| **Total** | **30** |
| Blocked | 6 items (documented above) |
