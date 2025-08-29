// Mock data generation utilities for development and demonstration
import { type Implant, type SystemMetrics, type RssiMeasurement } from "@shared/schema";

export function generateMockImplants(): Implant[] {
  const statuses = ["active", "connected", "advertising", "error", "active", "connected", "advertising", "active"];
  const implants: Implant[] = [];
  
  for (let i = 1; i <= 8; i++) {
    implants.push({
      id: `imp-00${i}`,
      serialNumber: `IMP-00${i}`,
      name: `Neural Interface ${i}`,
      status: statuses[i - 1],
      batteryLevel: Math.floor(20 + Math.random() * 80),
      txPower: -5,
      csmaEnabled: true,
      retries: 3,
      rssi: -30 - Math.random() * 40,
      lastSeen: new Date(Date.now() - Math.random() * 60000),
      createdAt: new Date(),
      ecg1Enabled: true,
      ecg1SamplingRate: 250,
      ecg2Enabled: i % 2 === 0,
      ecg2SamplingRate: 250,
      pressure1Enabled: true,
      pressure1SamplingRate: 100,
      pressure2Enabled: i % 3 === 0,
      pressure2SamplingRate: 100,
      temperature1Enabled: true,
      temperature2Enabled: true,
      activityEnabled: true,
    });
  }
  
  return implants;
}

export function generateMockSystemMetrics(count: number = 60): SystemMetrics[] {
  const metrics: SystemMetrics[] = [];
  const now = Date.now();
  
  for (let i = count - 1; i >= 0; i--) {
    const timestamp = new Date(now - i * 1000);
    const baseSuccess = 95 + Math.random() * 5;
    
    metrics.push({
      id: `metrics-${i}`,
      timestamp,
      transmissionSuccess: baseSuccess,
      droppedPackets: Math.floor((100 - baseSuccess) * 10),
      avgLatency: 10 + Math.random() * 10,
      activeConnections: 3,
    });
  }
  
  return metrics;
}

export function generateMockRssiMeasurements(implantId: string, count: number = 100): RssiMeasurement[] {
  const measurements: RssiMeasurement[] = [];
  const now = Date.now();
  const baseRssi = -45 + (Math.random() - 0.5) * 20;
  
  for (let i = count - 1; i >= 0; i--) {
    const timestamp = new Date(now - i * 100);
    const rssi = baseRssi + (Math.random() - 0.5) * 10;
    
    measurements.push({
      id: `rssi-${implantId}-${i}`,
      implantId,
      timestamp,
      rssi,
      channel: Math.floor(Math.random() * 40),
    });
  }
  
  return measurements;
}

export function generateChannelInterferenceData() {
  const data = [];
  for (let i = 0; i < 40; i++) {
    data.push({
      channel: i,
      interference: Math.random() * 100,
    });
  }
  return data;
}
