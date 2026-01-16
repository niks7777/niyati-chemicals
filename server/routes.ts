import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertInquirySchema } from "@shared/schema";
import { fromError } from "zod-validation-error";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/inquiries", async (req, res) => {
    try {
      const parsed = insertInquirySchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ 
          error: fromError(parsed.error).toString() 
        });
      }
      
      const inquiry = await storage.createInquiry(parsed.data);
      return res.status(201).json(inquiry);
    } catch (error) {
      console.error("Failed to create inquiry:", error);
      return res.status(500).json({ error: "Failed to submit inquiry" });
    }
  });

  app.get("/api/inquiries", async (req, res) => {
    try {
      const inquiries = await storage.getInquiries();
      return res.json(inquiries);
    } catch (error) {
      console.error("Failed to fetch inquiries:", error);
      return res.status(500).json({ error: "Failed to fetch inquiries" });
    }
  });

  return httpServer;
}
