import { db } from "./db";
import { users, documents, otps, type InsertUser, type User, type InsertDocument, type Document } from "@shared/schema";
import { eq, and, gt } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByMobile(mobile: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserAadhaar(id: number, aadhaar: string): Promise<User>;
  getUsers(): Promise<User[]>;

  createOtp(mobile: string, code: string): Promise<void>;
  verifyOtp(mobile: string, code: string): Promise<boolean>;

  createDocument(doc: InsertDocument): Promise<Document>;
  getDocumentsByOwner(ownerId: number): Promise<Document[]>;
  getAllDocuments(): Promise<Document[]>;
  getDocumentById(id: number): Promise<Document | undefined>;
  getDocumentByVerificationId(verificationId: string): Promise<Document | undefined>;
  updateDocumentStatus(id: number, status: string): Promise<Document>;
  deleteDocument(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }
  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }
  async getUserByMobile(mobile: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.mobile, mobile));
    return user;
  }
  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }
  async updateUserAadhaar(id: number, aadhaar: string): Promise<User> {
    const [updated] = await db.update(users).set({ aadhaar }).where(eq(users.id, id)).returning();
    return updated;
  }
  async getUsers(): Promise<User[]> {
    return await db.select().from(users);
  }

  async createOtp(mobile: string, code: string): Promise<void> {
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 mins
    await db.insert(otps).values({ mobile, code, expiresAt });
  }
  async verifyOtp(mobile: string, code: string): Promise<boolean> {
    const [otp] = await db.select().from(otps).where(
      and(
        eq(otps.mobile, mobile),
        eq(otps.code, code),
        gt(otps.expiresAt, new Date())
      )
    ).limit(1);
    return !!otp;
  }

  async createDocument(doc: InsertDocument): Promise<Document> {
    const [document] = await db.insert(documents).values(doc).returning();
    return document;
  }
  async getDocumentsByOwner(ownerId: number): Promise<Document[]> {
    return await db.select().from(documents).where(eq(documents.ownerId, ownerId));
  }
  async getAllDocuments(): Promise<Document[]> {
    return await db.select().from(documents);
  }
  async getDocumentById(id: number): Promise<Document | undefined> {
    const [doc] = await db.select().from(documents).where(eq(documents.id, id));
    return doc;
  }
  async getDocumentByVerificationId(verificationId: string): Promise<Document | undefined> {
    const [doc] = await db.select().from(documents).where(eq(documents.verificationId, verificationId));
    return doc;
  }
  async updateDocumentStatus(id: number, status: string): Promise<Document> {
    const [updated] = await db.update(documents).set({ status }).where(eq(documents.id, id)).returning();
    return updated;
  }
  async deleteDocument(id: number): Promise<void> {
    await db.delete(documents).where(eq(documents.id, id));
  }
}

export const storage = new DatabaseStorage();
