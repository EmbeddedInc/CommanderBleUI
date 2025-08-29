import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, real, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const implants = pgTable("implants", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  serialNumber: text("serial_number").notNull().unique(),
  name: text("name"),
  status: text("status").notNull().default("offline"), // advertising, connected, active, error, offline
  batteryLevel: integer("battery_level"), // 0-100 percentage
  txPower: integer("tx_power").notNull().default(-5),
  csmaEnabled: boolean("csma_enabled").notNull().default(true),
  retries: integer("retries").notNull().default(3),
  rssi: real("rssi"),
  lastSeen: timestamp("last_seen"),
  createdAt: timestamp("created_at").default(sql`now()`),
  // Sensor configurations
  ecg1Enabled: boolean("ecg1_enabled").notNull().default(true),
  ecg1SamplingRate: integer("ecg1_sampling_rate").notNull().default(250),
  ecg2Enabled: boolean("ecg2_enabled").notNull().default(true),
  ecg2SamplingRate: integer("ecg2_sampling_rate").notNull().default(250),
  pressure1Enabled: boolean("pressure1_enabled").notNull().default(true),
  pressure1SamplingRate: integer("pressure1_sampling_rate").notNull().default(100),
  pressure2Enabled: boolean("pressure2_enabled").notNull().default(true),
  pressure2SamplingRate: integer("pressure2_sampling_rate").notNull().default(100),
  temperature1Enabled: boolean("temperature1_enabled").notNull().default(true),
  temperature2Enabled: boolean("temperature2_enabled").notNull().default(true),
  activityEnabled: boolean("activity_enabled").notNull().default(true),
});

export const schedules = pgTable("schedules", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // global, per-implant
  implantId: varchar("implant_id").references(() => implants.id),
  blocks: jsonb("blocks").notNull().default([]), // array of schedule blocks
  isActive: boolean("is_active").notNull().default(false),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const accessPointSettings = pgTable("access_point_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  rssiThreshold: integer("rssi_threshold").notNull().default(-70),
  receiverGain: integer("receiver_gain").notNull().default(20),
  txPower: integer("tx_power").notNull().default(-5),
  updatedAt: timestamp("updated_at").default(sql`now()`),
});

export const systemMetrics = pgTable("system_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  timestamp: timestamp("timestamp").default(sql`now()`),
  transmissionSuccess: real("transmission_success").notNull(),
  droppedPackets: integer("dropped_packets").notNull(),
  avgLatency: real("avg_latency").notNull(),
  activeConnections: integer("active_connections").notNull(),
});

export const rssiMeasurements = pgTable("rssi_measurements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  implantId: varchar("implant_id").notNull().references(() => implants.id),
  timestamp: timestamp("timestamp").default(sql`now()`),
  rssi: real("rssi").notNull(),
  channel: integer("channel"),
});

// Insert schemas
export const insertImplantSchema = createInsertSchema(implants).omit({
  id: true,
  createdAt: true,
});

export const insertScheduleSchema = createInsertSchema(schedules).omit({
  id: true,
  createdAt: true,
});

export const insertAccessPointSettingsSchema = createInsertSchema(accessPointSettings).omit({
  id: true,
  updatedAt: true,
});

export const insertSystemMetricsSchema = createInsertSchema(systemMetrics).omit({
  id: true,
  timestamp: true,
});

export const insertRssiMeasurementSchema = createInsertSchema(rssiMeasurements).omit({
  id: true,
  timestamp: true,
});

// Types
export type Implant = typeof implants.$inferSelect;
export type InsertImplant = z.infer<typeof insertImplantSchema>;

export type Schedule = typeof schedules.$inferSelect;
export type InsertSchedule = z.infer<typeof insertScheduleSchema>;

export type AccessPointSettings = typeof accessPointSettings.$inferSelect;
export type InsertAccessPointSettings = z.infer<typeof insertAccessPointSettingsSchema>;

export type SystemMetrics = typeof systemMetrics.$inferSelect;
export type InsertSystemMetrics = z.infer<typeof insertSystemMetricsSchema>;

export type RssiMeasurement = typeof rssiMeasurements.$inferSelect;
export type InsertRssiMeasurement = z.infer<typeof insertRssiMeasurementSchema>;

// Schedule block type
export interface ScheduleBlock {
  id: string;
  startTime: string; // HH:MM format
  startDate?: string; // YYYY-MM-DD format for calendar placement
  sessionDuration: number; // in minutes
  sessionInterval: number; // in minutes (how often sessions repeat)
  name: string;
}
