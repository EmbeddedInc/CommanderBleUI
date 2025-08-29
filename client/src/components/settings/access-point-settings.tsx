import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { type AccessPointSettings, insertAccessPointSettingsSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

type FormData = z.infer<typeof insertAccessPointSettingsSchema>;

export default function AccessPointSettings() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const { data: settings, isLoading } = useQuery<AccessPointSettings>({
    queryKey: ["/api/settings/access-point"],
  });

  const form = useForm<FormData>({
    resolver: zodResolver(insertAccessPointSettingsSchema),
    defaultValues: {
      rssiThreshold: -70,
      receiverGain: 20,
      txPower: -5,
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: FormData) => {
      return apiRequest("PUT", "/api/settings/access-point", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings/access-point"] });
      toast({
        title: "Settings Updated",
        description: "Access point settings have been saved successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update access point settings.",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (settings) {
      form.reset({
        rssiThreshold: settings.rssiThreshold,
        receiverGain: settings.receiverGain,
        txPower: settings.txPower,
      });
    }
  }, [settings, form]);

  const onSubmit = (data: FormData) => {
    updateMutation.mutate(data);
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Access Point Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="h-4 bg-muted rounded animate-pulse"></div>
            <div className="h-4 bg-muted rounded animate-pulse"></div>
            <div className="h-4 bg-muted rounded animate-pulse"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle data-testid="title-access-point-config">Access Point Configuration</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="rssiThreshold"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>RSSI Threshold</FormLabel>
                  <div className="flex items-center space-x-3">
                    <Slider
                      value={[field.value || -70]}
                      onValueChange={(value) => field.onChange(value[0])}
                      min={-100}
                      max={-30}
                      step={1}
                      className="flex-1"
                      data-testid="slider-rssi-threshold"
                    />
                    <Input
                      type="number"
                      value={field.value || -70}
                      onChange={(e) => field.onChange(parseInt(e.target.value))}
                      className="w-20 text-center"
                      data-testid="input-rssi-threshold"
                    />
                    <span className="text-sm text-muted-foreground">dBm</span>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="receiverGain"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Receiver Gain</FormLabel>
                  <Select onValueChange={(value) => field.onChange(parseInt(value))} value={field.value?.toString() || ""}>
                    <FormControl>
                      <SelectTrigger data-testid="select-receiver-gain">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="0">0 dB</SelectItem>
                      <SelectItem value="10">+10 dB</SelectItem>
                      <SelectItem value="20">+20 dB</SelectItem>
                      <SelectItem value="30">+30 dB</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="txPower"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Transmit Power</FormLabel>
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
            
            <Button 
              type="submit" 
              disabled={updateMutation.isPending}
              data-testid="button-save-access-point"
            >
              Save Access Point Settings
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
