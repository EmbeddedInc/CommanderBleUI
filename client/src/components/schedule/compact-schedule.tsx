import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Play, Square } from "lucide-react";

export default function CompactSchedule() {
  const [schedulingEnabled, setSchedulingEnabled] = useState(true);
  const [sessionInterval, setSessionInterval] = useState({ h: 0, m: 2, s: 0 });
  const [sessionLength, setSessionLength] = useState({ h: 0, m: 30, s: 0 });
  const [numberOfSessions, setNumberOfSessions] = useState(1);
  const [isActive, setIsActive] = useState(false);

  const handleIntervalChange = (field: 'h' | 'm' | 's', value: string) => {
    const numValue = parseInt(value) || 0;
    setSessionInterval(prev => ({ ...prev, [field]: numValue }));
  };

  const handleLengthChange = (field: 'h' | 'm' | 's', value: string) => {
    const numValue = parseInt(value) || 0;
    setSessionLength(prev => ({ ...prev, [field]: numValue }));
  };

  const toggleScheduling = () => {
    setIsActive(!isActive);
  };

  return (
    <div className="p-4 space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Scheduling</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Scheduling Enabled */}
          <div className="flex items-center space-x-2">
            <Checkbox
              checked={schedulingEnabled}
              onCheckedChange={(checked) => setSchedulingEnabled(checked === true)}
              data-testid="checkbox-scheduling-enabled"
            />
            <Label className="text-sm">Scheduling Enabled</Label>
          </div>

          {/* Session Interval */}
          <div className="space-y-2">
            <Label className="text-sm">Session Interval</Label>
            <div className="flex items-center space-x-2 text-xs">
              <div className="flex items-center space-x-1">
                <Label className="w-4">H:</Label>
                <Input
                  type="number"
                  min="0"
                  max="23"
                  value={sessionInterval.h}
                  onChange={(e) => handleIntervalChange('h', e.target.value)}
                  className="w-12 h-6 text-xs text-center"
                  data-testid="input-interval-hours"
                />
              </div>
              <div className="flex items-center space-x-1">
                <Label className="w-4">M:</Label>
                <Input
                  type="number"
                  min="0"
                  max="59"
                  value={sessionInterval.m}
                  onChange={(e) => handleIntervalChange('m', e.target.value)}
                  className="w-12 h-6 text-xs text-center"
                  data-testid="input-interval-minutes"
                />
              </div>
              <div className="flex items-center space-x-1">
                <Label className="w-4">S:</Label>
                <Input
                  type="number"
                  min="0"
                  max="59"
                  value={sessionInterval.s}
                  onChange={(e) => handleIntervalChange('s', e.target.value)}
                  className="w-12 h-6 text-xs text-center"
                  data-testid="input-interval-seconds"
                />
              </div>
            </div>
          </div>

          {/* Session Length */}
          <div className="space-y-2">
            <Label className="text-sm">Session Length</Label>
            <div className="flex items-center space-x-2 text-xs">
              <div className="flex items-center space-x-1">
                <Label className="w-4">H:</Label>
                <Input
                  type="number"
                  min="0"
                  max="23"
                  value={sessionLength.h}
                  onChange={(e) => handleLengthChange('h', e.target.value)}
                  className="w-12 h-6 text-xs text-center"
                  data-testid="input-length-hours"
                />
              </div>
              <div className="flex items-center space-x-1">
                <Label className="w-4">M:</Label>
                <Input
                  type="number"
                  min="0"
                  max="59"
                  value={sessionLength.m}
                  onChange={(e) => handleLengthChange('m', e.target.value)}
                  className="w-12 h-6 text-xs text-center"
                  data-testid="input-length-minutes"
                />
              </div>
              <div className="flex items-center space-x-1">
                <Label className="w-4">S:</Label>
                <Input
                  type="number"
                  min="0"
                  max="59"
                  value={sessionLength.s}
                  onChange={(e) => handleLengthChange('s', e.target.value)}
                  className="w-12 h-6 text-xs text-center"
                  data-testid="input-length-seconds"
                />
              </div>
            </div>
          </div>

          {/* Number of Sessions */}
          <div className="space-y-2">
            <Label className="text-sm">Number of Sessions</Label>
            <Input
              type="number"
              min="1"
              max="999"
              value={numberOfSessions}
              onChange={(e) => setNumberOfSessions(parseInt(e.target.value) || 1)}
              className="w-16 h-6 text-xs text-center"
              data-testid="input-number-sessions"
            />
          </div>

          {/* Control Buttons */}
          <div className="flex space-x-2 pt-2">
            <Button
              size="sm"
              onClick={toggleScheduling}
              variant={isActive ? "destructive" : "default"}
              disabled={!schedulingEnabled}
              data-testid={isActive ? "button-stop-schedule" : "button-start-schedule"}
            >
              {isActive ? (
                <>
                  <Square className="mr-1 h-3 w-3" />
                  Stop
                </>
              ) : (
                <>
                  <Play className="mr-1 h-3 w-3" />
                  Start
                </>
              )}
            </Button>
          </div>

          {/* Status */}
          {isActive && (
            <div className="text-xs text-muted-foreground border-t pt-2">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span>Schedule active - Next session in {sessionInterval.h}h {sessionInterval.m}m {sessionInterval.s}s</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}