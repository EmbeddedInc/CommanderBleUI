import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, AlertTriangle, Clock, Link } from "lucide-react";

export default function MetricCards() {
  const metrics = [
    {
      title: "Transmission Success",
      value: "97.8%",
      icon: CheckCircle,
      color: "text-green-400",
      bgColor: "text-green-400",
    },
    {
      title: "Dropped Packets",
      value: "142",
      icon: AlertTriangle,
      color: "text-yellow-400",
      bgColor: "text-yellow-400",
    },
    {
      title: "Avg Latency",
      value: "12ms",
      icon: Clock,
      color: "text-blue-400",
      bgColor: "text-blue-400",
    },
    {
      title: "Active Connections",
      value: "3",
      icon: Link,
      color: "text-primary",
      bgColor: "text-primary",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => {
        const IconComponent = metric.icon;
        return (
          <Card key={index} className="metric-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-muted-foreground mb-1" data-testid={`metric-title-${index}`}>
                    {metric.title}
                  </div>
                  <div className={`text-2xl font-bold ${metric.color}`} data-testid={`metric-value-${index}`}>
                    {metric.value}
                  </div>
                </div>
                <IconComponent className={`${metric.bgColor} text-xl h-6 w-6`} />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
