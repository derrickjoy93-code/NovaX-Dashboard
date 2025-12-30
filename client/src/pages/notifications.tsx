import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, Check, Info, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

const notifications = [
  { id: 1, title: "Price Alert: BTC/USD", desc: "Bitcoin reached your target of $95,000", type: "alert", time: "2m ago" },
  { id: 2, title: "Margin Call Warning", desc: "Account margin level is below 120%", type: "warning", time: "1h ago" },
  { id: 3, title: "System Update", desc: "NovaX v2.4 deployment complete", type: "info", time: "5h ago" },
];

export default function NotificationsPage() {
  return (
    <AppShell>
      <div className="space-y-6 animate-in fade-in">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-display font-bold">Notifications</h1>
          <Button variant="ghost" size="sm" onClick={() => toast.success("Marked all as read")}>
            <Check className="w-4 h-4 mr-2" /> Mark all as read
          </Button>
        </div>
        <div className="space-y-4">
          {notifications.map((n) => (
            <Card key={n.id} className="bg-sidebar-accent/5 border-white/5">
              <CardContent className="p-4 flex gap-4">
                <div className={cn(
                  "p-2 rounded-lg shrink-0",
                  n.type === 'alert' ? "bg-emerald-500/10 text-emerald-500" :
                  n.type === 'warning' ? "bg-amber-500/10 text-amber-500" :
                  "bg-blue-500/10 text-blue-500"
                )}>
                  {n.type === 'alert' ? <Bell className="w-5 h-5" /> :
                   n.type === 'warning' ? <AlertTriangle className="w-5 h-5" /> :
                   <Info className="w-5 h-5" />}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between">
                    <h3 className="font-bold">{n.title}</h3>
                    <span className="text-xs text-muted-foreground">{n.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{n.desc}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
import { cn } from "@/lib/utils";