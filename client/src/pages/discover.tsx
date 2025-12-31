import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  History, 
  Search, 
  Filter, 
  Download, 
  ChevronRight,
  ArrowUpRight,
  ArrowDownLeft,
  PieChart,
  Target,
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const discoverCategories = [
  { name: "Shares", value: 3, color: "bg-emerald-500/20" },
  { name: "Forex", value: 1, color: "bg-[#222]" },
  { name: "Commodities", value: 69, color: "bg-emerald-500" },
  { name: "Indices", value: 7, color: "bg-[#222]" },
  { name: "Bonds", value: 0, color: "bg-[#222]" },
];

const topTraded = [
  { name: "Gold", symbol: "XAU", value: 85 },
  { name: "Silver", symbol: "XAG", value: 65 },
  { name: "Natural Gas", symbol: "NG", value: 45 },
  { name: "Oil - Crude", symbol: "WTI", value: 35 },
];

const volatileMarkets = [
  { name: "Novonix Limited", price: "0.419", buy: "0.426", chg: "-0.015", chgPct: "-3.46%", color: "text-rose-500" },
  { name: "Encounter Resour...", price: "0.3796", buy: "0.3904", chg: "+0.0050", chgPct: "+1.33%", color: "text-emerald-500" },
  { name: "Carma Limited", price: "1.903", buy: "1.967", chg: "+0.005", chgPct: "+0.26%", color: "text-emerald-500" },
  { name: "Mount Gibson Iron", price: "0.4395", buy: "0.4455", chg: "+0.0050", chgPct: "+1.15%", color: "text-emerald-500" },
];

export default function DiscoverPage() {
  return (
    <AppShell className="p-0">
      <div className="flex flex-col h-screen bg-[#121212] overflow-hidden text-[#e0e0e0]">
        <div className="p-6 border-b border-[#2a2a2a] bg-[#1a1a1a]">
          <h1 className="text-2xl font-black text-white uppercase tracking-tight">Good afternoon, Alex!</h1>
        </div>

        <div className="flex-1 overflow-auto custom-scrollbar p-6">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 max-w-[1600px] mx-auto">
            {/* Most Traded Section */}
            <div className="xl:col-span-2 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-[#1a1a1a] border-[#2a2a2a] p-6">
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Most traded</h3>
                  <div className="flex gap-8">
                    <div className="flex-1 space-y-3">
                      {discoverCategories.map(cat => (
                        <div key={cat.name} className="space-y-1">
                          <div className="flex justify-between text-[10px] font-bold uppercase">
                            <span>{cat.name}</span>
                            <span>{cat.value}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-[#222] rounded-full overflow-hidden">
                            <div className={cn("h-full rounded-full transition-all duration-1000", cat.color)} style={ { width: `${cat.value}%` } } />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {topTraded.map(asset => (
                        <div key={asset.name} className="flex flex-col items-center justify-center p-3 rounded-xl border border-[#2a2a2a] bg-[#121212] aspect-square w-24">
                          <div className="relative w-12 h-12 flex items-center justify-center">
                            <svg className="w-full h-full -rotate-90">
                              <circle cx="24" cy="24" r="20" fill="none" stroke="#222" strokeWidth="2" />
                              <circle cx="24" cy="24" r="20" fill="none" stroke="#F2994A" strokeWidth="2" strokeDasharray={`${asset.value * 1.25} 126`} />
                            </svg>
                            <span className="absolute text-[8px] font-black">{asset.symbol}</span>
                          </div>
                          <span className="text-[9px] font-bold mt-2 uppercase text-muted-foreground">{asset.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                <div className="space-y-6">
                  <Card className="bg-[#1a1a1a] border-[#2a2a2a] p-4">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-[10px] font-bold uppercase tracking-widest">Risers</h3>
                      <span className="text-[9px] font-bold text-muted-foreground uppercase">Daily</span>
                    </div>
                    <div className="space-y-4">
                      {['Snap Inc', 'Pilbara Minerals', 'Woodside Energy'].map((name, i) => (
                        <div key={name} className="flex items-center justify-between group cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center text-[10px] font-bold text-blue-500">{name[0]}</div>
                            <span className="text-xs font-bold group-hover:text-primary transition-colors">{name}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-1 bg-[#222] rounded-full overflow-hidden">
                              <div className="h-full bg-blue-500" style={ { width: `${80 - i * 10}%` } } />
                            </div>
                            <span className="text-[10px] font-bold text-blue-500">0.{6 + i}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                  
                  <Card className="bg-[#1a1a1a] border-[#2a2a2a] p-4">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-[10px] font-bold uppercase tracking-widest">Fallers</h3>
                      <span className="text-[9px] font-bold text-muted-foreground uppercase">Daily</span>
                    </div>
                    <div className="space-y-4">
                      {['Chorus Limited', 'SGH Limited', 'Global Payme...'].map((name, i) => (
                        <div key={name} className="flex items-center justify-between group cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-rose-500/10 flex items-center justify-center text-[10px] font-bold text-rose-500">{name[0]}</div>
                            <span className="text-xs font-bold group-hover:text-primary transition-colors">{name}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-1 bg-[#222] rounded-full overflow-hidden">
                              <div className="h-full bg-rose-500" style={ { width: `${70 - i * 5}%` } } />
                            </div>
                            <span className="text-[10px] font-bold text-rose-500">-0.{9 + i}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>

              {/* Most Volatile Table */}
              <Card className="bg-[#1a1a1a] border-[#2a2a2a]">
                <div className="p-4 border-b border-[#2a2a2a] flex justify-between items-center">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest">Most volatile</h3>
                  <div className="flex items-center gap-2 bg-[#252525] border border-[#333] rounded px-3 py-1 cursor-pointer">
                    <span className="text-[10px] font-bold uppercase">Daily</span>
                    <ChevronRight className="w-3 h-3 rotate-90" />
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[11px]">
                    <thead className="bg-[#1a1a1a] text-muted-foreground font-bold uppercase tracking-tighter border-b border-[#2a2a2a]">
                      <tr>
                        <th className="p-4">Market</th>
                        <th className="p-4">Volatility</th>
                        <th className="p-4">Sell</th>
                        <th className="p-4">Buy</th>
                        <th className="p-4">Chg</th>
                        <th className="p-4">Chg %</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#222]">
                      {volatileMarkets.map((m, i) => (
                        <tr key={i} className="hover:bg-[#1e1e1e] transition-colors group cursor-pointer">
                          <td className="p-4 font-bold">{m.name}</td>
                          <td className="p-4">
                            <div className="w-24 h-6 flex items-end gap-0.5">
                              {[30, 45, 60, 40, 55, 70, 50].map((h, j) => (
                                <div key={j} className="flex-1 bg-primary/20 group-hover:bg-primary/40 transition-colors" style={ { height: `${h}%` } } />
                              ))}
                            </div>
                          </td>
                          <td className="p-4 font-bold">{m.price}</td>
                          <td className="p-4 font-bold">{m.buy}</td>
                          <td className={cn("p-4 font-bold", m.color)}>{m.chg}</td>
                          <td className={cn("p-4 font-bold", m.color)}>{m.chgPct}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>

            {/* News Sidebar */}
            <div className="space-y-6">
              <Card className="bg-[#1a1a1a] border-[#2a2a2a] overflow-hidden">
                <div className="flex border-b border-[#2a2a2a]">
                  <button className="flex-1 p-3 text-[10px] font-black uppercase tracking-widest bg-primary text-black">News</button>
                  <button className="flex-1 p-3 text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-white transition-colors">Learn to trade</button>
                </div>
                <div className="p-6 space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-xl font-black text-white uppercase tracking-tighter">Major news</h2>
                    <ChevronRight className="w-5 h-5 text-primary" />
                  </div>
                  <div className="space-y-6">
                    <div className="space-y-3 cursor-pointer group">
                      <div className="w-full h-40 bg-[#252525] rounded-xl overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                          <span className="text-[9px] font-black uppercase tracking-widest bg-primary text-black px-2 py-0.5 rounded">Breaking</span>
                        </div>
                      </div>
                      <h4 className="text-sm font-bold group-hover:text-primary transition-colors leading-tight">Guinea coup leader Doumbouya wins presidential election, results show</h4>
                      <div className="flex items-center gap-2 text-[9px] font-bold text-muted-foreground uppercase">
                        <Zap className="w-3 h-3 text-primary fill-primary" />
                        <span>22 minutes ago • Reuters News</span>
                      </div>
                    </div>
                    
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex gap-4 cursor-pointer group">
                        <div className="flex-1 space-y-2">
                          <h4 className="text-xs font-bold group-hover:text-primary transition-colors leading-tight">Russia shows off deployment of nuclear-capable Oreshnik missiles...</h4>
                          <div className="flex items-center gap-2 text-[9px] font-bold text-muted-foreground uppercase">
                            <Zap className="w-3 h-3 text-primary fill-primary" />
                            <span>41 minutes ago</span>
                          </div>
                        </div>
                        <div className="w-20 h-16 bg-[#252525] rounded-lg" />
                      </div>
                    ))}
                    
                    <Button variant="outline" className="w-full border-[#2a2a2a] bg-transparent text-[10px] font-black uppercase h-10 tracking-widest hover:bg-[#252525]">Show all</Button>
                  </div>
                </div>
              </Card>

              <Card className="bg-[#1a1a1a] border-[#2a2a2a] p-6 text-center space-y-6">
                <h3 className="text-xl font-black text-white uppercase tracking-tighter text-left">For you</h3>
                <div className="py-12 space-y-4">
                  <div className="w-16 h-16 bg-[#252525] rounded-full flex items-center justify-center mx-auto">
                    <PieChart className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="text-xs text-muted-foreground max-w-[200px] mx-auto leading-relaxed">Your curated feed is currently empty. Let's change that!</p>
                  <Button className="bg-[#F2994A] hover:bg-[#e08a3d] text-black font-black uppercase tracking-widest h-10 px-8 rounded-lg shadow-lg shadow-primary/20">Trade now</Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}