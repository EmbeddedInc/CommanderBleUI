import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RotateCw } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface ChannelData {
  channel: string;
  interference: number;
}

export default function ChannelScan() {
  const [isScanning, setIsScanning] = useState(false);
  const [channelData, setChannelData] = useState<ChannelData[]>([]);

  const startScan = () => {
    setIsScanning(true);
    
    // Generate mock channel data for BLE channels
    const data: ChannelData[] = [];
    for (let i = 0; i < 40; i++) {
      data.push({
        channel: `${i}`,
        interference: Math.random() * 100,
      });
    }
    
    setChannelData(data);
    
    setTimeout(() => {
      setIsScanning(false);
    }, 2000);
  };

  const getBarColor = (interference: number) => {
    if (interference > 80) return "hsl(0, 62%, 55%)"; // Red
    if (interference > 50) return "hsl(42, 92%, 56%)"; // Yellow
    return "hsl(147, 78%, 42%)"; // Green
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle data-testid="title-channel-interference">BLE Channel Interference Scan</CardTitle>
          <Button 
            onClick={startScan}
            disabled={isScanning}
            data-testid="button-scan-channels"
          >
            <RotateCw className={`mr-1 h-4 w-4 ${isScanning ? 'animate-spin' : ''}`} />
            {isScanning ? "Scanning..." : "Scan Channels"}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          {channelData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={channelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 10%, 20%)" />
                <XAxis 
                  dataKey="channel" 
                  stroke="hsl(215, 20%, 65%)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(215, 20%, 65%)"
                  fontSize={12}
                  domain={[0, 100]}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: "hsl(220, 10%, 12%)",
                    border: "1px solid hsl(220, 10%, 20%)",
                    borderRadius: "0.5rem",
                  }}
                  formatter={(value) => [`${value}%`, 'Interference']}
                />
                <Bar 
                  dataKey="interference" 
                  fill={(entry) => getBarColor(entry.interference)}
                  shape={(props: any) => (
                    <rect 
                      {...props} 
                      fill={getBarColor(props.interference)}
                    />
                  )}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground" data-testid="text-no-scan-data">
              Click "Scan Channels" to analyze interference levels
            </div>
          )}
        </div>
        
        {channelData.length > 0 && (
          <div className="mt-4 flex justify-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: "hsl(147, 78%, 42%)" }}></div>
              <span>Low (0-50%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: "hsl(42, 92%, 56%)" }}></div>
              <span>Medium (50-80%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: "hsl(0, 62%, 55%)" }}></div>
              <span>High (80-100%)</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
