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
    // Initialize with 8 sample implants with new status states and battery levels
    const statuses = ["active", "connected", "advertising", "error", "active", "connected", "advertising", "active"];
    
    for (let i = 1; i <= 8; i++) {
      const implant: Implant = {
        id: `imp-00${i}`,
        serialNumber: `IMP-00${i}`,
        name: `Neural Interface ${i}`,
        status: statuses[i - 1],
        batteryLevel: Math.floor(20 + Math.random() * 80), // 20-100%
        txPower: -5,
        csmaEnabled: true,
        retries: 3,
        rssi: -30 - Math.random() * 40, // -30 to -70 dBm
        lastSeen: new Date(Date.now() - Math.random() * 60000), // within last minute
        createdAt: new Date(),
        // ECG sensors
        ecg1Enabled: true,
        ecg1SamplingRate: 250,
        ecg2Enabled: i % 2 === 0, // Enable ECG2 on even numbered implants
        ecg2SamplingRate: 250,
        // Pressure sensors
        pressure1Enabled: true,
        pressure1SamplingRate: 100,
        pressure2Enabled: i % 3 === 0, // Enable pressure2 on every 3rd implant
        pressure2SamplingRate: 100,
        // Temperature sensors (always 1Hz)
        temperature1Enabled: true,
        temperature2Enabled: true,
        // Activity sensor
        activityEnabled: true,
      };
      this.implants.set(implant.id, implant);
    }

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
      id,
      serialNumber: insertImplant.serialNumber,
      name: insertImplant.name ?? null,
      status: insertImplant.status ?? "offline",
      batteryLevel: insertImplant.batteryLevel ?? null,
      txPower: insertImplant.txPower ?? -5,
      csmaEnabled: insertImplant.csmaEnabled ?? true,
      retries: insertImplant.retries ?? 3,
      rssi: insertImplant.rssi ?? null,
      lastSeen: insertImplant.lastSeen ?? null,
      createdAt: new Date(),
      ecg1Enabled: insertImplant.ecg1Enabled ?? true,
      ecg1SamplingRate: insertImplant.ecg1SamplingRate ?? 250,
      ecg2Enabled: insertImplant.ecg2Enabled ?? true,
      ecg2SamplingRate: insertImplant.ecg2SamplingRate ?? 250,
      pressure1Enabled: insertImplant.pressure1Enabled ?? true,
      pressure1SamplingRate: insertImplant.pressure1SamplingRate ?? 100,
      pressure2Enabled: insertImplant.pressure2Enabled ?? true,
      pressure2SamplingRate: insertImplant.pressure2SamplingRate ?? 100,
      temperature1Enabled: insertImplant.temperature1Enabled ?? true,
      temperature2Enabled: insertImplant.temperature2Enabled ?? true,
      activityEnabled: insertImplant.activityEnabled ?? true,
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
      id,
      name: insertSchedule.name,
      type: insertSchedule.type,
      implantId: insertSchedule.implantId ?? null,
      blocks: insertSchedule.blocks ?? [],
      isActive: insertSchedule.isActive ?? false,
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
    if (!this.accessPointSettings) {
      this.accessPointSettings = {
        id: randomUUID(),
        rssiThreshold: -70,
        receiverGain: 20,
        txPower: -5,
        updatedAt: new Date(),
      };
    }
    
    this.accessPointSettings = {
      id: this.accessPointSettings.id,
      rssiThreshold: settings.rssiThreshold ?? -70,
      receiverGain: settings.receiverGain ?? 20,
      txPower: settings.txPower ?? -5,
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
      implantId: insertMeasurement.implantId,
      rssi: insertMeasurement.rssi,
      channel: insertMeasurement.channel ?? null,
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
