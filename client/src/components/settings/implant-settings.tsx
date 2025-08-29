import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ImplantSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle data-testid="title-implant-settings">Global Implant Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between rounded-lg border p-3">
          <div className="space-y-0.5">
            <Label>Default CSMA</Label>
            <div className="text-sm text-muted-foreground">
              Enable collision avoidance by default
            </div>
          </div>
          <Switch defaultChecked data-testid="switch-default-csma" />
        </div>
        
        <div>
          <Label>Default Retransmissions</Label>
          <Input 
            type="number" 
            defaultValue={3} 
            min={0} 
            max={10} 
            className="mt-2"
            data-testid="input-default-retransmissions"
          />
        </div>
        
        <div>
          <Label>Connection Timeout</Label>
          <Select defaultValue="60">
            <SelectTrigger className="mt-2" data-testid="select-connection-timeout">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="30">30 seconds</SelectItem>
              <SelectItem value="60">60 seconds</SelectItem>
              <SelectItem value="120">2 minutes</SelectItem>
              <SelectItem value="300">5 minutes</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label>Default Battery Alert Level</Label>
          <Input 
            type="number" 
            defaultValue={20} 
            min={5} 
            max={50} 
            className="mt-2"
            data-testid="input-battery-alert"
          />
          <div className="text-sm text-muted-foreground mt-1">
            Alert when battery drops below this percentage
          </div>
        </div>
      </CardContent>
    </Card>
  );
}