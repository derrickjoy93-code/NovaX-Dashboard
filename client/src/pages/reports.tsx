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
  FileText
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

export default function ReportsPage() {
  const [hasInvested, setHasInvested] = useState(false);

  useEffect(() => {
    const invested = localStorage.getItem('hasInvested') === 'true';
    setHasInvested(invested);
  }, []);

  const transactions = hasInvested ? [
    { id: 1, date: "28 Dec 2025", time: "16:57", type: "Set balance", info: "", status: "PROCESSED", result: "+£1,000.00", balance: "£1,000.00" },
  ] : [];

  return (
    <AppShell className="p-0">
      <div className="flex flex-col h-screen bg-[#121212] overflow-hidden text-[#e0e0e0]">
        <div className="flex items-center justify-between p-4 border-b border-[#2a2a2a] bg-[#1a1a1a]">
          <div className="flex items-center gap-2">
            <Button variant="ghost" className="bg-[#252525] text-white rounded-full px-6 h-9 font-bold text-xs uppercase">Transactions</Button>
            <Button variant="ghost" className="text-muted-foreground hover:text-white rounded-full px-6 h-9 font-bold text-xs uppercase">Trades</Button>
            <Button variant="ghost" className="text-muted-foreground hover:text-white rounded-full px-6 h-9 font-bold text-xs uppercase">Orders</Button>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-[#252525] border border-[#333] rounded px-3 py-1.5 cursor-pointer">
              <span className="text-xs font-bold uppercase">Type</span>
              <ChevronRight className="w-3 h-3 rotate-90" />
            </div>
            <div className="flex items-center gap-2 bg-[#252525] border border-[#333] rounded px-3 py-1.5 cursor-pointer">
              <span className="text-xs font-bold uppercase">Status</span>
              <ChevronRight className="w-3 h-3 rotate-90" />
            </div>
            <div className="flex items-center gap-2 bg-[#252525] border border-[#333] rounded px-3 py-1.5 cursor-pointer">
              <span className="text-xs font-bold uppercase">1 Month</span>
              <ChevronRight className="w-3 h-3 rotate-90" />
            </div>
            <Button size="sm" className="bg-[#F2994A] hover:bg-[#e08a3d] text-black font-bold text-xs uppercase px-6 h-9">Send report</Button>
          </div>
        </div>

        <div className="flex-1 overflow-auto custom-scrollbar">
          {transactions.length > 0 ? (
            <table className="w-full text-left text-[11px]">
              <thead className="bg-[#1a1a1a] text-muted-foreground font-bold uppercase tracking-wider sticky top-0 border-b border-[#2a2a2a]">
                <tr>
                  <th className="p-4">Date</th>
                  <th className="p-4">Time</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Info</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Result</th>
                  <th className="p-4 text-right">Balance</th>
                  <th className="p-4 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#222]">
                {transactions.map((t) => (
                  <tr key={t.id} className="hover:bg-[#1e1e1e] transition-colors group">
                    <td className="p-4 font-bold">{t.date}</td>
                    <td className="p-4 text-muted-foreground">{t.time}</td>
                    <td className="p-4 font-bold">{t.type}</td>
                    <td className="p-4">{t.info}</td>
                    <td className="p-4 text-[10px] font-black uppercase tracking-widest">{t.status}</td>
                    <td className="p-4 text-right font-black text-blue-500">{t.result}</td>
                    <td className="p-4 text-right font-black">{t.balance}</td>
                    <td className="p-4 text-center opacity-0 group-hover:opacity-100"><History className="w-4 h-4 text-muted-foreground cursor-pointer hover:text-white" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="flex flex-col items-center justify-center h-[calc(100vh-120px)] text-center p-8">
              <div className="w-20 h-20 bg-[#1a1a1a] rounded-full flex items-center justify-center mb-6 text-muted-foreground border border-[#2a2a2a] border-dashed">
                <FileText className="w-10 h-10" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2 font-display">No reports available</h2>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                Your transaction and trade history will be generated here once you start trading or deposit funds into your account.
              </p>
              <Button 
                onClick={() => {
                  localStorage.setItem('hasInvested', 'true');
                  window.location.reload();
                }}
                className="mt-8 bg-[#F2994A] text-black font-black text-xs uppercase tracking-widest px-10 h-12"
              >
                Go to Markets
              </Button>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}