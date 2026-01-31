import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.logs.list.path, async (_req, res) => {
    const logs = await storage.getLogs();
    res.json(logs);
  });

  app.post(api.logs.create.path, async (req, res) => {
    const log = await storage.createLog(req.body);
    res.status(201).json(log);
  });

  app.delete(api.logs.clear.path, async (_req, res) => {
    await storage.clearLogs();
    res.status(204).send();
  });

  app.get(api.settings.get.path, async (_req, res) => {
    const settings = await storage.getSettings();
    res.json(settings);
  });

  app.put(api.settings.update.path, async (req, res) => {
    const settings = await storage.updateSettings(req.body);
    res.json(settings);
  });

  app.post(api.settings.verifyPayment.path, async (req, res) => {
    // In a real app, you would verify the reference with Paystack API here
    const settings = await storage.updateSettings({ isPremium: true });
    res.json({ success: true });
  });

  return httpServer;
}
