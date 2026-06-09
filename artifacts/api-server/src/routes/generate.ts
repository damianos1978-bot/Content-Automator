import { Router } from "express";
import { db, contentPacksTable, projectsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { openai } from "@workspace/integrations-openai-ai-server";
import { GenerateContentPackBody, RegenerateContentPackParams } from "@workspace/api-zod";

const router = Router();

const COMPANY = {
  name: "D-Core Construction Ltd",
  website: "https://dcoreconstruction.co.uk",
  email: "info@dcoreconstruction.co.uk",
  phone: "07538 001562",
  serviceAreas: "Northolt, Greenford, Ealing, Harrow, Wembley, Uxbridge, West London",
};

async function generatePack(
  projectType: string,
  projectTitle: string,
  description: string | null | undefined,
  location: string | null | undefined,
  customNotes?: string
) {
  const context = `
Company: ${COMPANY.name}
Website: ${COMPANY.website}
Phone: ${COMPANY.phone}
Email: ${COMPANY.email}
Service Areas: ${COMPANY.serviceAreas}
Project Type: ${projectType}
Project Title: ${projectTitle}
Location: ${location || "West London"}
Description: ${description || "A high-quality construction project"}
${customNotes ? `Additional Notes: ${customNotes}` : ""}
`.trim();

  const prompt = `You are a professional construction marketing copywriter for ${COMPANY.name}.
Generate a complete social media content pack for the following project.

${context}

Respond ONLY with valid JSON in this exact structure:
{
  "googleBusiness": "Google Business Profile update (150-300 words, local focus, call to action with phone number)",
  "facebookPost": "Facebook post (200-400 words, engaging, community-focused, includes website)",
  "instagramCaption": "Instagram caption (150-250 words, visual storytelling, 3-5 relevant emojis, strong opening line)",
  "linkedinPost": "LinkedIn post (250-400 words, professional tone, expertise-focused, business results)",
  "pinterestTitle": "Pinterest pin title (60-100 chars, keyword-rich)",
  "pinterestDescription": "Pinterest pin description (200-500 chars, keyword-rich, local)",
  "youtubeTitle": "YouTube Shorts title (60 chars max, compelling)",
  "youtubeDescription": "YouTube Shorts description (200-400 chars, keywords, links)",
  "blogDraft": "Website blog post draft (400-600 words, SEO-optimised, includes H2 headings, local keywords)",
  "seoTitle": "SEO page title (55-65 chars, includes location and service type)",
  "seoMetaDescription": "SEO meta description (150-160 chars, compelling, local keywords)",
  "imageAltText": "Image alt text (80-120 chars, descriptive, includes location and service)",
  "hashtags": "#hashtag1 #hashtag2 ... (15-20 relevant hashtags mix of broad and local)",
  "localKeywords": "keyword1, keyword2, keyword3 ... (10-15 local SEO keywords)"
}`;

  const response = await openai.chat.completions.create({
    model: "gpt-5-mini",
    max_completion_tokens: 8192,
    messages: [{ role: "user", content: prompt }],
  });

  const raw = response.choices[0]?.message?.content ?? "{}";
  const jsonMatch = raw.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("No JSON found in AI response");
  return JSON.parse(jsonMatch[0]);
}

router.post("/generate", async (req, res) => {
  try {
    const body = GenerateContentPackBody.parse(req.body);
    const [project] = await db
      .select()
      .from(projectsTable)
      .where(eq(projectsTable.id, body.projectId));

    if (!project) return res.status(404).json({ error: "Project not found" });

    const generated = await generatePack(
      project.projectType,
      project.title,
      project.description,
      project.location,
      body.customNotes
    );

    const existing = await db
      .select()
      .from(contentPacksTable)
      .where(eq(contentPacksTable.projectId, project.id));

    let pack;
    if (existing.length > 0) {
      const [updated] = await db
        .update(contentPacksTable)
        .set({ ...generated, status: "draft", updatedAt: new Date() })
        .where(eq(contentPacksTable.projectId, project.id))
        .returning();
      pack = updated;
    } else {
      const [created] = await db
        .insert(contentPacksTable)
        .values({ projectId: project.id, status: "draft", ...generated })
        .returning();
      pack = created;

      await db
        .update(projectsTable)
        .set({ contentPackId: created.id, status: "ready", updatedAt: new Date() })
        .where(eq(projectsTable.id, project.id));
    }

    res.status(201).json({
      id: pack.id,
      projectId: pack.projectId,
      projectTitle: project.title,
      projectType: project.projectType,
      status: pack.status,
      scheduledAt: null,
      ...generated,
      createdAt: pack.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to generate content pack" });
  }
});

router.post("/generate/:id/regenerate", async (req, res) => {
  try {
    const { id } = RegenerateContentPackParams.parse({ id: Number(req.params.id) });
    const [pack] = await db
      .select()
      .from(contentPacksTable)
      .where(eq(contentPacksTable.id, id));

    if (!pack) return res.status(404).json({ error: "Content pack not found" });

    const [project] = await db
      .select()
      .from(projectsTable)
      .where(eq(projectsTable.id, pack.projectId));

    if (!project) return res.status(404).json({ error: "Project not found" });

    const generated = await generatePack(
      project.projectType,
      project.title,
      project.description,
      project.location
    );

    const [updated] = await db
      .update(contentPacksTable)
      .set({ ...generated, status: "draft", updatedAt: new Date() })
      .where(eq(contentPacksTable.id, id))
      .returning();

    res.json({
      id: updated.id,
      projectId: updated.projectId,
      projectTitle: project.title,
      projectType: project.projectType,
      status: updated.status,
      scheduledAt: updated.scheduledAt ? updated.scheduledAt.toISOString() : null,
      ...generated,
      createdAt: updated.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to regenerate content pack" });
  }
});

export default router;
