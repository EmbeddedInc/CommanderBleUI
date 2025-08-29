import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Edit, Trash2 } from "lucide-react";
import { type Implant } from "@shared/schema";
import { cn } from "@/lib/utils";

interface ScheduleStep {
  id: string;
  time: string;
  rate: number;
  power: number;
  duration: string;
}

export default function PerImplantSchedule() {
  const [selectedImplantId, setSelectedImplantId] = useState<string | null>(null);
  
  const { data: implants } = useQuery<Implant[]>({
    queryKey: ["/api/implants"],
  });

  // Mock schedule steps for selected implant
  const scheduleSteps: ScheduleStep[] = selectedImplantId ? [
    {
      id: "1",
      time: "08:00",
      rate: 250,
      power: -5,
      duration: "2h",
    },
    {
      id: "2",
      time: "10:00",
      rate: 125,
      power: -10,
      duration: "6h",
    },
  ] : [];

  const selectedImplant = implants?.find(i => i.id === selectedImplantId);

  return (
    <div className="flex">
      {/* Implant selector */}
      <div className="w-1/4 pr-4">
        <h3 className="font-medium mb-3" data-testid="title-select-implant">Select Implant</h3>
        <div className="space-y-2">
          {implants?.map((implant) => (
            <Button
              key={implant.id}
              variant={selectedImplantId === implant.id ? "default" : "outline"}
              className={cn(
                "w-full justify-start font-mono text-sm",
                selectedImplantId === implant.id && "bg-primary text-primary-foreground"
              )}
              onClick={() => setSelectedImplantId(implant.id)}
              data-testid={`button-select-implant-${implant.serialNumber}`}
            >
              {implant.serialNumber}
            </Button>
          ))}
        </div>
      </div>
      
      {/* Schedule steps */}
      <div className="flex-1">
        <h3 className="font-medium mb-3" data-testid="title-schedule-steps">
          Schedule Steps{selectedImplant ? ` - ${selectedImplant.serialNumber}` : ''}
        </h3>
        
        {selectedImplantId ? (
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead data-testid="header-time">Time</TableHead>
                    <TableHead data-testid="header-rate">Rate</TableHead>
                    <TableHead data-testid="header-power">Power</TableHead>
                    <TableHead data-testid="header-duration">Duration</TableHead>
                    <TableHead data-testid="header-actions">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {scheduleSteps.map((step) => (
                    <TableRow key={step.id} data-testid={`row-schedule-step-${step.id}`}>
                      <TableCell className="font-mono">{step.time}</TableCell>
                      <TableCell>{step.rate} Hz</TableCell>
                      <TableCell>{step.power} dBm</TableCell>
                      <TableCell>{step.duration}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm" data-testid={`button-edit-step-${step.id}`}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" data-testid={`button-delete-step-${step.id}`}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  
                  {scheduleSteps.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center text-muted-foreground" data-testid="text-no-schedule-steps">
                        No schedule steps configured
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ) : (
          <div className="text-center text-muted-foreground py-8" data-testid="text-select-implant-message">
            Select an implant to view its schedule
          </div>
        )}
      </div>
    </div>
  );
}
