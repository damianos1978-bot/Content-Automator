import { Router } from "express";
import { db, projectsTable, contentPacksTable } from "@workspace/db";
import { eq, count, sql } from "drizzle-orm";
import {
  CreateProjectBody,
  UpdateProjectParams,
  UpdateProjectBody,
  DeleteProjectParams,
  GetProjectParams,
  UploadProjectMediaParams,
} from "@workspace/api-zod";
import multer from "multer";
import path from "path";
import fs from "fs";

const router = Router();
const upload = multer({ dest: "/tmp/uploads/" });

router.get("/projects", async (req, res) => {
  try {
    const { status, projectType } = req.query;
    let query = db.select().from(projectsTable);
    const rows = await query;
    let results = rows;
    if (status) results = results.filter((p) => p.status === status);
    if (projectType) results = results.filter((p) => p.projectType === projectType);
    const packs = await db.select().from(contentPacksTable);
    const packMap = new Map(packs.map((p) => [p.projectId, p]));
    const enriched = results.map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      projectType: p.projectType,
      location: p.location,
      clientName: p.clientName,
      status: p.status,
      mediaFiles: p.mediaFiles ?? [],
      contentPackId: p.contentPackId ?? packMap.get(p.id)?.id ?? null,
      createdAt: p.createdAt.toISOString(),
    }));
    res.json(enriched);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to list projects" });
  }
});

router.post("/projects", async (req, res) => {
  try {
    const body = CreateProjectBody.parse(req.body);
    const [project] = await db
      .insert(projectsTable)
      .values({
        title: body.title,
        description: body.description ?? null,
        projectType: body.projectType,
        location: body.location ?? null,
        clientName: body.clientName ?? null,
        status: "draft",
      })
      .returning();
    res.status(201).json({
      id: project.id,
      title: project.title,
      description: project.description,
      projectType: project.projectType,
      location: project.location,
      clientName: project.clientName,
      status: project.status,
      mediaFiles: project.mediaFiles ?? [],
      contentPackId: null,
      createdAt: project.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    res.status(400).json({ error: "Failed to create project" });
  }
});

router.get("/projects/stats", async (req, res) => {
  try {
    const projects = await db.select().from(projectsTable);
    const packs = await db.select().from(contentPacksTable);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const byType: Record<string, number> = {};
    for (const p of projects) {
      byType[p.projectType] = (byType[p.projectType] || 0) + 1;
    }
    res.json({
      total: projects.length,
      draft: packs.filter((p) => p.status === "draft").length,
      approved: packs.filter((p) => p.status === "approved").length,
      scheduled: packs.filter((p) => p.status === "scheduled").length,
      posted: packs.filter((p) => p.status === "posted").length,
      thisWeek: projects.filter((p) => p.createdAt > weekAgo).length,
      byType: Object.entries(byType).map(([projectType, count]) => ({ projectType, count })),
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to get stats" });
  }
});

router.get("/projects/:id", async (req, res) => {
  try {
    const { id } = GetProjectParams.parse({ id: Number(req.params.id) });
    const [project] = await db.select().from(projectsTable).where(eq(projectsTable.id, id));
    if (!project) return res.status(404).json({ error: "Not found" });
    const [pack] = await db.select().from(contentPacksTable).where(eq(contentPacksTable.projectId, id));
    res.json({
      id: project.id,
      title: project.title,
      description: project.description,
      projectType: project.projectType,
      location: project.location,
      clientName: project.clientName,
      status: project.status,
      mediaFiles: project.mediaFiles ?? [],
      contentPackId: project.contentPackId ?? pack?.id ?? null,
      createdAt: project.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to get project" });
  }
});

router.patch("/projects/:id", async (req, res) => {
  try {
    const { id } = UpdateProjectParams.parse({ id: Number(req.params.id) });
    const body = UpdateProjectBody.parse(req.body);
    const [project] = await db
      .update(projectsTable)
      .set({ ...body, updatedAt: new Date() })
      .where(eq(projectsTable.id, id))
      .returning();
    if (!project) return res.status(404).json({ error: "Not found" });
    res.json({
      id: project.id,
      title: project.title,
      description: project.description,
      projectType: project.projectType,
      location: project.location,
      clientName: project.clientName,
      status: project.status,
      mediaFiles: project.mediaFiles ?? [],
      contentPackId: project.contentPackId ?? null,
      createdAt: project.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    res.status(400).json({ error: "Failed to update project" });
  }
});

router.delete("/projects/:id", async (req, res) => {
  try {
    const { id } = DeleteProjectParams.parse({ id: Number(req.params.id) });
    await db.delete(projectsTable).where(eq(projectsTable.id, id));
    res.status(204).end();
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to delete project" });
  }
});

router.post("/projects/:id/media", upload.array("files"), async (req, res) => {
  try {
    const { id } = UploadProjectMediaParams.parse({ id: Number(req.params.id) });
    const [project] = await db.select().from(projectsTable).where(eq(projectsTable.id, id));
    if (!project) return res.status(404).json({ error: "Not found" });

    const files = (req.files as Express.Multer.File[]) ?? [];
    const existingMedia: Array<{ id: number; filename: string; url: string; type: string; size: number | null }> =
      (project.mediaFiles as any[]) ?? [];

    const newMedia = files.map((f, i) => ({
      id: Date.now() + i,
      filename: f.originalname,
      url: `/api/media/${f.filename}`,
      type: f.mimetype.startsWith("video") ? "video" : "image",
      size: f.size,
    }));

    const allMedia = [...existingMedia, ...newMedia];
    await db.update(projectsTable).set({ mediaFiles: allMedia }).where(eq(projectsTable.id, id));

    res.json(newMedia);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to upload media" });
  }
});

export default router;
