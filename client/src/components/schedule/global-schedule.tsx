import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Copy, Download } from "lucide-react";
import { type ScheduleBlock } from "@shared/schema";

export default function GlobalSchedule() {
  const [scheduleBlocks] = useState<ScheduleBlock[]>([
    {
      id: "1",
      startTime: "08:00",
      duration: 120, // 2 hours
      samplingRate: 250,
      txPower: -5,
      name: "High Rate",
    },
    {
      id: "2",
      startTime: "10:00",
      duration: 360, // 6 hours
      samplingRate: 125,
      txPower: -10,
      name: "Standard",
    },
    {
      id: "3",
      startTime: "16:00",
      duration: 180, // 3 hours
      samplingRate: 50,
      txPower: -10,
      name: "Low Power",
    },
  ]);

  const getBlockWidth = (duration: number) => {
    // Map duration to percentage of 24 hours
    return (duration / (24 * 60)) * 100;
  };

  const getBlockPosition = (startTime: string) => {
    const [hours, minutes] = startTime.split(":").map(Number);
    const totalMinutes = hours * 60 + minutes;
    return (totalMinutes / (24 * 60)) * 100;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle data-testid="title-timeline-schedule">Timeline Schedule</CardTitle>
          <div className="flex space-x-2">
            <Button size="sm" data-testid="button-add-block">
              <Plus className="mr-1 h-4 w-4" />
              Add Block
            </Button>
            <Button variant="outline" size="sm" data-testid="button-copy-schedule">
              <Copy className="mr-1 h-4 w-4" />
              Copy
            </Button>
            <Button variant="outline" size="sm" data-testid="button-export-schedule">
              <Download className="mr-1 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Timeline */}
        <div className="relative h-32 bg-muted rounded border border-border">
          {/* Time markers */}
          <div className="flex h-4 text-xs text-muted-foreground border-b border-border">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="flex-1 text-center" data-testid={`time-marker-${i * 2}`}>
                {i * 2}:00
              </div>
            ))}
          </div>
          
          {/* Schedule blocks */}
          <div className="relative flex-1 p-2">
            {scheduleBlocks.map((block) => (
              <div
                key={block.id}
                className="timeline-block absolute top-2 h-8 rounded text-xs text-white p-1 cursor-pointer hover:opacity-80"
                style={{
                  left: `${getBlockPosition(block.startTime)}%`,
                  width: `${getBlockWidth(block.duration)}%`,
                }}
                data-testid={`schedule-block-${block.id}`}
              >
                <div className="font-medium">{block.name}</div>
                <div className="opacity-75">{block.samplingRate}Hz</div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Schedule Details */}
        <div className="mt-4">
          <h4 className="font-medium mb-2">Schedule Blocks</h4>
          <div className="space-y-2">
            {scheduleBlocks.map((block) => (
              <div
                key={block.id}
                className="flex items-center justify-between p-2 bg-card rounded border border-border"
                data-testid={`block-details-${block.id}`}
              >
                <div className="flex items-center space-x-4">
                  <span className="font-mono text-sm">{block.startTime}</span>
                  <span className="font-medium">{block.name}</span>
                  <span className="text-sm text-muted-foreground">
                    {block.samplingRate}Hz, {block.txPower}dBm, {Math.floor(block.duration / 60)}h {block.duration % 60}m
                  </span>
                </div>
                <div className="flex space-x-2">
                  <Button variant="ghost" size="sm" data-testid={`button-edit-${block.id}`}>
                    Edit
                  </Button>
                  <Button variant="ghost" size="sm" data-testid={`button-delete-${block.id}`}>
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
