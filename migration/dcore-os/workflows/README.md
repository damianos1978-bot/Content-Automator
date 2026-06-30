# Workflow Modules — DCORE Operating System

Source: `artifacts/dcore-publisher/src/pages/`

## 4 Core Workflow Modules

---

### 1. Kanban Status Pipeline (`status-board.tsx`)

A horizontal Kanban board showing all content packs grouped by status.

**7 statuses:**
```
Draft → Needs Review → Approved → Scheduled → Pending API → Failed → Posted
```

**Colour coding:**
- Draft: gray
- Needs Review: yellow
- Approved: blue
- Scheduled: purple
- Pending API: orange
- Failed: red
- Posted: green (shown on dashboard stats)

**Data source:** `GET /api/content/status-board` — returns object with keys `draft`, `needsReview`, `approved`, `scheduled`, `pendingConnection`, `failed`, `posted`.

Each card shows: project type, title, pack ID, creation date. Clicking navigates to the content pack editor.

---

### 2. Weekly Calendar View (`calendar.tsx`)

A 7-column weekly grid (Mon–Sun) showing scheduled and approved content.

- Today's column is highlighted with an orange bottom border
- Each entry shows: project type, title, platform badges
- Data source: `GET /api/calendar?weekStart=YYYY-MM-DD`
- Uses `date-fns` for week calculation (`startOfWeek`, `addDays`, `isSameDay`)

---

### 3. AI Generation Wizard (`generate-wizard.tsx`)

A 3-step linear wizard that produces a content pack:

**Step 1 — Select Project**
- Dropdown list of all projects from `GET /api/projects`
- Link to create a new project if none exist

**Step 2 — Upload Media**
- Drag-and-drop file dropzone (images + video)
- Preview grid with remove button per file
- Uploads via `POST /api/projects/:id/media` (multipart form)

**Step 3 — Generator Brief**
- Free-text textarea for custom notes / AI instructions
- "Generate Content Pack" button → `POST /api/generate`
- On success, redirects to the content pack editor for that pack

**State:** local React state only (no global store needed).

---

### 4. Content Pack Editor (`content-pack-editor.tsx`)

Per-platform editing interface for a generated content pack.

**Layout:** 2-column grid on XL screens, 1 column on smaller.

**Left column:**
- Google Business Profile (textarea)
- Facebook & Instagram (textarea + hashtags input)
- LinkedIn (textarea)

**Right column:**
- Website & SEO (blog draft + SEO title + meta desc + alt text + keywords)
- Pinterest (title input + description textarea)
- YouTube Shorts (title input + description textarea)

**Action bar (sticky):**
- Save Draft → `PATCH /api/content/:id`
- Regenerate → `POST /api/generate/:id/regenerate`
- Approve All → `POST /api/content/:id/approve`
- Schedule → `POST /api/content/:id/schedule`
- Mark Posted → `POST /api/content/:id/posted`

**Dependencies:** `@workspace/api-client-react` hooks, `react-icons/si` (Google, Facebook, Instagram, Pinterest, YouTube), `lucide-react` (Linkedin icon — note: `SiLinkedin` does NOT exist in the installed version of react-icons, use `Linkedin` from lucide-react).

---

### `constants.ts`

Exports:
- `COMPANY_DETAILS` — company name, website, email, phone, serviceAreas
- `PROJECT_TYPES` — 12 construction service types
- `STATUS_COLORS` — Tailwind bg-class map per status string
