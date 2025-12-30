import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Blocks, Zap, Shield, Cpu } from "lucide-react";

const modules = [
  { id: 1, name: "Advanced Charting", desc: "Unlock deep technical analysis tools", icon: Zap, enabled: true },
  { id: 2, name: "AI Signal Pro", desc: "Machine learning based market signals", icon: Cpu, enabled: false },
  { id: 3, name: "Risk Guard", desc: "Automated exposure protection", icon: Shield, enabled: true },
  { id: 4, name: "Order Matrix", desc: "Bulk order execution interface", icon: Blocks, enabled: false },
];

export default function ModulesPage() {
  return (
    <AppShell>
      <div className="space-y-6 animate-in fade-in">
        <h1 className="text-3xl font-display font-bold">Modules</h1>
        <p className="text-muted-foreground">Enhance your trading platform with specialized functional modules.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((m) => (
            <Card key={m.id} className="bg-sidebar-accent/5 border-white/5 hover:border-primary/20 transition-all group">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    <div className="p-3 bg-sidebar-accent rounded-xl text-primary group-hover:scale-110 transition-transform">
                      <m.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold">{m.name}</h3>
                      <p className="text-sm text-muted-foreground">{m.desc}</p>
                    </div>
                  </div>
                  <Switch defaultChecked={m.enabled} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}