import { Sidebar } from "./Sidebar";
import { cn } from "@/lib/utils";
import { 
  ChevronDown, 
  Mail, 
  PieChart, 
  HelpCircle,
  Moon,
  Sun
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface AppShellProps {
  children: React.ReactNode;
  className?: string;
}

export function AppShell({ children, className }: AppShellProps) {
  return (
    <div className="flex h-screen w-full bg-[#121212] font-sans selection:bg-primary/30 text-[#e0e0e0]">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0">
        {/* Global Top Bar */}
        <header className="h-14 flex items-center justify-between px-4 border-b border-[#2a2a2a] bg-[#1a1a1a] z-40">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-black tracking-tighter uppercase text-white font-display">
              NOVAX<span className="text-[#F2994A]">.CAPITAL</span>
            </h1>
            <div className="h-6 w-px bg-[#333]" />
            <div className="flex items-center gap-2 bg-[#252525] p-1 rounded-full border border-[#333]">
              <div className="bg-[#F2994A] p-1 rounded-full shadow-lg shadow-primary/20"><Moon className="h-3 w-3 text-black" /></div>
              <div className="p-1 rounded-full hover:bg-[#333] transition-colors"><Sun className="h-3 w-3 text-muted-foreground" /></div>
            </div>
            <div className="flex items-center gap-4 text-[#888]">
              <Mail className="h-4 w-4 cursor-pointer hover:text-white" />
              <PieChart className="h-4 w-4 cursor-pointer hover:text-white" />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-8">
              <StatItem label="Available" value="$1,000.00" />
              <StatItem label="Equity" value="$1,000.00" />
              <StatItem label="Funds" value="$1,000.00" />
              <div className="flex flex-col items-end">
                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">P&L</span>
                <span className="text-xs font-black text-emerald-500">$0</span>
              </div>
              <StatItem label="Margin" value="$0" />
            </div>
            
            <div className="h-6 w-px bg-[#333]" />
            
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#252525] rounded border border-[#333] cursor-pointer hover:bg-[#333] transition-colors">
              <span className="text-xs font-bold">GBP</span>
              <ChevronDown className="h-3 w-3" />
            </div>

            <div className="flex items-center bg-[#252525] p-1 rounded border border-[#333]">
              <Button size="sm" className="h-7 bg-[#F2994A] text-black font-black text-[10px] px-4 uppercase hover:bg-primary/90 border-none">Demo</Button>
              <Button size="sm" variant="ghost" className="h-7 text-muted-foreground font-bold text-[10px] px-4 uppercase hover:bg-[#333]">Live</Button>
            </div>
          </div>
        </header>

        <main className={cn("flex-1 overflow-hidden", className)}>
          {children}
        </main>
      </div>
    </div>
  );
}

function StatItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex flex-col items-end">
      <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest leading-tight">{label}</span>
      <span className="text-xs font-black text-white">{value}</span>
    </div>
  );
}