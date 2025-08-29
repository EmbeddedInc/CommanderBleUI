import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Save, Play, RotateCcw } from "lucide-react";
import { type Implant, insertImplantSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

interface ParameterFormProps {
  implants: Implant[];
}

const formSchema = insertImplantSchema.pick({
  txPower: true,
  batteryLevel: true,
  ecg1Enabled: true,
  ecg1SamplingRate: true,
  ecg2Enabled: true,
  ecg2SamplingRate: true,
  pressure1Enabled: true,
  pressure1SamplingRate: true,
  pressure2Enabled: true,
  pressure2SamplingRate: true,
  temperature1Enabled: true,
  temperature2Enabled: true,
  activityEnabled: true,
});

type FormData = z.infer<typeof formSchema>;

interface SensorConfig {
  id: keyof FormData;
  enabledField: keyof FormData;
  rateField?: keyof FormData;
  name: string;
  units: string;
  rates: number[];
  gain: string;
  offset: string;
}

const sensorConfigs: SensorConfig[] = [
  { 
    id: "ecg1Enabled", 
    enabledField: "ecg1Enabled", 
    rateField: "ecg1SamplingRate",
    name: "Ecg_1", 
    units: "mV", 
    rates: [125, 250, 500, 1000],
    gain: "0.00126",
    offset: "-6624"
  },
  { 
    id: "ecg2Enabled", 
    enabledField: "ecg2Enabled", 
    rateField: "ecg2SamplingRate",
    name: "Ecg_2", 
    units: "mV", 
    rates: [125, 250, 500, 1000],
    gain: "0.00126", 
    offset: "-6624"
  },
  { 
    id: "pressure1Enabled", 
    enabledField: "pressure1Enabled", 
    rateField: "pressure1SamplingRate",
    name: "Press_1", 
    units: "mmHg", 
    rates: [50, 100, 200],
    gain: "1",
    offset: "0"
  },
  { 
    id: "pressure2Enabled", 
    enabledField: "pressure2Enabled", 
    rateField: "pressure2SamplingRate",
    name: "Press_2", 
    units: "mmHg", 
    rates: [50, 100, 200],
    gain: "1", 
    offset: "0"
  },
  { 
    id: "activityEnabled", 
    enabledField: "activityEnabled",
    name: "Accel", 
    units: "g", 
    rates: [1],
    gain: "0.1",
    offset: "0"
  },
  { 
    id: "temperature1Enabled", 
    enabledField: "temperature1Enabled",
    name: "Temperature", 
    units: "Deg C", 
    rates: [1],
    gain: "0.1", 
    offset: "0"
  },
  { 
    id: "batteryLevel", 
    enabledField: "batteryLevel" as keyof FormData,
    name: "Battery", 
    units: "volts", 
    rates: [1],
    gain: "0.001111",
    offset: "-4.4"
  },
];

export default function ParameterForm({ implants }: ParameterFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      txPower: -5,
      batteryLevel: 80,
      ecg1Enabled: true,
      ecg1SamplingRate: 250,
      ecg2Enabled: true,
      ecg2SamplingRate: 250,
      pressure1Enabled: true,
      pressure1SamplingRate: 100,
      pressure2Enabled: true,
      pressure2SamplingRate: 100,
      temperature1Enabled: true,
      temperature2Enabled: true,
      activityEnabled: true,
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ implantId, data }: { implantId: string; data: FormData }) => {
      return apiRequest("PATCH", `/api/implants/${implantId}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/implants"] });
      toast({
        title: "Parameters Updated",
        description: "Implant parameters have been saved successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update implant parameters.",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (implants.length === 1) {
      const implant = implants[0];
      form.reset({
        txPower: implant.txPower,
        batteryLevel: implant.batteryLevel,
        ecg1Enabled: implant.ecg1Enabled,
        ecg1SamplingRate: implant.ecg1SamplingRate,
        ecg2Enabled: implant.ecg2Enabled,
        ecg2SamplingRate: implant.ecg2SamplingRate,
        pressure1Enabled: implant.pressure1Enabled,
        pressure1SamplingRate: implant.pressure1SamplingRate,
        pressure2Enabled: implant.pressure2Enabled,
        pressure2SamplingRate: implant.pressure2SamplingRate,
        temperature1Enabled: implant.temperature1Enabled,
        temperature2Enabled: implant.temperature2Enabled,
        activityEnabled: implant.activityEnabled,
      });
    }
  }, [implants, form]);

  const onSave = async (data: FormData) => {
    if (implants.length === 1) {
      await updateMutation.mutateAsync({ implantId: implants[0].id, data });
    }
  };

  const onReset = () => {
    if (implants.length === 1) {
      const implant = implants[0];
      form.reset({
        txPower: implant.txPower,
        batteryLevel: implant.batteryLevel,
        ecg1Enabled: implant.ecg1Enabled,
        ecg1SamplingRate: implant.ecg1SamplingRate,
        ecg2Enabled: implant.ecg2Enabled,
        ecg2SamplingRate: implant.ecg2SamplingRate,
        pressure1Enabled: implant.pressure1Enabled,
        pressure1SamplingRate: implant.pressure1SamplingRate,
        pressure2Enabled: implant.pressure2Enabled,
        pressure2SamplingRate: implant.pressure2SamplingRate,
        temperature1Enabled: implant.temperature1Enabled,
        temperature2Enabled: implant.temperature2Enabled,
        activityEnabled: implant.activityEnabled,
      });
    }
  };

  if (implants.length === 0) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center text-muted-foreground">
          <p className="text-sm">Select implant units from the list to configure sensors</p>
        </div>
      </div>
    );
  }

  if (implants.length > 1) {
    return (
      <div className="p-6">
        <div className="text-center text-muted-foreground mb-6">
          <h2 className="text-sm font-semibold mb-2">Multiple Units Selected ({implants.length})</h2>
          <p className="text-xs">Multi-unit configuration is not yet supported. Select a single unit to configure its sensors.</p>
        </div>
        <div className="space-y-2">
          <h3 className="text-xs font-medium">Selected Units:</h3>
          {implants.map((implant) => (
            <div key={`selected-${implant.id}`} className="flex items-center justify-between p-2 bg-muted/50 rounded text-xs">
              <span className="font-mono">{implant.serialNumber}</span>
              <span className="capitalize">{implant.status}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      {/* Unit Info Header */}
      <div className="mb-4">
        <h2 className="text-sm font-semibold" data-testid="title-unit-sensors">
          Unit Sensors - {implants[0].serialNumber}
        </h2>
        <p className="text-xs text-muted-foreground">Unit ID: {implants[0].serialNumber}</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSave)} className="space-y-4">
          {/* Sensor Configuration Table */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Sensors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border border-border rounded overflow-hidden">
                <table className="w-full text-xs">
                  <thead className="bg-muted/50">
                    <tr className="border-b border-border">
                      <th className="w-16 p-2 text-left font-medium">Selected</th>
                      <th className="p-2 text-left font-medium">Sensor</th>
                      <th className="w-24 p-2 text-left font-medium">Sample Rate (Hz)</th>
                      <th className="w-16 p-2 text-left font-medium">Units</th>
                      <th className="w-20 p-2 text-left font-medium">Gain</th>
                      <th className="w-16 p-2 text-left font-medium">Offset</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sensorConfigs.map((sensor) => (
                      <tr key={sensor.id} className="border-b border-border">
                        <td className="p-2">
                          <FormField
                            control={form.control}
                            name={sensor.enabledField}
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <Checkbox
                                    checked={sensor.name === "Battery" ? true : !!field.value}
                                    onCheckedChange={sensor.name === "Battery" ? () => {} : field.onChange}
                                    disabled={sensor.name === "Battery"}
                                    data-testid={`checkbox-${sensor.name.toLowerCase()}`}
                                  />
                                </FormControl>
                              </FormItem>
                            )}
                          />
                        </td>
                        <td className="p-2 font-medium">{sensor.name}</td>
                        <td className="p-2">
                          {sensor.rateField ? (
                            <FormField
                              control={form.control}
                              name={sensor.rateField}
                              render={({ field }) => (
                                <FormItem>
                                  <Select 
                                    onValueChange={(value) => field.onChange(parseInt(value))} 
                                    value={field.value?.toString() || ""}
                                  >
                                    <FormControl>
                                      <SelectTrigger 
                                        className="h-6 text-xs"
                                        data-testid={`select-rate-${sensor.name.toLowerCase()}`}
                                      >
                                        <SelectValue />
                                      </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                      {sensor.rates.map((rate) => (
                                        <SelectItem key={rate} value={rate.toString()}>
                                          {rate}
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          ) : (
                            <span className="text-muted-foreground">{sensor.rates[0]}</span>
                          )}
                        </td>
                        <td className="p-2 text-muted-foreground">{sensor.units}</td>
                        <td className="p-2 text-muted-foreground font-mono">{sensor.gain}</td>
                        <td className="p-2 text-muted-foreground font-mono">{sensor.offset}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex space-x-2">
            <Button 
              type="submit" 
              size="sm"
              disabled={updateMutation.isPending}
              data-testid="button-save-parameters"
            >
              <Save className="mr-1 h-3 w-3" />
              {updateMutation.isPending ? "Saving..." : "Save Parameters"}
            </Button>
            
            <Button 
              type="button" 
              variant="outline" 
              size="sm"
              onClick={onReset}
              data-testid="button-reset-parameters"
            >
              <RotateCcw className="mr-1 h-3 w-3" />
              Reset
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}