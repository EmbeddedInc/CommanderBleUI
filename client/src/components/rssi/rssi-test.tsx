import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Play } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { type Implant } from "@shared/schema";

interface RssiDataPoint {
  time: string;
  rssi: number;
}

export default function RssiTest() {
  const [selectedImplantId, setSelectedImplantId] = useState<string>("");
  const [isRunning, setIsRunning] = useState(false);
  const [rssiData, setRssiData] = useState<RssiDataPoint[]>([]);

  const { data: implants } = useQuery<Implant[]>({
    queryKey: ["/api/implants"],
  });

  const selectedImplant = implants?.find(i => i.id === selectedImplantId);

  const startTest = () => {
    if (!selectedImplant) return;
    
    setIsRunning(true);
    setRssiData([]);
    
    // Simulate real-time RSSI data
    const interval = setInterval(() => {
      const now = new Date();
      const time = now.toLocaleTimeString();
      const baseRssi = selectedImplant.rssi || -45;
      const rssi = baseRssi + (Math.random() - 0.5) * 10;
      
      setRssiData(prev => [...prev, { time, rssi }].slice(-30)); // Keep last 30 points
    }, 100);

    // Stop after 3 seconds
    setTimeout(() => {
      clearInterval(interval);
      setIsRunning(false);
    }, 3000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Controls */}
      <Card>
        <CardHeader>
          <CardTitle data-testid="title-test-configuration">Test Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Select Implant</label>
            <Select value={selectedImplantId} onValueChange={setSelectedImplantId}>
              <SelectTrigger data-testid="select-implant-rssi">
                <SelectValue placeholder="Choose implant" />
              </SelectTrigger>
              <SelectContent>
                {implants?.map((implant) => (
                  <SelectItem key={implant.id} value={implant.id}>
                    {implant.serialNumber}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Test Duration</label>
            <Select defaultValue="3">
              <SelectTrigger data-testid="select-test-duration">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3">3 seconds</SelectItem>
                <SelectItem value="5">5 seconds</SelectItem>
                <SelectItem value="10">10 seconds</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Button 
            className="w-full" 
            onClick={startTest}
            disabled={!selectedImplant || isRunning}
            data-testid="button-start-test"
          >
            <Play className="mr-2 h-4 w-4" />
            {isRunning ? "Testing..." : "Start Test"}
          </Button>
          
          {/* Summary */}
          {selectedImplant && (
            <div className="pt-4 border-t border-border">
              <h4 className="font-medium mb-2">Current Settings</h4>
              <div className="text-sm space-y-1">
                <div data-testid="text-gain">Gain: <span className="font-mono">+20 dB</span></div>
                <div data-testid="text-power">Power: <span className="font-mono">{selectedImplant.txPower} dBm</span></div>
                <div data-testid="text-threshold">Threshold: <span className="font-mono">-70 dBm</span></div>
                <div data-testid="text-avg-rssi">
                  Avg RSSI: <span className="font-mono text-green-400">
                    {selectedImplant.rssi ? `${selectedImplant.rssi} dBm` : "N/A"}
                  </span>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Chart */}
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle data-testid="title-rssi-plot">Real-time RSSI Plot</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={rssiData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 10%, 20%)" />
                  <XAxis 
                    dataKey="time" 
                    stroke="hsl(215, 20%, 65%)"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="hsl(215, 20%, 65%)"
                    fontSize={12}
                    domain={[-80, -20]}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: "hsl(220, 10%, 12%)",
                      border: "1px solid hsl(220, 10%, 20%)",
                      borderRadius: "0.5rem",
                    }}
                  />
                  <ReferenceLine 
                    y={-70} 
                    stroke="hsl(0, 62%, 55%)" 
                    strokeDasharray="5 5"
                    label="Threshold"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="rssi" 
                    stroke="hsl(210, 80%, 50%)" 
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
