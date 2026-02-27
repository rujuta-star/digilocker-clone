import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  mobile: text("mobile").notNull().unique(),
  aadhaar: text("aadhaar").unique(),
  username: text("username"),
  password: text("password"),
  role: text("role").notNull().default("student"), // student, admin
});

export const otps = pgTable("otps", {
  id: serial("id").primaryKey(),
  mobile: text("mobile").notNull(),
  code: text("code").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
});

export const documents = pgTable("documents", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(),
  size: integer("size").notNull(),
  url: text("url").notNull(), // local file path
  uploadDate: timestamp("upload_date").defaultNow(),
  ownerId: integer("owner_id").notNull(), // references users.id
  verificationId: text("verification_id").notNull().unique(), // unique string for QR
  status: text("status").notNull().default("pending"), // pending, verified, rejected
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export const insertDocumentSchema = createInsertSchema(documents).omit({ 
  id: true, 
  uploadDate: true, 
  verificationId: true, 
  url: true, 
  size: true, 
  type: true 
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Document = typeof documents.$inferSelect;
export type InsertDocument = z.infer<typeof insertDocumentSchema>;

export type PublicDocumentResponse = {
  name: string;
  ownerName: string;
  uploadDate: Date | null;
  status: string;
  verificationId: string;
};
