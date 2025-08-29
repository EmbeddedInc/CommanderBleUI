import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface MetricDataPoint {
  time: string;
  success: number;
  failure: number;
}

export default function LiveChart() {
  const [data, setData] = useState<MetricDataPoint[]>([]);

  useEffect(() => {
    // Initialize with some data
    const initialData: MetricDataPoint[] = [];
    const now = Date.now();
    
    for (let i = 59; i >= 0; i--) {
      const timestamp = new Date(now - i * 1000);
      const success = 95 + Math.random() * 5;
      initialData.push({
        time: timestamp.toLocaleTimeString(),
        success,
        failure: 100 - success,
      });
    }
    
    setData(initialData);

    // Update every second
    const interval = setInterval(() => {
      setData(prev => {
        const newSuccess = 95 + Math.random() * 5;
        const newPoint: MetricDataPoint = {
          time: new Date().toLocaleTimeString(),
          success: newSuccess,
          failure: 100 - newSuccess,
        };
        
        return [...prev.slice(1), newPoint]; // Keep only last 60 points
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle data-testid="title-live-metrics">Live Transmission Metrics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 10%, 20%)" />
              <XAxis 
                dataKey="time" 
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
                formatter={(value, name) => [`${typeof value === 'number' ? value.toFixed(1) : value}%`, name === 'success' ? 'Success Rate' : 'Failure Rate']}
              />
              <Line 
                type="monotone" 
                dataKey="success" 
                stroke="hsl(147, 78%, 42%)" 
                strokeWidth={2}
                dot={false}
                name="success"
              />
              <Line 
                type="monotone" 
                dataKey="failure" 
                stroke="hsl(0, 62%, 55%)" 
                strokeWidth={2}
                dot={false}
                name="failure"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
