import { db } from "./db";
import { logs, settings, type InsertLog, type InsertSettings, type Log, type Settings } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getLogs(): Promise<Log[]>;
  createLog(log: InsertLog): Promise<Log>;
  clearLogs(): Promise<void>;
  getSettings(): Promise<Settings>;
  updateSettings(newSettings: Partial<InsertSettings>): Promise<Settings>;
}

export class DatabaseStorage implements IStorage {
  async getLogs(): Promise<Log[]> {
    return await db.select().from(logs).orderBy(logs.timestamp);
  }

  async createLog(log: InsertLog): Promise<Log> {
    const [newLog] = await db.insert(logs).values(log).returning();
    return newLog;
  }

  async clearLogs(): Promise<void> {
    await db.delete(logs);
  }

  async getSettings(): Promise<Settings> {
    const existing = await db.select().from(settings).limit(1);
    if (existing.length === 0) {
      const [newSettings] = await db.insert(settings).values({ maxAttempts: 3, adminPin: "1234" }).returning();
      return newSettings;
    }
    return existing[0];
  }

  async updateSettings(updates: Partial<InsertSettings>): Promise<Settings> {
    const existing = await this.getSettings();
    const [updated] = await db.update(settings).set(updates).where(eq(settings.id, existing.id)).returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
