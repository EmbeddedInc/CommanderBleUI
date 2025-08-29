import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { type Implant } from "@shared/schema";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface ImplantListProps {
  implants: Implant[];
  isLoading: boolean;
  selectedImplants: Implant[];
  viewingImplant: Implant | null;
  onImplantToggle: (implant: Implant) => void;
  onCheckboxToggle: (implant: Implant) => void;
}

export default function ImplantList({ implants, isLoading, selectedImplants, viewingImplant, onImplantToggle, onCheckboxToggle }: ImplantListProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredImplants = implants
    .filter(implant =>
      implant.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      implant.name?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      // Sort: connected/active first, then advertising at bottom
      const statusOrder = { active: 0, connected: 1, error: 2, offline: 3, advertising: 4 };
      return (statusOrder[a.status as keyof typeof statusOrder] || 5) - (statusOrder[b.status as keyof typeof statusOrder] || 5);
    });

  const getStatusDotClass = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500";
      case "connected":
        return "bg-blue-500";
      case "advertising":
        return "bg-yellow-500";
      case "error":
        return "bg-red-500";
      case "offline":
        return "bg-gray-500";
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
          <h2 className="text-sm font-semibold mb-3">Implant Units</h2>
          <Skeleton className="h-8 w-full mb-3" />
        </div>
        <div className="border border-border rounded">
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="mb-4">
        <h2 className="text-sm font-semibold mb-3" data-testid="title-implant-devices">Implant Units</h2>
        <div className="relative mb-3">
          <Input
            type="text"
            placeholder="Search units..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8 h-8 text-xs"
            data-testid="input-search-implants"
          />
          <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-muted-foreground" />
        </div>
      </div>
      
      {/* Data Table */}
      <div className="border border-border rounded overflow-hidden">
        <table className="w-full text-xs">
          <thead className="bg-muted/50">
            <tr className="border-b border-border">
              <th className="w-12 p-2 text-left font-medium">Selected</th>
              <th className="p-2 text-left font-medium">Unit ID</th>
              <th className="p-2 text-left font-medium">Status</th>
              <th className="w-16 p-2 text-left font-medium">Battery</th>
              <th className="w-20 p-2 text-left font-medium">RSSI</th>
              <th className="w-20 p-2 text-left font-medium">Last Seen</th>
            </tr>
          </thead>
          <tbody>
            {filteredImplants.map((implant) => {
              const isSelected = selectedImplants.some(selected => selected.id === implant.id);
              const isViewing = viewingImplant?.id === implant.id;
              
              return (
                <tr
                  key={implant.id}
                  className={cn(
                    "border-b border-border cursor-pointer hover:bg-accent/50 transition-colors",
                    isSelected && "bg-primary/10",
                    isViewing && "bg-primary/20 border-primary"
                  )}
                  onClick={() => onImplantToggle(implant)}
                  data-testid={`row-implant-${implant.serialNumber}`}
                >
                  <td className="p-2" onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => onCheckboxToggle(implant)}
                      data-testid={`checkbox-${implant.serialNumber}`}
                    />
                  </td>
                <td className="p-2 font-mono" data-testid={`text-serial-${implant.serialNumber}`}>
                  {implant.serialNumber}
                </td>
                <td className="p-2">
                  <div className="flex items-center space-x-2">
                    <div className={cn("w-2 h-2 rounded-full", getStatusDotClass(implant.status))}></div>
                    <span className="capitalize">{implant.status}</span>
                  </div>
                </td>
                <td className="p-2">
                  <span className={cn(
                    "font-mono",
                    (implant.batteryLevel || 0) < 20 && "text-red-600",
                    (implant.batteryLevel || 0) < 50 && (implant.batteryLevel || 0) >= 20 && "text-yellow-600"
                  )}>
                    {implant.batteryLevel || 0}%
                  </span>
                </td>
                <td className="p-2 font-mono">
                  {implant.rssi ? `${implant.rssi.toFixed(0)}` : "N/A"}
                </td>
                <td className="p-2 text-muted-foreground">
                  {formatLastSeen(implant.lastSeen)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        
        {filteredImplants.length === 0 && (
          <div className="text-center text-muted-foreground py-8 text-xs" data-testid="text-no-implants">
            No units found
          </div>
        )}
      </div>
    </div>
  );
}