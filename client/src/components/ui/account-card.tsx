import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Settings2, Download, Pencil } from "lucide-react";
import { Card } from "@/components/ui/card";

interface AccountMetrics {
  available: number;
  equity: number;
  pl: number;
  margin: number;
}

interface AccountCardProps {
  id: string;
  name: string;
  type: string;
  currency: string;
  status: "Active" | "Inactive";
  metrics: AccountMetrics;
}

export function AccountCard({ name, type, currency, status, metrics }: AccountCardProps) {
  const formatter = new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2
  });

  return (
    <Card className="bg-sidebar-accent/50 border-sidebar-border hover:border-primary/50 transition-colors p-6 group">
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold text-foreground">{name}</h3>
            <span className="text-xs text-muted-foreground uppercase tracking-wider">{currency}</span>
          </div>
          <p className="text-sm text-muted-foreground">{type}</p>
        </div>
        <Badge 
          variant="outline" 
          className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/20 px-3 py-1 uppercase text-xs font-bold"
        >
          {status}
        </Badge>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-8">
        <div>
          <span className="text-xs text-muted-foreground block mb-1">Available</span>
          <span className="text-sm font-medium text-foreground">{formatter.format(metrics.available)}</span>
        </div>
        <div>
          <span className="text-xs text-muted-foreground block mb-1">Equity</span>
          <span className="text-sm font-medium text-foreground">{formatter.format(metrics.equity)}</span>
        </div>
        <div>
          <span className="text-xs text-muted-foreground block mb-1">P&L</span>
          <span className={`text-sm font-medium ${metrics.pl >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
            {formatter.format(metrics.pl)}
          </span>
        </div>
        <div>
          <span className="text-xs text-muted-foreground block mb-1">Margin</span>
          <span className="text-sm font-medium text-foreground">{formatter.format(metrics.margin)}</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button size="icon" variant="outline" className="h-9 w-9 rounded-full bg-background border-border hover:border-primary hover:text-primary transition-all">
          <Download className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="outline" className="h-9 w-9 rounded-full bg-background border-border hover:border-primary hover:text-primary transition-all">
          <Settings2 className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="outline" className="h-9 w-9 rounded-full bg-background border-border hover:border-primary hover:text-primary transition-all">
          <Pencil className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}