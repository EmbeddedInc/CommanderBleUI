import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Settings, BarChart3, HelpCircle, Microchip, Calendar, Signal, Bug, Cog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: ReactNode;
}

const navigationItems = [
  { path: "/implants", label: "Implants", icon: Microchip },
  { path: "/schedule", label: "Schedule", icon: Calendar },
  { path: "/rssi", label: "RSSI Tools", icon: Signal },
  { path: "/debug", label: "Debug", icon: Bug },
  { path: "/settings", label: "Settings", icon: Cog },
];

export default function AppShell({ children }: AppShellProps) {
  const [location] = useLocation();

  const isActive = (path: string) => {
    if (path === "/implants") {
      return location === "/" || location === "/implants";
    }
    return location === path;
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Top Bar */}
      <header className="bg-card border-b border-border px-6 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-bold text-primary" data-testid="app-title">Commander BLE</h1>
          <div className="text-sm text-muted-foreground">Medical Implant Management System</div>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" data-testid="button-settings">
            <Settings className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" data-testid="button-stats">
            <BarChart3 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" data-testid="button-help">
            <HelpCircle className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Primary Navigation */}
        <nav className="w-64 bg-card border-r border-border p-4">
          <div className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} href={item.path}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start",
                      isActive(item.path)
                        ? "nav-active"
                        : "nav-inactive"
                    )}
                    data-testid={`nav-${item.label.toLowerCase().replace(' ', '-')}`}
                  >
                    <Icon className="mr-3 h-4 w-4" />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </div>
          
          {/* Connection Status */}
          <div className="mt-8 p-4 bg-muted rounded-md">
            <div className="text-sm font-medium mb-2">Connection Status</div>
            <div className="flex items-center space-x-2" data-testid="status-access-point">
              <div className="status-online w-2 h-2 rounded-full"></div>
              <span className="text-sm">Access Point Online</span>
            </div>
            <div className="flex items-center space-x-2 mt-1" data-testid="status-implants">
              <div className="status-online w-2 h-2 rounded-full"></div>
              <span className="text-sm">8 Implants Connected</span>
            </div>
          </div>
        </nav>

        {/* Content Area */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
