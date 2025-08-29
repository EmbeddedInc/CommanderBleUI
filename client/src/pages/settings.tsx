import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import AccessPointSettings from "@/components/settings/access-point-settings";
import ImplantSettings from "@/components/settings/implant-settings";

export default function Settings() {
  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-4" data-testid="title-settings">System Settings</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AccessPointSettings />
        <ImplantSettings />
      </div>

      <div className="mt-6">
        <Button data-testid="button-save-settings">
          <Save className="mr-2 h-4 w-4" />
          Save All Settings
        </Button>
      </div>
    </div>
  );
}
