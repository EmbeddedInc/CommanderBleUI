import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type Implant } from "@shared/schema";
import ImplantList from "@/components/implants/implant-list";
import ParameterForm from "@/components/implants/parameter-form";

export default function Implants() {
  const [selectedImplant, setSelectedImplant] = useState<Implant | null>(null);

  const { data: implants, isLoading } = useQuery<Implant[]>({
    queryKey: ["/api/implants"],
  });

  const handleImplantSelect = (implant: Implant) => {
    setSelectedImplant(implant);
  };

  return (
    <div className="h-full">
      <div className="flex h-full">
        {/* Left Panel: Implant List */}
        <div className="w-1/3 bg-card border-r border-border">
          <ImplantList
            implants={implants || []}
            isLoading={isLoading}
            selectedImplant={selectedImplant}
            onImplantSelect={handleImplantSelect}
          />
        </div>

        {/* Right Panel: Parameters */}
        <div className="flex-1">
          <ParameterForm implant={selectedImplant} />
        </div>
      </div>
    </div>
  );
}
