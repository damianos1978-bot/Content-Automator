import { Router } from "express";
import { db, contentPacksTable, projectsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  GetContentPackParams,
  UpdateContentPackParams,
  UpdateContentPackBody,
  ApproveContentPackParams,
  MarkContentPostedParams,
  ScheduleContentPackParams,
  ScheduleContentPackBody,
} from "@workspace/api-zod";

const router = Router();

function serializePack(pack: typeof contentPacksTable.$inferSelect, project?: typeof projectsTable.$inferSelect | null) {
  return {
    id: pack.id,
    projectId: pack.projectId,
    projectTitle: project?.title ?? null,
    projectType: project?.projectType ?? null,
    status: pack.status,
    scheduledAt: pack.scheduledAt ? pack.scheduledAt.toISOString() : null,
    googleBusiness: pack.googleBusiness,
    facebookPost: pack.facebookPost,
    instagramCaption: pack.instagramCaption,
    linkedinPost: pack.linkedinPost,
    pinterestTitle: pack.pinterestTitle,
    pinterestDescription: pack.pinterestDescription,
    youtubeTitle: pack.youtubeTitle,
    youtubeDescription: pack.youtubeDescription,
    blogDraft: pack.blogDraft,
    seoTitle: pack.seoTitle,
    seoMetaDescription: pack.seoMetaDescription,
    imageAltText: pack.imageAltText,
    hashtags: pack.hashtags,
    localKeywords: pack.localKeywords,
    createdAt: pack.createdAt.toISOString(),
  };
}

router.get("/content", async (req, res) => {
  try {
    const { projectId, status } = req.query;
    let packs = await db.select().from(contentPacksTable);
    if (projectId) packs = packs.filter((p) => p.projectId === Number(projectId));
    if (status) packs = packs.filter((p) => p.status === status);

    const projects = await db.select().from(projectsTable);
    const projectMap = new Map(projects.map((p) => [p.id, p]));

    res.json(packs.map((p) => serializePack(p, projectMap.get(p.projectId))));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to list content packs" });
  }
});

router.get("/content/:id", async (req, res) => {
  try {
    const { id } = GetContentPackParams.parse({ id: Number(req.params.id) });
    const [pack] = await db.select().from(contentPacksTable).where(eq(contentPacksTable.id, id));
    if (!pack) return res.status(404).json({ error: "Not found" });
    const [project] = await db.select().from(projectsTable).where(eq(projectsTable.id, pack.projectId));
    res.json(serializePack(pack, project));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to get content pack" });
  }
});

router.patch("/content/:id", async (req, res) => {
  try {
    const { id } = UpdateContentPackParams.parse({ id: Number(req.params.id) });
    const body = UpdateContentPackBody.parse(req.body);
    const [pack] = await db
      .update(contentPacksTable)
      .set({ ...body, updatedAt: new Date() })
      .where(eq(contentPacksTable.id, id))
      .returning();
    if (!pack) return res.status(404).json({ error: "Not found" });
    const [project] = await db.select().from(projectsTable).where(eq(projectsTable.id, pack.projectId));
    res.json(serializePack(pack, project));
  } catch (err) {
    req.log.error(err);
    res.status(400).json({ error: "Failed to update content pack" });
  }
});

router.post("/content/:id/approve", async (req, res) => {
  try {
    const { id } = ApproveContentPackParams.parse({ id: Number(req.params.id) });
    const [pack] = await db
      .update(contentPacksTable)
      .set({ status: "approved", updatedAt: new Date() })
      .where(eq(contentPacksTable.id, id))
      .returning();
    if (!pack) return res.status(404).json({ error: "Not found" });
    const [project] = await db.select().from(projectsTable).where(eq(projectsTable.id, pack.projectId));
    res.json(serializePack(pack, project));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to approve" });
  }
});

router.post("/content/:id/mark-posted", async (req, res) => {
  try {
    const { id } = MarkContentPostedParams.parse({ id: Number(req.params.id) });
    const [pack] = await db
      .update(contentPacksTable)
      .set({ status: "posted", updatedAt: new Date() })
      .where(eq(contentPacksTable.id, id))
      .returning();
    if (!pack) return res.status(404).json({ error: "Not found" });
    const [project] = await db.select().from(projectsTable).where(eq(projectsTable.id, pack.projectId));
    res.json(serializePack(pack, project));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to mark posted" });
  }
});

router.post("/content/:id/schedule", async (req, res) => {
  try {
    const { id } = ScheduleContentPackParams.parse({ id: Number(req.params.id) });
    const body = ScheduleContentPackBody.parse(req.body);
    const [pack] = await db
      .update(contentPacksTable)
      .set({ status: "scheduled", scheduledAt: new Date(body.scheduledAt), updatedAt: new Date() })
      .where(eq(contentPacksTable.id, id))
      .returning();
    if (!pack) return res.status(404).json({ error: "Not found" });
    const [project] = await db.select().from(projectsTable).where(eq(projectsTable.id, pack.projectId));
    res.json(serializePack(pack, project));
  } catch (err) {
    req.log.error(err);
    res.status(400).json({ error: "Failed to schedule" });
  }
});

router.get("/status-board", async (req, res) => {
  try {
    const packs = await db.select().from(contentPacksTable);
    const projects = await db.select().from(projectsTable);
    const projectMap = new Map(projects.map((p) => [p.id, p]));

    const board: Record<string, ReturnType<typeof serializePack>[]> = {
      draft: [],
      needsReview: [],
      approved: [],
      scheduled: [],
      posted: [],
      failed: [],
      pendingConnection: [],
    };

    for (const pack of packs) {
      const s = serializePack(pack, projectMap.get(pack.projectId));
      const key = pack.status === "needs_review" ? "needsReview"
        : pack.status === "pending_connection" ? "pendingConnection"
        : pack.status in board ? pack.status
        : "draft";
      board[key].push(s);
    }

    res.json(board);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to get status board" });
  }
});

export default router;
