import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wallet, ArrowUpRight, ArrowDownLeft, Plus } from "lucide-react";

const transactions = [
  { id: 1, type: "Deposit", amount: "+$5,000.00", date: "2025-12-28", status: "Completed" },
  { id: 2, type: "Withdrawal", amount: "-$1,200.00", date: "2025-12-25", status: "Completed" },
  { id: 3, type: "Deposit", amount: "+$2,500.00", date: "2025-12-20", status: "Completed" },
];

export default function WalletPage() {
  return (
    <AppShell>
      <div className="space-y-6 animate-in fade-in">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-display font-bold">Wallet</h1>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2"><ArrowDownLeft className="w-4 h-4" /> Withdraw</Button>
            <Button className="gap-2"><ArrowUpRight className="w-4 h-4" /> Deposit</Button>
          </div>
        </div>
        <Card className="bg-sidebar-accent border-primary/20 shadow-xl shadow-primary/5">
          <CardContent className="p-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-primary/10 rounded-full text-primary">
                <Wallet className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground uppercase tracking-widest">Total Balance</p>
                <div className="text-4xl font-black">$124,560.80</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-sidebar-accent/5">
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {transactions.map((t) => (
                <div key={t.id} className="flex justify-between items-center p-4 bg-sidebar-accent/10 rounded-xl">
                  <div>
                    <div className="font-bold">{t.type}</div>
                    <div className="text-xs text-muted-foreground">{t.date}</div>
                  </div>
                  <div className="text-right">
                    <div className={cn("font-bold", t.amount.startsWith('+') ? "text-emerald-500" : "text-destructive")}>
                      {t.amount}
                    </div>
                    <div className="text-[10px] text-muted-foreground uppercase tracking-widest">{t.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
import { cn } from "@/lib/utils";