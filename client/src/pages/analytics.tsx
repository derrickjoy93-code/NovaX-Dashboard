import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const data = [
  { name: "Forex", value: 45, color: "#F2994A" },
  { name: "Crypto", value: 25, color: "#9B51E0" },
  { name: "Stocks", value: 20, color: "#2D9CDB" },
  { name: "Indices", value: 10, color: "#27AE60" },
];

export default function AnalyticsPage() {
  return (
    <AppShell className="overflow-y-auto custom-scrollbar">
      <div className="p-8 space-y-8 max-w-7xl mx-auto animate-in fade-in duration-500">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-display font-black uppercase tracking-tight text-white">Analytics</h1>
          <p className="text-muted-foreground text-sm">Deep dive into your trading performance and asset distribution.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 bg-[#1a1a1a] border-[#2a2a2a] shadow-2xl">
            <CardHeader>
              <CardTitle className="text-sm font-bold uppercase tracking-widest">Asset Allocation</CardTitle>
            </CardHeader>
            <CardContent className="h-[400px] pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#222" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={ { fill: '#666', fontSize: 12, fontWeight: 700 } } 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={ { fill: '#666', fontSize: 12, fontWeight: 700 } }
                  />
                  <Tooltip 
                    contentStyle={ { backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' } }
                    cursor={ { fill: 'transparent' } }
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={40}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="bg-[#1a1a1a] border-[#2a2a2a] shadow-2xl">
              <CardHeader>
                <CardTitle className="text-sm font-bold uppercase tracking-widest">Win Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-2">
                  <div className="text-4xl font-black text-emerald-500">68%</div>
                  <div className="text-xs text-muted-foreground font-bold mb-1 uppercase">Positive</div>
                </div>
                <div className="mt-4 h-1.5 w-full bg-[#222] rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={ { width: '68%' } } />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#1a1a1a] border-[#2a2a2a] shadow-2xl">
              <CardHeader>
                <CardTitle className="text-sm font-bold uppercase tracking-widest">Stats Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-2">
                <StatRow label="Profit Factor" value="2.4" />
                <StatRow label="Avg Trade" value="4.2h" />
                <StatRow label="Total Trades" value="1,284" />
                <StatRow label="Drawdown" value="4.2%" highlight="rose" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function StatRow({ label, value, highlight }: { label: string, value: string, highlight?: 'rose' | 'emerald' }) {
  return (
    <div className="flex justify-between items-center p-3 bg-[#252525] rounded-lg border border-[#333]">
      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
      <span className={cn(
        "text-sm font-black",
        highlight === 'rose' ? "text-rose-500" : highlight === 'emerald' ? "text-emerald-500" : "text-white"
      )}>{value}</span>
    </div>
  );
}

import { cn } from "@/lib/utils";