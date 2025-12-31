import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/button";
import { 
  Filter, 
  ChevronRight, 
  History,
  Info
} from "lucide-react";
import { useState } from "react";

const calendarEvents = [
  { time: "13:00", event: "FOMC Minutes", impact: 3, actual: "", forecast: "", prior: "", country: "US" },
  { time: "15:30", event: "API Weekly Crude Oil Stock", impact: 2, actual: "1.7M", forecast: "", prior: "2.4M", country: "US" },
  { time: "16:00", event: "New Year's Eve", impact: 0, actual: "All Day", forecast: "", prior: "", country: "US" },
  { time: "19:30", event: "NBS Manufacturing PMI", impact: 3, actual: "", forecast: "49.2", prior: "49.2", country: "CN" },
];

export default function CalendarPage() {
  const [showDisclaimer, setShowDisclaimer] = useState(true);

  return (
    <AppShell className="p-0">
      <div className="flex h-screen bg-[#121212] overflow-hidden text-[#e0e0e0]">
        {/* Left Filters */}
        <div className="w-64 border-r border-[#2a2a2a] bg-[#1a1a1a] flex flex-col p-6 space-y-8">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Filters</h3>
          
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-primary">Impact</h4>
            <div className="space-y-3">
              {['All', 'Low', 'Medium', 'High', 'None'].map(level => (
                <div key={level} className="flex items-center justify-between group cursor-pointer">
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-white">{level}</span>
                  <div className="w-4 h-4 rounded-sm border border-[#333] group-hover:border-primary transition-colors" />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-primary">Region</h4>
            <div className="space-y-3">
              {['All', 'Australia', 'Canada', 'China', 'Eurozone', 'Germany'].map(region => (
                <div key={region} className="flex items-center justify-between group cursor-pointer">
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-white">{region}</span>
                  <div className="w-4 h-4 rounded-sm border border-[#333] group-hover:border-primary transition-colors" />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-auto space-y-3">
            <Button className="w-full bg-[#F2994A] hover:bg-[#e08a3d] text-black font-bold uppercase text-xs h-10">Apply</Button>
            <Button variant="ghost" className="w-full text-muted-foreground hover:text-white text-xs font-bold uppercase">Reset filters</Button>
          </div>
        </div>

        {/* Main Calendar Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex items-center gap-2 p-4 border-b border-[#2a2a2a] bg-[#1a1a1a]">
            <Button variant="ghost" className="bg-[#252525] text-white rounded-full px-6 h-9 font-bold text-xs uppercase">This week</Button>
            <Button variant="ghost" className="text-muted-foreground hover:text-white rounded-full px-6 h-9 font-bold text-xs uppercase">This month</Button>
            <Button variant="ghost" className="text-muted-foreground hover:text-white rounded-full px-6 h-9 font-bold text-xs uppercase">Next week</Button>
            <div className="flex items-center gap-2 bg-[#252525] border border-[#333] rounded px-3 py-1.5 cursor-pointer ml-auto">
              <span className="text-xs font-bold uppercase">Custom</span>
              <ChevronRight className="w-3 h-3 rotate-90" />
            </div>
          </div>

          <div className="flex-1 overflow-auto custom-scrollbar p-6">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-white uppercase tracking-tight">Tuesday, December 30</h2>
                <div className="space-y-1">
                  {calendarEvents.map((ev, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 hover:bg-[#1e1e1e] transition-colors rounded-lg group">
                      <span className="w-12 text-sm font-bold text-muted-foreground">{ev.time}</span>
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-6 h-4 bg-sidebar-accent rounded-sm" />
                        <span className="text-sm font-bold text-white group-hover:text-primary transition-colors">{ev.event}</span>
                      </div>
                      <div className="flex gap-0.5">
                        {[1, 2, 3].map(bar => (
                          <div key={bar} className={cn("w-3 h-1.5 rounded-full", bar <= ev.impact ? "bg-primary" : "bg-[#333]")} />
                        ))}
                      </div>
                      <div className="w-20 text-right text-sm font-black text-white">{ev.actual}</div>
                      <div className="w-20 text-right text-sm font-bold text-muted-foreground">{ev.forecast}</div>
                      <div className="w-20 text-right text-sm font-bold text-muted-foreground">{ev.prior}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showDisclaimer && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] w-full max-w-md rounded-2xl p-8 shadow-2xl animate-in zoom-in-95 duration-300 relative">
            <button 
              onClick={() => setShowDisclaimer(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-white transition-colors"
            >
              <History className="w-5 h-5 rotate-45" />
            </button>
            <h2 className="text-xl font-black text-white text-center mb-6 uppercase tracking-tight">Disclaimer</h2>
            <p className="text-sm text-muted-foreground text-center leading-relaxed mb-8">
              Economic calendar data is not tailored to your financial circumstances, and doesn't constitute investment advice or a personal recommendation. We are not liable for any losses on trades made using this data. Past performance does not guarantee future results.
            </p>
            <Button 
              onClick={() => setShowDisclaimer(false)}
              className="w-full bg-[#F2994A] hover:bg-[#e08a3d] text-black font-black uppercase tracking-widest h-12 rounded-xl transition-all active:scale-95"
            >
              OK
            </Button>
          </div>
        </div>
      )}
    </AppShell>
  );
}

import { cn } from "@/lib/utils";