import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const templatesTable = pgTable("templates", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  projectType: text("project_type").notNull(),
  googleBusiness: text("google_business"),
  facebookPost: text("facebook_post"),
  instagramCaption: text("instagram_caption"),
  linkedinPost: text("linkedin_post"),
  pinterestTitle: text("pinterest_title"),
  pinterestDescription: text("pinterest_description"),
  youtubeTitle: text("youtube_title"),
  youtubeDescription: text("youtube_description"),
  blogDraft: text("blog_draft"),
  hashtags: text("hashtags"),
  localKeywords: text("local_keywords"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertTemplateSchema = createInsertSchema(templatesTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertTemplate = z.infer<typeof insertTemplateSchema>;
export type Template = typeof templatesTable.$inferSelect;
