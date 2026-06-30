import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const contentPacksTable = pgTable("content_packs", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").notNull(),
  status: text("status").notNull().default("draft"),
  scheduledAt: timestamp("scheduled_at", { withTimezone: true }),
  googleBusiness: text("google_business"),
  facebookPost: text("facebook_post"),
  instagramCaption: text("instagram_caption"),
  linkedinPost: text("linkedin_post"),
  pinterestTitle: text("pinterest_title"),
  pinterestDescription: text("pinterest_description"),
  youtubeTitle: text("youtube_title"),
  youtubeDescription: text("youtube_description"),
  blogDraft: text("blog_draft"),
  seoTitle: text("seo_title"),
  seoMetaDescription: text("seo_meta_description"),
  imageAltText: text("image_alt_text"),
  hashtags: text("hashtags"),
  localKeywords: text("local_keywords"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertContentPackSchema = createInsertSchema(contentPacksTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertContentPack = z.infer<typeof insertContentPackSchema>;
export type ContentPack = typeof contentPacksTable.$inferSelect;
