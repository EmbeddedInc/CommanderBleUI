import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Copy, Download } from "lucide-react";
import { type ScheduleBlock } from "@shared/schema";
import ScheduleEditor from "./schedule-editor";

export default function GlobalSchedule() {
  const [scheduleBlocks, setScheduleBlocks] = useState<ScheduleBlock[]>([
    {
      id: "1",
      startTime: "08:00",
      startDate: "2024-08-30",
      sessionDuration: 30, // 30 minutes per session
      sessionInterval: 120, // repeat every 2 hours
      name: "Morning Session",
    },
    {
      id: "2",
      startTime: "14:00",
      startDate: "2024-08-30",
      sessionDuration: 45, // 45 minutes per session
      sessionInterval: 180, // repeat every 3 hours
      name: "Afternoon Session",
    },
    {
      id: "3",
      startTime: "20:00",
      startDate: "2024-08-30",
      sessionDuration: 60, // 60 minutes per session
      sessionInterval: 480, // repeat every 8 hours
      name: "Evening Session",
    },
  ]);

  const getBlockWidth = (sessionDuration: number) => {
    // Map session duration to percentage of 24 hours
    return (sessionDuration / (24 * 60)) * 100;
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
            <ScheduleEditor onAdd={(block) => setScheduleBlocks([...scheduleBlocks, block])} />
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
                  width: `${getBlockWidth(block.sessionDuration)}%`,
                }}
                data-testid={`schedule-block-${block.id}`}
              >
                <div className="font-medium">{block.name}</div>
                <div className="opacity-75">{block.sessionDuration}min</div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Schedule Details */}
        <div className="mt-4">
          <h4 className="font-medium mb-2">Schedule Sessions</h4>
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
                    Session: {block.sessionDuration}min, Interval: {Math.floor(block.sessionInterval / 60)}h {block.sessionInterval % 60}m
                  </span>
                  {block.startDate && (
                    <span className="text-sm text-muted-foreground ml-2">
                      Start: {block.startDate}
                    </span>
                  )}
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
