// Mock data generation utilities for development and demonstration
import { type Implant, type SystemMetrics, type RssiMeasurement } from "@shared/schema";

export function generateMockImplants(): Implant[] {
  return [
    {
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
    },
    {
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
    },
    {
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
    },
  ];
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
