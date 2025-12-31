import { useState, useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { cn } from "@/lib/utils";
import { 
  ChevronDown, 
  Mail, 
  PieChart, 
  Moon,
  Sun,
  X,
  MoreVertical,
  Paperclip,
  Send,
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface AppShellProps {
  children: React.ReactNode;
  className?: string;
}

export function AppShell({ children, className }: AppShellProps) {
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Listen for custom chat event from sidebar
  useEffect(() => {
    const handleOpenChat = () => setIsChatOpen(true);
    window.addEventListener('open-nova-chat', handleOpenChat);
    return () => window.removeEventListener('open-nova-chat', handleOpenChat);
  }, []);

  return (
    <div className="flex h-screen w-full bg-[#121212] font-sans selection:bg-primary/30 text-[#e0e0e0] overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 relative">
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

        {/* Live Chat Popup */}
        {isChatOpen && (
          <div className="absolute left-4 bottom-4 w-[320px] h-[500px] bg-white rounded-xl shadow-2xl flex flex-col overflow-hidden z-[100] animate-in slide-in-from-bottom-4 duration-300">
            {/* Chat Header */}
            <div className="bg-[#B8860B] p-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center font-black text-xs">
                  N
                </div>
                <span className="font-bold text-sm tracking-tight">NovaX.Capital</span>
              </div>
              <div className="flex items-center gap-2">
                <MoreVertical className="w-4 h-4 cursor-pointer opacity-80 hover:opacity-100" />
                <X 
                  className="w-4 h-4 cursor-pointer opacity-80 hover:opacity-100" 
                  onClick={() => setIsChatOpen(false)}
                />
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 bg-[#f8f9fa] p-4 flex flex-col gap-6 overflow-y-auto">
              <div className="text-center">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">11:22 AM</span>
              </div>

              <div className="flex items-start gap-2">
                <div className="w-8 h-8 rounded-lg bg-black shrink-0 flex items-center justify-center text-[10px] font-black text-white">N</div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-muted-foreground ml-1">NovaX.Capital Bot</span>
                  <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-black/5 text-xs text-black leading-relaxed max-w-[220px]">
                    Hi! Welcome to <span className="font-bold underline decoration-primary cursor-pointer flex items-center gap-0.5 inline-flex">NovaX.Capital <ExternalLink className="w-2.5 h-2.5" /></span> Customer Support! 👋 Feel free to ask me a question.
                  </div>
                  <span className="text-[9px] text-muted-foreground ml-1">Just now</span>
                </div>
              </div>
            </div>

            {/* Chat Input */}
            <div className="p-4 bg-white border-t border-black/5">
              <div className="flex items-center gap-2 bg-white border border-[#2a2a2a]/20 rounded-full px-3 py-1 focus-within:border-[#B8860B] transition-colors">
                <Paperclip className="w-4 h-4 text-muted-foreground cursor-pointer hover:text-black" />
                <input 
                  placeholder="Type a message" 
                  className="flex-1 bg-transparent border-none text-xs h-8 outline-none text-black placeholder:text-muted-foreground"
                />
              </div>
            </div>
          </div>
        )}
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