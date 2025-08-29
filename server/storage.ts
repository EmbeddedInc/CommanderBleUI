import { type Implant, type InsertImplant, type Schedule, type InsertSchedule, type AccessPointSettings, type InsertAccessPointSettings, type SystemMetrics, type InsertSystemMetrics, type RssiMeasurement, type InsertRssiMeasurement } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Implants
  getImplants(): Promise<Implant[]>;
  getImplant(id: string): Promise<Implant | undefined>;
  createImplant(implant: InsertImplant): Promise<Implant>;
  updateImplant(id: string, implant: Partial<InsertImplant>): Promise<Implant | undefined>;
  deleteImplant(id: string): Promise<boolean>;

  // Schedules
  getSchedules(): Promise<Schedule[]>;
  getSchedule(id: string): Promise<Schedule | undefined>;
  getSchedulesByImplant(implantId: string): Promise<Schedule[]>;
  createSchedule(schedule: InsertSchedule): Promise<Schedule>;
  updateSchedule(id: string, schedule: Partial<InsertSchedule>): Promise<Schedule | undefined>;
  deleteSchedule(id: string): Promise<boolean>;

  // Access Point Settings
  getAccessPointSettings(): Promise<AccessPointSettings | undefined>;
  updateAccessPointSettings(settings: InsertAccessPointSettings): Promise<AccessPointSettings>;

  // System Metrics
  getSystemMetrics(limit?: number): Promise<SystemMetrics[]>;
  createSystemMetrics(metrics: InsertSystemMetrics): Promise<SystemMetrics>;

  // RSSI Measurements
  getRssiMeasurements(implantId: string, limit?: number): Promise<RssiMeasurement[]>;
  createRssiMeasurement(measurement: InsertRssiMeasurement): Promise<RssiMeasurement>;
}

export class MemStorage implements IStorage {
  private implants: Map<string, Implant> = new Map();
  private schedules: Map<string, Schedule> = new Map();
  private accessPointSettings: AccessPointSettings | undefined;
  private systemMetrics: SystemMetrics[] = [];
  private rssiMeasurements: RssiMeasurement[] = [];

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData() {
    // Initialize with some sample implants
    const implant1: Implant = {
      id: "imp-001",
      serialNumber: "IMP-001",
      name: "Neural Interface 1",
      status: "online",
      samplingRate: 250,
      txPower: -5,
      csmaEnabled: true,
      retries: 3,
      rssi: -45,
      lastSeen: new Date(),
      createdAt: new Date(),
    };

    const implant2: Implant = {
      id: "imp-002",
      serialNumber: "IMP-002",
      name: "Neural Interface 2",
      status: "connecting",
      samplingRate: 500,
      txPower: -10,
      csmaEnabled: true,
      retries: 3,
      rssi: -52,
      lastSeen: new Date(Date.now() - 15000),
      createdAt: new Date(),
    };

    const implant3: Implant = {
      id: "imp-003",
      serialNumber: "IMP-003",
      name: "Neural Interface 3",
      status: "online",
      samplingRate: 1000,
      txPower: -5,
      csmaEnabled: true,
      retries: 3,
      rssi: -38,
      lastSeen: new Date(Date.now() - 1000),
      createdAt: new Date(),
    };

    this.implants.set(implant1.id, implant1);
    this.implants.set(implant2.id, implant2);
    this.implants.set(implant3.id, implant3);

    // Initialize access point settings
    this.accessPointSettings = {
      id: "ap-001",
      rssiThreshold: -70,
      receiverGain: 20,
      txPower: -5,
      updatedAt: new Date(),
    };
  }

  // Implants
  async getImplants(): Promise<Implant[]> {
    return Array.from(this.implants.values());
  }

  async getImplant(id: string): Promise<Implant | undefined> {
    return this.implants.get(id);
  }

  async createImplant(insertImplant: InsertImplant): Promise<Implant> {
    const id = randomUUID();
    const implant: Implant = {
      ...insertImplant,
      id,
      createdAt: new Date(),
    };
    this.implants.set(id, implant);
    return implant;
  }

  async updateImplant(id: string, update: Partial<InsertImplant>): Promise<Implant | undefined> {
    const existing = this.implants.get(id);
    if (!existing) return undefined;
    
    const updated: Implant = { ...existing, ...update };
    this.implants.set(id, updated);
    return updated;
  }

  async deleteImplant(id: string): Promise<boolean> {
    return this.implants.delete(id);
  }

  // Schedules
  async getSchedules(): Promise<Schedule[]> {
    return Array.from(this.schedules.values());
  }

  async getSchedule(id: string): Promise<Schedule | undefined> {
    return this.schedules.get(id);
  }

  async getSchedulesByImplant(implantId: string): Promise<Schedule[]> {
    return Array.from(this.schedules.values()).filter(s => s.implantId === implantId);
  }

  async createSchedule(insertSchedule: InsertSchedule): Promise<Schedule> {
    const id = randomUUID();
    const schedule: Schedule = {
      ...insertSchedule,
      id,
      createdAt: new Date(),
    };
    this.schedules.set(id, schedule);
    return schedule;
  }

  async updateSchedule(id: string, update: Partial<InsertSchedule>): Promise<Schedule | undefined> {
    const existing = this.schedules.get(id);
    if (!existing) return undefined;
    
    const updated: Schedule = { ...existing, ...update };
    this.schedules.set(id, updated);
    return updated;
  }

  async deleteSchedule(id: string): Promise<boolean> {
    return this.schedules.delete(id);
  }

  // Access Point Settings
  async getAccessPointSettings(): Promise<AccessPointSettings | undefined> {
    return this.accessPointSettings;
  }

  async updateAccessPointSettings(settings: InsertAccessPointSettings): Promise<AccessPointSettings> {
    this.accessPointSettings = {
      id: this.accessPointSettings?.id || randomUUID(),
      ...settings,
      updatedAt: new Date(),
    };
    return this.accessPointSettings;
  }

  // System Metrics
  async getSystemMetrics(limit = 60): Promise<SystemMetrics[]> {
    return this.systemMetrics.slice(-limit);
  }

  async createSystemMetrics(insertMetrics: InsertSystemMetrics): Promise<SystemMetrics> {
    const metrics: SystemMetrics = {
      id: randomUUID(),
      ...insertMetrics,
      timestamp: new Date(),
    };
    this.systemMetrics.push(metrics);
    
    // Keep only last 1000 entries
    if (this.systemMetrics.length > 1000) {
      this.systemMetrics = this.systemMetrics.slice(-1000);
    }
    
    return metrics;
  }

  // RSSI Measurements
  async getRssiMeasurements(implantId: string, limit = 100): Promise<RssiMeasurement[]> {
    return this.rssiMeasurements
      .filter(m => m.implantId === implantId)
      .slice(-limit);
  }

  async createRssiMeasurement(insertMeasurement: InsertRssiMeasurement): Promise<RssiMeasurement> {
    const measurement: RssiMeasurement = {
      id: randomUUID(),
      ...insertMeasurement,
      timestamp: new Date(),
    };
    this.rssiMeasurements.push(measurement);
    
    // Keep only last 10000 entries
    if (this.rssiMeasurements.length > 10000) {
      this.rssiMeasurements = this.rssiMeasurements.slice(-10000);
    }
    
    return measurement;
  }
}

export const storage = new MemStorage();
