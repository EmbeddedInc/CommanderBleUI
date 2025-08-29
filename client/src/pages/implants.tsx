import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { type Implant } from "@shared/schema";
import ImplantList from "@/components/implants/implant-list";
import ParameterForm from "@/components/implants/parameter-form";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Implants() {
  const [selectedImplants, setSelectedImplants] = useState<Implant[]>([]);
  const [viewingImplant, setViewingImplant] = useState<Implant | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: implants, isLoading } = useQuery<Implant[]>({
    queryKey: ["/api/implants"],
  });

  const connectMutation = useMutation({
    mutationFn: async (implantId: string) => {
      return apiRequest("PATCH", `/api/implants/${implantId}`, { status: "connected" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/implants"] });
    },
  });

  const disconnectMutation = useMutation({
    mutationFn: async (implantId: string) => {
      return apiRequest("PATCH", `/api/implants/${implantId}`, { status: "advertising" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/implants"] });
    },
  });

  const handleImplantToggle = async (implant: Implant) => {
    const isCurrentlySelected = selectedImplants.some(selected => selected.id === implant.id);
    
    if (isCurrentlySelected) {
      // If already selected, show in parameter view
      setViewingImplant(implant);
    } else {
      // Select and connect
      setSelectedImplants(prev => [...prev, implant]);
      if (implant.status === "advertising") {
        await connectMutation.mutateAsync(implant.id);
        toast({
          title: "Implant Connected",
          description: `${implant.serialNumber} is now connected`,
        });
      }
    }
  };

  const handleCheckboxToggle = async (implant: Implant) => {
    const isCurrentlySelected = selectedImplants.some(selected => selected.id === implant.id);
    
    if (isCurrentlySelected) {
      // Deselect and disconnect
      setSelectedImplants(prev => prev.filter(selected => selected.id !== implant.id));
      if (viewingImplant?.id === implant.id) {
        setViewingImplant(null);
      }
      if (implant.status === "connected" || implant.status === "active") {
        await disconnectMutation.mutateAsync(implant.id);
        toast({
          title: "Implant Disconnected",
          description: `${implant.serialNumber} has been disconnected`,
        });
      }
    } else {
      // Select and connect
      setSelectedImplants(prev => [...prev, implant]);
      if (implant.status === "advertising") {
        await connectMutation.mutateAsync(implant.id);
        toast({
          title: "Implant Connected",
          description: `${implant.serialNumber} is now connected`,
        });
      }
    }
  };

  return (
    <div className="h-full">
      <div className="flex h-full">
        {/* Left Panel: Implant List */}
        <div className="w-1/3 bg-card border-r border-border">
          <ImplantList
            implants={implants || []}
            isLoading={isLoading}
            selectedImplants={selectedImplants}
            viewingImplant={viewingImplant}
            onImplantToggle={handleImplantToggle}
            onCheckboxToggle={handleCheckboxToggle}
          />
        </div>

        {/* Right Panel: Parameters */}
        <div className="flex-1">
          <ParameterForm implants={viewingImplant ? [viewingImplant] : []} />
        </div>
      </div>
    </div>
  );
}
