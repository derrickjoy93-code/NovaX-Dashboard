import { AppShell } from "@/components/layout/AppShell";
import { SettingsSidebar } from "@/components/layout/Sidebar";
import { AccountCard } from "@/components/ui/account-card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PlusCircle, X } from "lucide-react";
import { getDashboardData, type UserAccount } from "@/lib/mock-api";
import { useEffect, useState } from "react";
import { Link } from "wouter";

export default function SettingsPage() {
  const [accounts, setAccounts] = useState<UserAccount[]>([]);
  
  useEffect(() => {
    getDashboardData().then(data => {
        setAccounts(data.accounts);
    });
  }, []);

  return (
    <AppShell>
      <div className="flex h-full bg-black/50 backdrop-blur-sm">
        {/* Modal-like Container */}
        <div className="flex-1 flex flex-col h-full md:p-8 overflow-hidden">
             {/* Back Button / Close for Mobile */}
             <div className="md:hidden p-4 flex justify-end">
                <Link href="/">
                    <Button size="icon" variant="ghost"><X /></Button>
                </Link>
             </div>

             <div className="flex-1 flex max-w-6xl mx-auto w-full bg-card/50 backdrop-blur-xl border border-white/5 rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">
                {/* Left Settings Sidebar */}
                <SettingsSidebar />

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col bg-background/50 p-8 overflow-y-auto">
                    
                    <div className="flex justify-between items-center mb-8">
                       <Tabs defaultValue="demo" className="w-full">
                          <div className="flex justify-between items-center mb-8">
                            <TabsList className="bg-sidebar-accent border border-white/5 p-1 h-11">
                                <TabsTrigger 
                                    value="live"
                                    className="data-[state=active]:bg-background data-[state=active]:text-foreground text-muted-foreground px-6 py-2 rounded-sm transition-all"
                                >
                                    Live accounts
                                </TabsTrigger>
                                <TabsTrigger 
                                    value="demo"
                                    className="data-[state=active]:bg-background data-[state=active]:text-foreground text-muted-foreground px-6 py-2 rounded-sm transition-all"
                                >
                                    Demo accounts
                                </TabsTrigger>
                            </TabsList>
                            
                            <div className="flex items-center gap-2">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                                    <X className="h-5 w-5" />
                                </Button>
                            </div>
                          </div>

                          <TabsContent value="demo" className="mt-0 space-y-6 animate-in slide-in-from-right-4 duration-300 fade-in">
                                {accounts.filter(a => a.isDemo).map((account) => (
                                    <AccountCard 
                                        key={account.id}
                                        id={account.id}
                                        name={account.name}
                                        type={account.type}
                                        currency={account.currency}
                                        status={account.status}
                                        metrics={account.metrics}
                                    />
                                ))}

                                <Button 
                                    variant="outline" 
                                    className="w-full py-8 border-dashed border-white/10 hover:border-primary/50 hover:bg-primary/5 text-muted-foreground hover:text-primary transition-all group"
                                >
                                    <PlusCircle className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                                    Add Demo account
                                </Button>
                          </TabsContent>
                          
                          <TabsContent value="live" className="mt-0 animate-in slide-in-from-right-4 duration-300 fade-in">
                             <div className="flex flex-col items-center justify-center py-20 text-center">
                                <h3 className="text-lg font-medium mb-2">No live accounts yet</h3>
                                <p className="text-muted-foreground mb-6 max-w-sm">Ready to start trading with real money? Create your first live account in minutes.</p>
                                <Button>Create Live Account</Button>
                             </div>
                          </TabsContent>
                       </Tabs>
                    </div>
                </div>
             </div>
        </div>
      </div>
    </AppShell>
  );
}