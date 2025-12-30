import { AppShell } from "@/components/layout/AppShell";
import { SettingsSidebar } from "@/components/layout/Sidebar";
import { AccountCard } from "@/components/ui/account-card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PlusCircle, X } from "lucide-react";
import { getDashboardData, type UserAccount } from "@/lib/mock-api";
import { useEffect, useState } from "react";
import { Link, useRoute } from "wouter";

export default function SettingsPage() {
  const [accounts, setAccounts] = useState<UserAccount[]>([]);
  const [, params] = useRoute("/settings/:tab");
  const currentTab = params?.tab || "accounts";
  
  useEffect(() => {
    getDashboardData().then(data => {
        setAccounts(data.accounts);
    });
  }, []);

  const renderContent = () => {
    switch (currentTab) {
      case "accounts":
        return (
          <div className="w-full">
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
        );
      case "personal":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-display font-bold">Personal details</h2>
            <div className="grid grid-cols-2 gap-6 bg-sidebar-accent/30 p-6 rounded-lg border border-white/5">
              <div>
                <label className="text-xs text-muted-foreground uppercase mb-1 block">Full Name</label>
                <p className="font-medium text-foreground">Alex Nova</p>
              </div>
              <div>
                <label className="text-xs text-muted-foreground uppercase mb-1 block">Email Address</label>
                <p className="font-medium text-foreground">alex@novax.com</p>
              </div>
              <div>
                <label className="text-xs text-muted-foreground uppercase mb-1 block">Country</label>
                <p className="font-medium text-foreground">United Kingdom</p>
              </div>
              <div>
                <label className="text-xs text-muted-foreground uppercase mb-1 block">Date of Birth</label>
                <p className="font-medium text-foreground">12/05/1992</p>
              </div>
            </div>
            <Button variant="outline">Edit Details</Button>
          </div>
        );
      case "password":
        return (
          <div className="max-w-md space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-display font-bold">Change password</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Current Password</label>
                <input type="password" title="current-password" className="w-full bg-sidebar-accent border border-white/10 rounded-md p-2 h-10 focus:ring-1 focus:ring-primary outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">New Password</label>
                <input type="password" title="new-password" className="w-full bg-sidebar-accent border border-white/10 rounded-md p-2 h-10 focus:ring-1 focus:ring-primary outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Confirm New Password</label>
                <input type="password" title="confirm-password" className="w-full bg-sidebar-accent border border-white/10 rounded-md p-2 h-10 focus:ring-1 focus:ring-primary outline-none" />
              </div>
              <Button className="w-full">Update Password</Button>
            </div>
          </div>
        );
      case "2fa":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-display font-bold">Two-Factor Authentication</h2>
              <span className="text-xs px-2 py-1 bg-destructive/10 text-destructive border border-destructive/20 rounded font-bold uppercase">Unsecured</span>
            </div>
            <div className="bg-sidebar-accent/30 p-8 rounded-lg border border-white/5 text-center">
              <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <X className="w-8 h-8 text-destructive" />
              </div>
              <p className="text-muted-foreground mb-6">2FA adds an extra layer of security to your account. We highly recommend enabling it to protect your funds.</p>
              <Button>Setup 2FA Now</Button>
            </div>
          </div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in">
            <h2 className="text-2xl font-display font-bold mb-2 capitalize">{currentTab.replace('-', ' ')}</h2>
            <p className="text-muted-foreground">This section is currently under development.</p>
          </div>
        );
    }
  };

  return (
    <AppShell>
      <div className="flex h-full bg-black/50 backdrop-blur-sm overflow-hidden">
        <div className="flex-1 flex flex-col h-full md:p-8 overflow-hidden">
             <div className="md:hidden p-4 flex justify-end">
                <Link href="/">
                    <Button size="icon" variant="ghost"><X /></Button>
                </Link>
             </div>

             <div className="flex-1 flex max-w-6xl mx-auto w-full bg-card/50 backdrop-blur-xl border border-white/5 rounded-xl shadow-2xl overflow-hidden">
                <SettingsSidebar />
                <div className="flex-1 flex flex-col bg-background/50 p-8 overflow-y-auto">
                    <div className="flex justify-between items-center mb-8">
                       {renderContent()}
                       <div className="absolute top-12 right-12 md:static">
                          <Link href="/">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                                <X className="h-5 w-5" />
                            </Button>
                          </Link>
                       </div>
                    </div>
                </div>
             </div>
        </div>
      </div>
    </AppShell>
  );
}