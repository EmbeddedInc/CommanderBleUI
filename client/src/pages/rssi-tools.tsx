import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RssiTest from "@/components/rssi/rssi-test";
import ChannelScan from "@/components/rssi/channel-scan";
import RssiSummary from "@/components/rssi/rssi-summary";

export default function RssiTools() {
  const [activeTab, setActiveTab] = useState("test");

  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-4" data-testid="title-rssi-tools">RSSI Tools</h2>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-lg">
          <TabsTrigger value="test" data-testid="tab-rssi-test">RSSI Test</TabsTrigger>
          <TabsTrigger value="scan" data-testid="tab-channel-scan">Channel Scan</TabsTrigger>
          <TabsTrigger value="summary" data-testid="tab-rssi-summary">Summary</TabsTrigger>
        </TabsList>
        
        <TabsContent value="test" className="mt-6">
          <RssiTest />
        </TabsContent>
        
        <TabsContent value="scan" className="mt-6">
          <ChannelScan />
        </TabsContent>
        
        <TabsContent value="summary" className="mt-6">
          <RssiSummary />
        </TabsContent>
      </Tabs>
    </div>
  );
}
