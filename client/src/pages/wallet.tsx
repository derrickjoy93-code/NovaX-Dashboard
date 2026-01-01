import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wallet, ArrowUpRight, ArrowDownLeft, Plus, History, ChevronRight, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

export default function WalletPage() {
  const [hasInvested, setHasInvested] = useState(false);

  // Check if user has invested/purchased crypto
  useEffect(() => {
    const invested = localStorage.getItem('hasInvested') === 'true';
    setHasInvested(invested);
  }, []);

  const handleDeposit = () => {
    localStorage.setItem('hasInvested', 'true');
    setHasInvested(true);
    window.location.reload();
  };

  const transactions = hasInvested ? [
    { id: 1, type: "Deposit", amount: "+$5,000.00", date: "2025-12-28", status: "Completed", icon: ArrowDownLeft, color: "emerald" },
    { id: 2, type: "Withdrawal", amount: "-$1,200.00", date: "2025-12-25", status: "Completed", icon: ArrowUpRight, color: "rose" },
    { id: 3, type: "Deposit", amount: "+$2,500.00", date: "2025-12-20", status: "Completed", icon: ArrowDownLeft, color: "emerald" },
  ] : [];

  const balance = hasInvested ? "124,560.80" : "0.00";
  const tradingPower = hasInvested ? "450,200.00" : "0.00";
  const lockedFunds = hasInvested ? "12,400.00" : "0.00";

  return (
    <AppShell className="overflow-y-auto custom-scrollbar">
      <div className="p-8 space-y-8 max-w-7xl mx-auto animate-in fade-in duration-500">
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-1">
            <h1 className="text-3xl font-display font-black uppercase tracking-tight text-white">Wallet</h1>
            <p className="text-muted-foreground text-sm">Manage your funds and transaction history.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="h-10 bg-[#252525] border-[#333] hover:bg-[#333] text-white font-bold text-xs uppercase tracking-widest px-6 transition-all active:scale-95">
              <ArrowDownLeft className="w-4 h-4 mr-2" /> Withdraw
            </Button>
            <Button 
              onClick={handleDeposit}
              className="h-10 bg-[#F2994A] hover:bg-[#e08a3d] text-black font-black text-xs uppercase tracking-widest px-6 transition-all active:scale-95 shadow-lg shadow-primary/20"
            >
              <ArrowUpRight className="w-4 h-4 mr-2" /> Deposit
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] border-[#F2994A]/20 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Wallet className="w-48 h-48 rotate-12" />
            </div>
            <CardContent className="p-10 relative z-10">
              <div className="flex flex-col gap-8">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-[#F2994A]/10 rounded-2xl text-[#F2994A] border border-[#F2994A]/20">
                    <Wallet className="w-10 h-10" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Available Balance</p>
                    <div className="text-5xl font-black text-white tracking-tighter">${balance}</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 border-t border-[#2a2a2a] pt-8">
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Trading Power</p>
                    <div className="text-2xl font-bold text-white">${tradingPower}</div>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Locked Funds</p>
                    <div className="text-2xl font-bold text-white">${lockedFunds}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1a1a1a] border-[#2a2a2a] shadow-2xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-bold uppercase tracking-widest">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-2">
              <ActionButton label="Transfer between accounts" />
              <ActionButton label="Currency conversion" />
              <ActionButton label="Add payment method" />
              <ActionButton label="View statements" />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-[#F2994A]" />
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Recent Transactions</h2>
          </div>
          
          {transactions.length > 0 ? (
            <div className="grid gap-3">
              {transactions.map((t) => (
                <div key={t.id} className="group flex justify-between items-center p-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl hover:border-[#F2994A]/30 transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "p-2.5 rounded-lg border",
                      t.color === 'emerald' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-rose-500/10 text-rose-500 border-rose-500/20"
                    )}>
                      <t.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-white group-hover:text-[#F2994A] transition-colors">{t.type}</div>
                      <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">{t.date}</div>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-6">
                    <div>
                      <div className={cn("text-lg font-black", t.color === 'emerald' ? "text-emerald-500" : "text-rose-500")}>
                        {t.amount}
                      </div>
                      <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">SUCCESSFUL</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#333] group-hover:text-white transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-20 bg-[#1a1a1a] border border-[#2a2a2a] border-dashed rounded-2xl text-center">
              <div className="w-16 h-16 bg-[#252525] rounded-full flex items-center justify-center mb-4 text-muted-foreground">
                <History className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1">No transactions yet</h3>
              <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                Once you make your first investment or purchase crypto, your transaction history will appear here.
              </p>
              <Button 
                onClick={handleDeposit}
                className="mt-6 bg-[#F2994A] text-black font-black text-xs uppercase tracking-widest px-8"
              >
                Start Investing
              </Button>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}

function ActionButton({ label }: { label: string }) {
  return (
    <button className="w-full text-left p-4 bg-[#252525] hover:bg-[#333] border border-[#333] rounded-xl text-xs font-bold text-white transition-all active:scale-[0.98] flex justify-between items-center group">
      {label}
      <Plus className="w-4 h-4 text-muted-foreground group-hover:text-[#F2994A] transition-colors" />
    </button>
  );
}