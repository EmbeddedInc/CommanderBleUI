import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import GlobalSchedule from "@/components/schedule/global-schedule";
import PerImplantSchedule from "@/components/schedule/per-implant-schedule";
import CompactSchedule from "@/components/schedule/compact-schedule";

export default function Schedule() {
  const [activeTab, setActiveTab] = useState("global");

  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-4" data-testid="title-schedule">Schedule Management</h2>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="global" data-testid="tab-global-schedule">Global Schedule</TabsTrigger>
          <TabsTrigger value="per-implant" data-testid="tab-per-implant-schedule">Per-Implant Schedule</TabsTrigger>
        </TabsList>
        
        <TabsContent value="global" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GlobalSchedule />
            <CompactSchedule />
          </div>
        </TabsContent>
        
        <TabsContent value="per-implant" className="mt-6">
          <PerImplantSchedule />
        </TabsContent>
      </Tabs>
    </div>
  );
}
