import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Search, 
  Plus, 
  ChevronDown, 
  MoreHorizontal, 
  Info,
  TrendingUp,
  TrendingDown,
  Star,
  Activity
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

const markets = [
  { id: 1, name: "UK 100", change: 0, sell: 9880.5, buy: 9883.5, status: "Market offline", sparkline: [40, 35, 50, 45, 48, 42, 40] },
  { id: 2, name: "US Tech 100", change: -0.01, sell: 25634.1, buy: 25635.9, status: "Market offline", sparkline: [60, 58, 55, 52, 50, 48, 45] },
  { id: 3, name: "US Wall Street 30", change: 0, sell: 48699.1, buy: 48701.1, status: "Market offline", sparkline: [30, 32, 35, 34, 38, 40, 42] },
  { id: 4, name: "Gold", change: 0.03, sell: 4533.99, buy: 4534.29, status: "Market offline", sparkline: [20, 25, 22, 28, 30, 35, 38] },
  { id: 5, name: "Crude Oil", change: -0.01, sell: 56.850, buy: 56.890, status: "Market offline", sparkline: [70, 65, 68, 62, 60, 58, 55] },
  { id: 6, name: "Natural Gas", change: -1.70, sell: 3.8745, buy: 3.8795, status: "Market offline", sparkline: [80, 75, 70, 65, 60, 55, 50] },
  { id: 7, name: "GBP/USD", change: 0.05, sell: 1.34988, buy: 1.35038, status: "Market offline", sparkline: [40, 42, 45, 48, 50, 52, 55] },
];

const chartData = [
  { time: "16", price: 9700 },
  { time: "17", price: 9850 },
  { time: "18", price: 9800 },
  { time: "19", price: 9820 },
  { time: "20", price: 9880 },
  { time: "21", price: 9840 },
  { time: "22", price: 9860 },
  { time: "23", price: 9880 },
  { time: "24", price: 9870 },
  { time: "25", price: 9880 },
];

export default function TradePage() {
  return (
    <AppShell className="p-0">
      <div className="flex flex-col h-screen bg-[#121212] overflow-hidden text-[#e0e0e0]">
        {/* Market Table Area */}
        <div className="flex-1 flex flex-col min-h-0 border-b border-[#2a2a2a]">
          <div className="flex items-center gap-4 p-2 bg-[#1a1a1a] border-b border-[#2a2a2a]">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <input 
                placeholder="Search" 
                className="w-full bg-[#252525] border-none rounded h-9 pl-9 text-sm focus:ring-1 focus:ring-primary outline-none"
              />
            </div>
            <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              <span>Market</span>
              <span className="ml-auto">Change</span>
              <span className="w-24 text-center">Sell</span>
              <span className="w-24 text-center">Buy</span>
              <span className="w-32 text-center">Low / High</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {markets.map((m) => (
              <div key={m.id} className="flex items-center gap-4 p-3 hover:bg-[#1e1e1e] border-b border-[#222] transition-colors group">
                <div className="flex items-center gap-3 flex-1">
                  <Star className="h-4 w-4 text-muted-foreground hover:text-primary cursor-pointer" />
                  <div className="w-6 h-4 bg-red-900/20 border border-red-900/40 rounded-sm flex items-center justify-center text-[8px] font-bold">UK</div>
                  <span className="font-bold text-sm">{m.name}</span>
                </div>
                
                <div className={ `flex items-center gap-2 text-xs font-bold ${m.change >= 0 ? 'text-emerald-500' : 'text-rose-500'}` }>
                  <span>{m.change > 0 ? '+' : ''}{m.change}%</span>
                  <div className="w-12 h-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={m.sparkline.map((v, i) => ({ v, i }))}>
                        <Line type="monotone" dataKey="v" stroke={m.change >= 0 ? '#10b981' : '#f43f5e'} strokeWidth={1.5} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="w-24 flex flex-col items-center">
                  <span className="text-sm font-bold">{m.sell}</span>
                  <Button variant="outline" size="sm" className="h-7 px-4 bg-transparent border-[#333] hover:bg-[#333] text-[10px] uppercase font-bold">Sell</Button>
                </div>

                <div className="w-24 flex flex-col items-center">
                  <span className="text-sm font-bold">{m.buy}</span>
                  <Button variant="outline" size="sm" className="h-7 px-4 bg-transparent border-[#333] hover:bg-[#333] text-[10px] uppercase font-bold">Buy</Button>
                </div>

                <div className="w-32 text-center">
                  <span className="text-[10px] text-muted-foreground uppercase">{m.status}</span>
                </div>

                <div className="flex gap-2">
                  <Plus className="h-4 w-4 text-muted-foreground hover:text-white cursor-pointer" />
                  <Info className="h-4 w-4 text-muted-foreground hover:text-white cursor-pointer" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart Area */}
        <div className="h-[40%] flex flex-col bg-[#0d0d0d]">
          <div className="flex items-center justify-between p-2 border-b border-[#2a2a2a] bg-[#1a1a1a]">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#252525] rounded cursor-pointer">
                <span className="font-bold text-sm">UK 100</span>
                <ChevronDown className="h-3 w-3" />
              </div>
              <div className="h-4 w-px bg-[#333]" />
              <div className="flex items-center gap-3 text-[11px] font-bold text-muted-foreground uppercase">
                <span className="text-primary border-b border-primary">1h</span>
                <span>1d</span>
                <span>5d</span>
                <span>1m</span>
                <span>YTD</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button size="sm" className="h-7 bg-[#F2994A] hover:bg-[#e08a3d] text-black font-bold text-[10px] uppercase">Save</Button>
              <Activity className="h-4 w-4 text-muted-foreground" />
              <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
          
          <div className="flex-1 p-4 relative">
            <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
              <span className="text-lg font-bold">UK 100</span>
              <span className="text-xs text-rose-500">-2.0 (-0.02%)</span>
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#222" />
                <XAxis dataKey="time" hide />
                <YAxis hide domain={['dataMin - 100', 'dataMax + 100']} />
                <Tooltip 
                  contentStyle={ { backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '4px' } }
                  itemStyle={ { color: '#F2994A' } }
                />
                <Line 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#F2994A" 
                  strokeWidth={2} 
                  dot={ { fill: '#F2994A', r: 2 } }
                  activeDot={ { r: 4, strokeWidth: 0 } }
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AppShell>
  );
}