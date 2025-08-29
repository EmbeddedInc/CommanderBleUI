import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { type Implant } from "@shared/schema";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface ImplantListProps {
  implants: Implant[];
  isLoading: boolean;
  selectedImplant: Implant | null;
  onImplantSelect: (implant: Implant) => void;
}

export default function ImplantList({ implants, isLoading, selectedImplant, onImplantSelect }: ImplantListProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredImplants = implants.filter(implant =>
    implant.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    implant.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "active":
        return "default";
      case "connected":
        return "secondary";
      case "advertising":
        return "outline";
      case "error":
        return "destructive";
      case "offline":
        return "destructive";
      default:
        return "outline";
    }
  };

  const getStatusDotClass = (status: string) => {
    switch (status) {
      case "active":
        return "status-online";
      case "connected":
        return "status-online";
      case "advertising":
        return "status-connecting";
      case "error":
        return "status-offline";
      case "offline":
        return "status-offline";
      default:
        return "bg-gray-500";
    }
  };

  const formatLastSeen = (lastSeen: Date | null) => {
    if (!lastSeen) return "Never";
    const now = new Date();
    const diff = Math.floor((now.getTime() - new Date(lastSeen).getTime()) / 1000);
    
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  if (isLoading) {
    return (
      <div className="p-4">
        <div className="mb-4">
          <h2 className="text-lg font-semibold mb-3">Implant Devices</h2>
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="space-y-2">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="mb-4">
        <h2 className="text-lg font-semibold mb-3" data-testid="title-implant-devices">Implant Devices</h2>
        <div className="relative">
          <Input
            type="text"
            placeholder="Search implants..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
            data-testid="input-search-implants"
          />
          <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        </div>
      </div>
      
      <div className="space-y-2">
        {filteredImplants.map((implant) => (
          <Card
            key={implant.id}
            className={cn(
              "p-3 cursor-pointer transition-colors hover:bg-accent hover:text-accent-foreground",
              selectedImplant?.id === implant.id && "bg-primary text-primary-foreground"
            )}
            onClick={() => onImplantSelect(implant)}
            data-testid={`card-implant-${implant.serialNumber}`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <div className={cn("w-2 h-2 rounded-full", getStatusDotClass(implant.status))}></div>
                <span className="font-mono text-sm" data-testid={`text-serial-${implant.serialNumber}`}>
                  {implant.serialNumber}
                </span>
              </div>
              <Badge variant={getStatusBadgeVariant(implant.status)} data-testid={`badge-status-${implant.serialNumber}`}>
                {implant.status}
              </Badge>
            </div>
            <div className="text-xs text-muted-foreground space-y-1">
              <div data-testid={`text-battery-${implant.serialNumber}`}>
                Battery: {implant.batteryLevel ? `${implant.batteryLevel}%` : "N/A"}
              </div>
              <div data-testid={`text-rssi-${implant.serialNumber}`}>
                RSSI: {implant.rssi ? `${Math.round(implant.rssi)} dBm` : "N/A"}
              </div>
              <div data-testid={`text-last-seen-${implant.serialNumber}`}>
                Last: {formatLastSeen(implant.lastSeen)}
              </div>
            </div>
          </Card>
        ))}
        
        {filteredImplants.length === 0 && (
          <div className="text-center text-muted-foreground py-8" data-testid="text-no-implants">
            No implants found
          </div>
        )}
      </div>
    </div>
  );
}
