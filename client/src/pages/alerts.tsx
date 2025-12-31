import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/button";
import { 
  Bell, 
  ChevronRight, 
  Search,
  Plus
} from "lucide-react";

export default function AlertsPage() {
  return (
    <AppShell className="p-0">
      <div className="flex flex-col h-screen bg-[#121212] overflow-hidden text-[#e0e0e0] items-center justify-center p-8 text-center space-y-6">
        <div className="w-20 h-20 bg-[#1a1a1a] rounded-full flex items-center justify-center shadow-2xl border border-[#2a2a2a]">
          <Bell className="w-10 h-10 text-muted-foreground" />
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-white uppercase tracking-tight">Stay in the loop</h2>
          <p className="text-muted-foreground text-sm max-w-xs mx-auto">
            Get notified when a market hits your price
          </p>
        </div>

        <Button className="bg-[#F2994A] hover:bg-[#e08a3d] text-black font-black uppercase tracking-widest h-12 px-10 rounded-xl transition-all active:scale-95 shadow-lg shadow-primary/20">
          Set alert now
        </Button>
      </div>
    </AppShell>
  );
}