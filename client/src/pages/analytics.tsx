import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Forex", value: 45 },
  { name: "Crypto", value: 25 },
  { name: "Stocks", value: 20 },
  { name: "Indices", value: 10 },
];

export default function AnalyticsPage() {
  return (
    <AppShell>
      <div className="space-y-6 animate-in fade-in">
        <h1 className="text-3xl font-display font-bold">Analytics</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-sidebar-accent/5">
            <CardHeader>
              <CardTitle>Asset Allocation</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip 
                    contentStyle={ { backgroundColor: '#111', border: '1px solid #333' } }
                    itemStyle={ { color: '#F2994A' } }
                  />
                  <Bar dataKey="value" fill="#F2994A" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card className="bg-sidebar-accent/5">
            <CardHeader>
              <CardTitle>Trading Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-sidebar-accent/10 rounded-lg">
                <span className="text-muted-foreground">Win Rate</span>
                <span className="font-bold text-emerald-500">68%</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-sidebar-accent/10 rounded-lg">
                <span className="text-muted-foreground">Profit Factor</span>
                <span className="font-bold">2.4</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-sidebar-accent/10 rounded-lg">
                <span className="text-muted-foreground">Avg Trade Duration</span>
                <span className="font-bold">4.2h</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}