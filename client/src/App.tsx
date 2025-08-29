import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import AppShell from "@/components/layout/app-shell";
import Implants from "@/pages/implants";
import Schedule from "@/pages/schedule";
import RssiTools from "@/pages/rssi-tools";
import Debug from "@/pages/debug";
import Settings from "@/pages/settings";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <AppShell>
      <Switch>
        <Route path="/" component={() => <Implants />} />
        <Route path="/implants" component={Implants} />
        <Route path="/schedule" component={Schedule} />
        <Route path="/rssi" component={RssiTools} />
        <Route path="/debug" component={Debug} />
        <Route path="/settings" component={Settings} />
        <Route component={NotFound} />
      </Switch>
    </AppShell>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="dark">
          <Toaster />
          <Router />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
