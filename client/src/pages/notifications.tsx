import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Bell, 
  Check, 
  Info, 
  AlertTriangle, 
  ChevronRight, 
  Clock, 
  Trash2 
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const notifications = [
  { id: 1, title: "Price Alert: BTC/USD", desc: "Bitcoin reached your target of $95,000", type: "alert", time: "2m ago", priority: "high" },
  { id: 2, title: "Margin Call Warning", desc: "Account margin level is below 120%", type: "warning", time: "1h ago", priority: "critical" },
  { id: 3, title: "System Update", desc: "NovaX v2.4 deployment complete. New technical indicators added.", type: "info", time: "5h ago", priority: "low" },
  { id: 4, title: "Deposit Confirmed", desc: "Your deposit of $5,000.00 has been credited.", type: "alert", time: "1d ago", priority: "medium" },
];

export default function NotificationsPage() {
  return (
    <AppShell className="overflow-y-auto custom-scrollbar">
      <div className="p-8 space-y-8 max-w-4xl mx-auto animate-in fade-in duration-500">
        <div className="flex justify-between items-end">
          <div className="flex flex-col gap-1">
            <h1 className="text-3xl font-display font-black uppercase tracking-tight text-white">Notifications</h1>
            <p className="text-muted-foreground text-sm">Stay updated with your account activity and market alerts.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" className="h-9 text-muted-foreground hover:text-white" onClick={() => toast.success("Marked all as read")}>
              <Check className="w-4 h-4 mr-2" /> Mark all as read
            </Button>
            <Button variant="ghost" size="sm" className="h-9 text-rose-500 hover:bg-rose-500/10">
              <Trash2 className="w-4 h-4 mr-2" /> Clear All
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          {notifications.map((n) => (
            <Card key={n.id} className="bg-[#1a1a1a] border-[#2a2a2a] hover:border-[#F2994A]/30 transition-all group cursor-pointer overflow-hidden shadow-xl">
              <CardContent className="p-5 flex gap-5 relative">
                <div className={cn(
                  "p-3 rounded-2xl shrink-0 border transition-transform group-hover:scale-105",
                  n.type === 'alert' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                  n.type === 'warning' ? "bg-rose-500/10 text-rose-500 border-rose-500/20" :
                  "bg-blue-500/10 text-blue-500 border-blue-500/20"
                )}>
                  {n.type === 'alert' ? <Bell className="w-6 h-6" /> :
                   n.type === 'warning' ? <AlertTriangle className="w-6 h-6" /> :
                   <Info className="w-6 h-6" />}
                </div>
                
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-black text-white group-hover:text-[#F2994A] transition-colors">{n.title}</h3>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                      <Clock className="w-3 h-3" />
                      {n.time}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{n.desc}</p>
                  <div className="pt-2 flex items-center gap-3">
                    <span className={cn(
                      "text-[9px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded border",
                      n.priority === 'critical' ? "text-rose-500 border-rose-500/30" :
                      n.priority === 'high' ? "text-emerald-500 border-emerald-500/30" :
                      "text-muted-foreground border-white/10"
                    )}>
                      {n.priority} Priority
                    </span>
                    <button className="text-[10px] font-bold text-[#F2994A] opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-tighter flex items-center gap-1">
                      View details <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {n.type === 'warning' && (
                  <div className="absolute top-0 right-0 w-1 h-full bg-rose-500" />
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <Button variant="outline" className="w-full h-12 bg-transparent border-[#2a2a2a] text-muted-foreground hover:text-white font-bold text-xs uppercase tracking-widest">
          Load older notifications
        </Button>
      </div>
    </AppShell>
  );
}