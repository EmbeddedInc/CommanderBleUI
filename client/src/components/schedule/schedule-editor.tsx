import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Plus } from "lucide-react";
import { format } from "date-fns";
import { type ScheduleBlock } from "@shared/schema";

interface ScheduleEditorProps {
  onAdd: (block: ScheduleBlock) => void;
}

export default function ScheduleEditor({ onAdd }: ScheduleEditorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [startDate, setStartDate] = useState<Date>();
  const [formData, setFormData] = useState({
    name: "",
    startTime: "",
    sessionDuration: 30,
    sessionInterval: 120,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newBlock: ScheduleBlock = {
      id: `block-${Date.now()}`,
      name: formData.name,
      startTime: formData.startTime,
      startDate: startDate ? format(startDate, "yyyy-MM-dd") : undefined,
      sessionDuration: formData.sessionDuration,
      sessionInterval: formData.sessionInterval,
    };
    
    onAdd(newBlock);
    setIsOpen(false);
    setFormData({
      name: "",
      startTime: "",
      sessionDuration: 30,
      sessionInterval: 120,
    });
    setStartDate(undefined);
  };

  if (!isOpen) {
    return (
      <Button onClick={() => setIsOpen(true)} data-testid="button-new-schedule">
        <Plus className="mr-2 h-4 w-4" />
        New Schedule
      </Button>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle data-testid="title-new-schedule">Create New Schedule</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Schedule Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Morning Sessions"
              required
              data-testid="input-schedule-name"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="startTime">Start Time</Label>
              <Input
                id="startTime"
                type="time"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                required
                data-testid="input-start-time"
              />
            </div>
            
            <div>
              <Label>Start Date (Optional)</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                    data-testid="button-select-date"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {startDate ? format(startDate, "PPP") : "Select date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={startDate}
                    onSelect={setStartDate}
                    initialFocus
                    data-testid="calendar-start-date"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="sessionDuration">Session Duration (minutes)</Label>
              <Input
                id="sessionDuration"
                type="number"
                min="1"
                max="1440"
                value={formData.sessionDuration}
                onChange={(e) => setFormData({ ...formData, sessionDuration: parseInt(e.target.value) })}
                required
                data-testid="input-session-duration"
              />
              <div className="text-sm text-muted-foreground mt-1">
                How long each recording session lasts
              </div>
            </div>
            
            <div>
              <Label htmlFor="sessionInterval">Session Interval (minutes)</Label>
              <Input
                id="sessionInterval"
                type="number"
                min="1"
                max="10080"
                value={formData.sessionInterval}
                onChange={(e) => setFormData({ ...formData, sessionInterval: parseInt(e.target.value) })}
                required
                data-testid="input-session-interval"
              />
              <div className="text-sm text-muted-foreground mt-1">
                How often sessions repeat (e.g., every 2 hours = 120 min)
              </div>
            </div>
          </div>

          <div className="flex space-x-2">
            <Button type="submit" data-testid="button-save-schedule">
              Create Schedule
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setIsOpen(false)}
              data-testid="button-cancel-schedule"
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}