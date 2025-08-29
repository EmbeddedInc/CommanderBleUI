import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertImplantSchema, insertScheduleSchema, insertAccessPointSettingsSchema, insertSystemMetricsSchema, insertRssiMeasurementSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Implants routes
  app.get("/api/implants", async (req, res) => {
    try {
      const implants = await storage.getImplants();
      res.json(implants);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch implants" });
    }
  });

  app.get("/api/implants/:id", async (req, res) => {
    try {
      const implant = await storage.getImplant(req.params.id);
      if (!implant) {
        return res.status(404).json({ message: "Implant not found" });
      }
      res.json(implant);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch implant" });
    }
  });

  app.post("/api/implants", async (req, res) => {
    try {
      const validatedData = insertImplantSchema.parse(req.body);
      const implant = await storage.createImplant(validatedData);
      res.status(201).json(implant);
    } catch (error) {
      res.status(400).json({ message: "Invalid implant data" });
    }
  });

  app.patch("/api/implants/:id", async (req, res) => {
    try {
      const validatedData = insertImplantSchema.partial().parse(req.body);
      const implant = await storage.updateImplant(req.params.id, validatedData);
      if (!implant) {
        return res.status(404).json({ message: "Implant not found" });
      }
      res.json(implant);
    } catch (error) {
      res.status(400).json({ message: "Invalid implant data" });
    }
  });

  app.delete("/api/implants/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteImplant(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Implant not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete implant" });
    }
  });

  // Schedules routes
  app.get("/api/schedules", async (req, res) => {
    try {
      const schedules = await storage.getSchedules();
      res.json(schedules);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch schedules" });
    }
  });

  app.get("/api/schedules/implant/:implantId", async (req, res) => {
    try {
      const schedules = await storage.getSchedulesByImplant(req.params.implantId);
      res.json(schedules);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch schedules" });
    }
  });

  app.post("/api/schedules", async (req, res) => {
    try {
      const validatedData = insertScheduleSchema.parse(req.body);
      const schedule = await storage.createSchedule(validatedData);
      res.status(201).json(schedule);
    } catch (error) {
      res.status(400).json({ message: "Invalid schedule data" });
    }
  });

  app.patch("/api/schedules/:id", async (req, res) => {
    try {
      const validatedData = insertScheduleSchema.partial().parse(req.body);
      const schedule = await storage.updateSchedule(req.params.id, validatedData);
      if (!schedule) {
        return res.status(404).json({ message: "Schedule not found" });
      }
      res.json(schedule);
    } catch (error) {
      res.status(400).json({ message: "Invalid schedule data" });
    }
  });

  app.delete("/api/schedules/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteSchedule(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Schedule not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete schedule" });
    }
  });

  // Access Point Settings routes
  app.get("/api/settings/access-point", async (req, res) => {
    try {
      const settings = await storage.getAccessPointSettings();
      res.json(settings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch access point settings" });
    }
  });

  app.put("/api/settings/access-point", async (req, res) => {
    try {
      const validatedData = insertAccessPointSettingsSchema.parse(req.body);
      const settings = await storage.updateAccessPointSettings(validatedData);
      res.json(settings);
    } catch (error) {
      res.status(400).json({ message: "Invalid settings data" });
    }
  });

  // System Metrics routes
  app.get("/api/metrics", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
      const metrics = await storage.getSystemMetrics(limit);
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch metrics" });
    }
  });

  app.post("/api/metrics", async (req, res) => {
    try {
      const validatedData = insertSystemMetricsSchema.parse(req.body);
      const metrics = await storage.createSystemMetrics(validatedData);
      res.status(201).json(metrics);
    } catch (error) {
      res.status(400).json({ message: "Invalid metrics data" });
    }
  });

  // RSSI Measurements routes
  app.get("/api/rssi/:implantId", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
      const measurements = await storage.getRssiMeasurements(req.params.implantId, limit);
      res.json(measurements);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch RSSI measurements" });
    }
  });

  app.post("/api/rssi", async (req, res) => {
    try {
      const validatedData = insertRssiMeasurementSchema.parse(req.body);
      const measurement = await storage.createRssiMeasurement(validatedData);
      res.status(201).json(measurement);
    } catch (error) {
      res.status(400).json({ message: "Invalid RSSI measurement data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
