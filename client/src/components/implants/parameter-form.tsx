import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Save, Play, RotateCcw } from "lucide-react";
import { type Implant, insertImplantSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

interface ParameterFormProps {
  implant: Implant | null;
}

const formSchema = insertImplantSchema.pick({
  txPower: true,
  csmaEnabled: true,
  retries: true,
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

export default function ParameterForm({ implant }: ParameterFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      txPower: -5,
      csmaEnabled: true,
      retries: 3,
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
    mutationFn: async (data: FormData) => {
      if (!implant) throw new Error("No implant selected");
      return apiRequest("PATCH", `/api/implants/${implant.id}`, data);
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
    if (implant) {
      form.reset({
        txPower: implant.txPower,
        csmaEnabled: implant.csmaEnabled,
        retries: implant.retries,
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
  }, [implant, form]);

  const onSave = (data: FormData) => {
    updateMutation.mutate(data);
  };

  const onReset = () => {
    if (implant) {
      form.reset({
        txPower: implant.txPower,
        csmaEnabled: implant.csmaEnabled,
        retries: implant.retries,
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

  if (!implant) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center text-muted-foreground" data-testid="text-no-implant-selected">
          <p>Select an implant to view parameters</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="max-w-2xl">
        <h2 className="text-lg font-semibold mb-4" data-testid="title-implant-parameters">
          Implant Parameters - <span className="font-mono text-primary">{implant.serialNumber}</span>
        </h2>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSave)} className="space-y-6">
            {/* ECG Sensors */}
            <Card>
              <CardHeader>
                <CardTitle>ECG Sensors</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="ecg1Enabled"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                      <div className="space-y-0.5">
                        <FormLabel>ECG Channel 1</FormLabel>
                        <div className="text-sm text-muted-foreground">Enable first ECG channel</div>
                      </div>
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} data-testid="switch-ecg1" />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="ecg1SamplingRate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ECG1 Sampling Rate</FormLabel>
                      <Select onValueChange={(value) => field.onChange(parseInt(value))} value={field.value?.toString() || ""}>
                        <FormControl>
                          <SelectTrigger data-testid="select-ecg1-rate">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="125">125 Hz</SelectItem>
                          <SelectItem value="250">250 Hz</SelectItem>
                          <SelectItem value="500">500 Hz</SelectItem>
                          <SelectItem value="1000">1000 Hz</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="ecg2Enabled"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                      <div className="space-y-0.5">
                        <FormLabel>ECG Channel 2</FormLabel>
                        <div className="text-sm text-muted-foreground">Enable second ECG channel</div>
                      </div>
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} data-testid="switch-ecg2" />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="ecg2SamplingRate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ECG2 Sampling Rate</FormLabel>
                      <Select onValueChange={(value) => field.onChange(parseInt(value))} value={field.value?.toString() || ""}>
                        <FormControl>
                          <SelectTrigger data-testid="select-ecg2-rate">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="125">125 Hz</SelectItem>
                          <SelectItem value="250">250 Hz</SelectItem>
                          <SelectItem value="500">500 Hz</SelectItem>
                          <SelectItem value="1000">1000 Hz</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Pressure Sensors */}
            <Card>
              <CardHeader>
                <CardTitle>Pressure Sensors</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="pressure1Enabled"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                      <div className="space-y-0.5">
                        <FormLabel>Pressure Channel 1</FormLabel>
                        <div className="text-sm text-muted-foreground">Enable first pressure sensor</div>
                      </div>
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} data-testid="switch-pressure1" />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="pressure1SamplingRate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Pressure1 Sampling Rate</FormLabel>
                      <Select onValueChange={(value) => field.onChange(parseInt(value))} value={field.value?.toString() || ""}>
                        <FormControl>
                          <SelectTrigger data-testid="select-pressure1-rate">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="50">50 Hz</SelectItem>
                          <SelectItem value="100">100 Hz</SelectItem>
                          <SelectItem value="200">200 Hz</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="pressure2Enabled"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                      <div className="space-y-0.5">
                        <FormLabel>Pressure Channel 2</FormLabel>
                        <div className="text-sm text-muted-foreground">Enable second pressure sensor</div>
                      </div>
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} data-testid="switch-pressure2" />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="pressure2SamplingRate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Pressure2 Sampling Rate</FormLabel>
                      <Select onValueChange={(value) => field.onChange(parseInt(value))} value={field.value?.toString() || ""}>
                        <FormControl>
                          <SelectTrigger data-testid="select-pressure2-rate">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="50">50 Hz</SelectItem>
                          <SelectItem value="100">100 Hz</SelectItem>
                          <SelectItem value="200">200 Hz</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Temperature & Activity Sensors */}
            <Card>
              <CardHeader>
                <CardTitle>Temperature & Activity Sensors</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="temperature1Enabled"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                      <div className="space-y-0.5">
                        <FormLabel>Temperature Sensor 1</FormLabel>
                        <div className="text-sm text-muted-foreground">Enable first temperature sensor (1Hz)</div>
                      </div>
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} data-testid="switch-temp1" />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="temperature2Enabled"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                      <div className="space-y-0.5">
                        <FormLabel>Temperature Sensor 2</FormLabel>
                        <div className="text-sm text-muted-foreground">Enable second temperature sensor (1Hz)</div>
                      </div>
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} data-testid="switch-temp2" />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="activityEnabled"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                      <div className="space-y-0.5">
                        <FormLabel>Activity Sensor</FormLabel>
                        <div className="text-sm text-muted-foreground">Movement detection (1Hz)</div>
                      </div>
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} data-testid="switch-activity" />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="txPower"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tx Power</FormLabel>
                      <Select onValueChange={(value) => field.onChange(parseInt(value))} value={field.value?.toString() || ""}>
                        <FormControl>
                          <SelectTrigger data-testid="select-tx-power">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="-20">-20 dBm</SelectItem>
                          <SelectItem value="-15">-15 dBm</SelectItem>
                          <SelectItem value="-10">-10 dBm</SelectItem>
                          <SelectItem value="-5">-5 dBm</SelectItem>
                          <SelectItem value="0">0 dBm</SelectItem>
                          <SelectItem value="4">4 dBm</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Communication Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Communication Settings</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="csmaEnabled"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                      <div className="space-y-0.5">
                        <FormLabel>CSMA Enable</FormLabel>
                        <div className="text-sm text-muted-foreground">
                          Enable collision avoidance
                        </div>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          data-testid="switch-csma"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="retries"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Retries</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min={0}
                          max={10}
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value))}
                          data-testid="input-retries"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <Button 
                type="submit" 
                disabled={updateMutation.isPending}
                data-testid="button-save-parameters"
              >
                <Save className="mr-2 h-4 w-4" />
                Save Parameters
              </Button>
              <Button 
                type="button" 
                variant="secondary"
                data-testid="button-apply-now"
              >
                <Play className="mr-2 h-4 w-4" />
                Apply Now
              </Button>
              <Button 
                type="button" 
                variant="outline"
                onClick={onReset}
                data-testid="button-reset"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
