# AI Generation Engine — DCORE Operating System

Source: `artifacts/api-server/src/routes/generate.ts`

## What it does

Single API call generates a complete 14-field marketing content pack for one project across all platforms simultaneously. Uses OpenAI chat completions with a structured JSON prompt.

## Model

```
gpt-5-mini
```
Accessed via `@workspace/integrations-openai-ai-server` (Replit AI Integrations proxy — no separate API key needed).

## Output: 14 fields in one JSON response

| Field | Platform | Spec |
|-------|----------|------|
| `googleBusiness` | Google Business Profile | 150–300 words, local focus, CTA with phone |
| `facebookPost` | Facebook | 200–400 words, community-focused, includes website |
| `instagramCaption` | Instagram | 150–250 words, visual storytelling, 3–5 emojis |
| `linkedinPost` | LinkedIn | 250–400 words, professional, expertise-focused |
| `pinterestTitle` | Pinterest | 60–100 chars, keyword-rich |
| `pinterestDescription` | Pinterest | 200–500 chars, keyword-rich, local |
| `youtubeTitle` | YouTube Shorts | 60 chars max, compelling |
| `youtubeDescription` | YouTube Shorts | 200–400 chars, keywords + links |
| `blogDraft` | Website Blog | 400–600 words, SEO-optimised, H2 headings |
| `seoTitle` | SEO | 55–65 chars, location + service type |
| `seoMetaDescription` | SEO | 150–160 chars, local keywords |
| `imageAltText` | SEO | 80–120 chars, descriptive |
| `hashtags` | Social | 15–20 hashtags, broad + local mix |
| `localKeywords` | SEO | 10–15 local SEO keywords |

## Routes

```
POST /api/generate                  — create new pack (body: { projectId, customNotes? })
POST /api/generate/:id/regenerate  — regenerate existing pack
```

## CRITICAL: Replace hardcoded COMPANY object before integrating into OS

Current code (line ~9 of `generate.ts`):
```ts
const COMPANY = {
  name: "D-Core Construction Ltd",
  website: "https://dcoreconstruction.co.uk",
  // ...hardcoded values
};
```

**MUST be replaced with a DB query:**
```ts
const [company] = await db.select().from(brandProfileTable).limit(1);
// then use company.name, company.website etc. in the prompt
```

This single change makes the engine work for any brand/client in the OS.

## Error handling

- Returns 404 if project not found
- Returns 500 with `{ error: "Failed to generate content pack" }` on AI failure
- AI response is regex-extracted as JSON (`/\{[\s\S]*\}/`) — robust to preamble text
- If project already has a pack, it updates it (upsert pattern)
