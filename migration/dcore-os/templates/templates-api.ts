import { Router } from "express";
import { db, templatesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateTemplateBody,
  UpdateTemplateParams,
  UpdateTemplateBody,
  DeleteTemplateParams,
} from "@workspace/api-zod";

const router = Router();

function serializeTemplate(t: typeof templatesTable.$inferSelect) {
  return {
    id: t.id,
    name: t.name,
    projectType: t.projectType,
    googleBusiness: t.googleBusiness,
    facebookPost: t.facebookPost,
    instagramCaption: t.instagramCaption,
    linkedinPost: t.linkedinPost,
    pinterestTitle: t.pinterestTitle,
    pinterestDescription: t.pinterestDescription,
    youtubeTitle: t.youtubeTitle,
    youtubeDescription: t.youtubeDescription,
    blogDraft: t.blogDraft,
    hashtags: t.hashtags,
    localKeywords: t.localKeywords,
    createdAt: t.createdAt.toISOString(),
  };
}

router.get("/templates", async (req, res) => {
  try {
    const { projectType } = req.query;
    let templates = await db.select().from(templatesTable);
    if (projectType) templates = templates.filter((t) => t.projectType === projectType);
    res.json(templates.map(serializeTemplate));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to list templates" });
  }
});

router.post("/templates", async (req, res) => {
  try {
    const body = CreateTemplateBody.parse(req.body);
    const [template] = await db.insert(templatesTable).values(body).returning();
    res.status(201).json(serializeTemplate(template));
  } catch (err) {
    req.log.error(err);
    res.status(400).json({ error: "Failed to create template" });
  }
});

router.patch("/templates/:id", async (req, res) => {
  try {
    const { id } = UpdateTemplateParams.parse({ id: Number(req.params.id) });
    const body = UpdateTemplateBody.parse(req.body);
    const [template] = await db
      .update(templatesTable)
      .set({ ...body, updatedAt: new Date() })
      .where(eq(templatesTable.id, id))
      .returning();
    if (!template) return res.status(404).json({ error: "Not found" });
    res.json(serializeTemplate(template));
  } catch (err) {
    req.log.error(err);
    res.status(400).json({ error: "Failed to update template" });
  }
});

router.delete("/templates/:id", async (req, res) => {
  try {
    const { id } = DeleteTemplateParams.parse({ id: Number(req.params.id) });
    await db.delete(templatesTable).where(eq(templatesTable.id, id));
    res.status(204).end();
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to delete template" });
  }
});

export default router;
