import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Activity,
  ArrowUpRight,
  ArrowDownLeft
} from "lucide-react";

const data = [
  { name: "Mon", value: 4000 },
  { name: "Tue", value: 3000 },
  { name: "Wed", value: 2000 },
  { name: "Thu", value: 2780 },
  { name: "Fri", value: 1890 },
  { name: "Sat", value: 2390 },
  { name: "Sun", value: 3490 },
];

export default function DashboardPage() {
  return (
    <AppShell className="overflow-y-auto custom-scrollbar">
      <div className="p-8 space-y-8 max-w-7xl mx-auto animate-in fade-in duration-500">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-display font-black uppercase tracking-tight text-white">Dashboard</h1>
          <p className="text-muted-foreground text-sm">Welcome back, Alex. Here's your portfolio overview.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-[#1a1a1a] border-[#2a2a2a] shadow-2xl">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Equity</CardTitle>
              <DollarSign className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black text-white">$42,350.00</div>
              <div className="flex items-center gap-1 mt-1 text-xs font-bold text-emerald-500">
                <TrendingUp className="h-3 w-3" />
                <span>+12.5%</span>
                <span className="text-muted-foreground font-medium text-[10px] uppercase ml-1">vs last month</span>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-[#1a1a1a] border-[#2a2a2a] shadow-2xl">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Active Trades</CardTitle>
              <Activity className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black text-white">12</div>
              <div className="flex items-center gap-1 mt-1 text-xs font-medium text-muted-foreground">
                <span className="font-bold text-[#F2994A] uppercase text-[10px]">3 Pending Orders</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1a1a1a] border-[#2a2a2a] shadow-2xl">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">PnL (Today)</CardTitle>
              <TrendingUp className="h-4 w-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black text-emerald-500">+$1,240.50</div>
              <div className="flex items-center gap-1 mt-1 text-xs font-bold text-emerald-500">
                <span>↑ 3.2%</span>
                <span className="text-muted-foreground font-medium text-[10px] uppercase ml-1">daily profit</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-[#1a1a1a] border-[#2a2a2a] shadow-2xl">
          <CardHeader>
            <CardTitle className="text-sm font-bold uppercase tracking-widest">Performance History</CardTitle>
          </CardHeader>
          <CardContent className="h-[400px] pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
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
                  itemStyle={ { color: '#F2994A' } }
                  cursor={ { stroke: '#333', strokeWidth: 1 } }
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#F2994A" 
                  strokeWidth={3} 
                  dot={ { fill: '#F2994A', r: 4, strokeWidth: 0 } }
                  activeDot={ { r: 6, strokeWidth: 0 } }
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}