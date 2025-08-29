import { Card, CardContent } from "@/components/ui/card";

export default function RssiSummary() {
  const metrics = [
    {
      title: "Average RSSI",
      value: "-45 dBm",
      status: "excellent",
      color: "text-green-400",
    },
    {
      title: "Signal Quality",
      value: "Excellent",
      status: "excellent",
      color: "text-green-400",
    },
    {
      title: "Channel Utilization",
      value: "65%",
      status: "warning",
      color: "text-yellow-400",
    },
    {
      title: "Interference Level",
      value: "Low",
      status: "excellent",
      color: "text-green-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => (
        <Card key={index} className="metric-card">
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground mb-1" data-testid={`metric-title-${index}`}>
              {metric.title}
            </div>
            <div className={`text-2xl font-bold ${metric.color}`} data-testid={`metric-value-${index}`}>
              {metric.value}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
