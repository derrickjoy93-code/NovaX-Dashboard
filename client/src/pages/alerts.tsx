import { AppShell } from "@/components/layout/AppShell";
import { EmptyState } from "@/components/ui/empty-state";
import { getAlerts, type Alert } from "@/lib/mock-api";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    getAlerts().then(setAlerts);
  }, []);

  return (
    <AppShell>
      <div className="flex h-full">
        {/* Optional: Inner Sidebar for Alert Categories if needed, for now just main content */}
        <div className="w-80 border-r border-border bg-sidebar hidden lg:block">
            <div className="p-4 border-b border-border">
                <h2 className="font-display font-bold text-lg mb-4">Alerts</h2>
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input 
                        placeholder="Search markets" 
                        className="pl-9 bg-sidebar-accent border-transparent focus:border-primary"
                    />
                </div>
            </div>
            <div className="p-2">
                <Button variant="ghost" className="w-full justify-start text-primary bg-sidebar-accent/50 font-medium">
                    All alerts
                </Button>
                <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">
                    Triggered
                </Button>
            </div>
        </div>

        <div className="flex-1 bg-background relative">
           <div className="absolute top-0 right-0 p-4 flex gap-2">
               {/* Controls */}
           </div>
           
           {alerts.length === 0 ? (
               <EmptyState 
                 title="Stay in the loop"
                 description="Get notified when a market hits your price"
                 actionLabel="Set alert now"
                 onAction={() => console.log("Create alert")}
               />
           ) : (
             <div className="p-8">
                {/* List of alerts would go here */}
                <h1 className="text-2xl font-display font-bold mb-6">Active Alerts</h1>
             </div>
           )}
        </div>
      </div>
    </AppShell>
  );
}