import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Blocks, Zap, Shield, Cpu, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const modules = [
  { id: 1, name: "Advanced Charting", desc: "Unlock deep technical analysis tools with 100+ indicators", icon: Zap, enabled: true, status: "Active" },
  { id: 2, name: "AI Signal Pro", desc: "Machine learning based market signals and predictive patterns", icon: Cpu, enabled: false, status: "Add-on Available" },
  { id: 3, name: "Risk Guard", desc: "Automated exposure protection and margin safety alerts", icon: Shield, enabled: true, status: "Active" },
  { id: 4, name: "Order Matrix", desc: "Bulk order execution interface for institutional-grade speed", icon: Blocks, enabled: false, status: "Upgrade Required" },
];

export default function ModulesPage() {
  return (
    <AppShell className="overflow-y-auto custom-scrollbar">
      <div className="p-8 space-y-8 max-w-7xl mx-auto animate-in fade-in duration-500">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-display font-black uppercase tracking-tight text-white">Modules</h1>
          <p className="text-muted-foreground text-sm">Enhance your trading experience with modular platform extensions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((m) => (
            <Card key={m.id} className="bg-[#1a1a1a] border-[#2a2a2a] hover:border-primary/40 transition-all group overflow-hidden shadow-2xl">
              <CardContent className="p-0">
                <div className="p-6 flex items-start justify-between">
                  <div className="flex gap-5">
                    <div className={cn(
                      "p-4 rounded-2xl transition-all shadow-lg group-hover:scale-110",
                      m.enabled ? "bg-[#F2994A]/10 text-[#F2994A] shadow-[#F2994A]/5" : "bg-[#252525] text-muted-foreground"
                    )}>
                      <m.icon className="w-8 h-8" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-lg font-black text-white group-hover:text-[#F2994A] transition-colors">{m.name}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed max-w-[280px]">{m.desc}</p>
                    </div>
                  </div>
                  <Switch 
                    defaultChecked={m.enabled} 
                    className="data-[state=checked]:bg-[#F2994A]"
                  />
                </div>
                <div className="px-6 py-3 bg-[#252525]/30 border-t border-[#2a2a2a] flex justify-between items-center">
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-widest",
                    m.enabled ? "text-emerald-500" : "text-muted-foreground"
                  )}>{m.status}</span>
                  <button className="text-[10px] font-black text-[#F2994A] uppercase tracking-tighter flex items-center gap-1 hover:gap-2 transition-all">
                    Configure <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}