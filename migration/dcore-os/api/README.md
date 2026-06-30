# API Layer — DCORE Operating System

Source: `lib/api-spec/openapi.yaml` + generated outputs via Orval

## Regenerating after schema changes

```bash
pnpm --filter @workspace/api-spec run codegen
```

This regenerates:
- `generated-hooks.ts` — TanStack React Query hooks (one per endpoint)
- `generated-schemas.ts` — Zod schemas for request/response validation
- `zod-validators.ts` — Full Zod type validators for server-side use

## Route Groups (6 total)

| Group | Base path | Description |
|-------|-----------|-------------|
| `health` | `GET /api/healthz` | Server health check |
| `projects` | `/api/projects` | CRUD + media upload + stats |
| `content` | `/api/content` | Content pack CRUD + approve/schedule/posted/status-board |
| `templates` | `/api/templates` | Reusable template CRUD |
| `calendar` | `/api/calendar` | Weekly calendar view |
| `generate` | `/api/generate` | AI generation + regeneration |

## Key Endpoints

```
GET    /api/projects                    — list (filter by status, projectType)
POST   /api/projects                    — create
GET    /api/projects/:id                — get one
PATCH  /api/projects/:id               — update
DELETE /api/projects/:id               — delete
POST   /api/projects/:id/media         — upload media (multipart)
GET    /api/projects/stats             — dashboard stats

GET    /api/content                    — list packs (filter by status, projectId)
GET    /api/content/:id                — get one
PATCH  /api/content/:id               — update fields
POST   /api/content/:id/approve       — set status = approved
POST   /api/content/:id/schedule      — set status = scheduled + scheduledAt
POST   /api/content/:id/posted        — set status = posted
GET    /api/content/status-board      — grouped by status (for Kanban)

GET    /api/templates                  — list (filter by projectType)
POST   /api/templates                  — create
PATCH  /api/templates/:id             — update
DELETE /api/templates/:id             — delete

GET    /api/calendar                   — entries for week (param: weekStart YYYY-MM-DD)

POST   /api/generate                   — generate new content pack (body: { projectId, customNotes? })
POST   /api/generate/:id/regenerate   — regenerate existing pack
```

## Using the React Query hooks

```tsx
import { useListProjects, useGenerateContentPack } from "@workspace/api-client-react";

// List
const { data: projects } = useListProjects({ status: "ready" });

// Generate
const generate = useGenerateContentPack();
await generate.mutateAsync({ data: { projectId: 3, customNotes: "..." } });
```
