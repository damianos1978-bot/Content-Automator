import { Router } from "express";
import { db, contentPacksTable, projectsTable } from "@workspace/db";

const router = Router();

router.get("/calendar", async (req, res) => {
  try {
    const { weekStart } = req.query;
    const packs = await db.select().from(contentPacksTable);
    const projects = await db.select().from(projectsTable);
    const projectMap = new Map(projects.map((p) => [p.id, p]));

    let start: Date;
    if (weekStart) {
      start = new Date(weekStart as string);
    } else {
      start = new Date();
      start.setDate(start.getDate() - start.getDay());
      start.setHours(0, 0, 0, 0);
    }
    const end = new Date(start);
    end.setDate(end.getDate() + 7);

    const entries = packs
      .filter((p) => p.scheduledAt && p.scheduledAt >= start && p.scheduledAt < end)
      .map((p) => {
        const project = projectMap.get(p.projectId);
        const platforms: string[] = [];
        if (p.googleBusiness) platforms.push("google_business");
        if (p.facebookPost) platforms.push("facebook");
        if (p.instagramCaption) platforms.push("instagram");
        if (p.linkedinPost) platforms.push("linkedin");
        if (p.pinterestTitle) platforms.push("pinterest");
        if (p.youtubeTitle) platforms.push("youtube");
        return {
          id: p.id,
          date: p.scheduledAt!.toISOString(),
          contentPackId: p.id,
          projectTitle: project?.title ?? "Unknown",
          projectType: project?.projectType ?? "Unknown",
          status: p.status,
          platforms,
        };
      });

    res.json(entries);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to get calendar" });
  }
});

export default router;
