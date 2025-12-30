import { AppShell } from "@/components/layout/AppShell";
import { SettingsSidebar } from "@/components/layout/Sidebar";
import { AccountCard } from "@/components/ui/account-card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { 
  PlusCircle, 
  X, 
  Smartphone, 
  Globe, 
  Trash2, 
  QrCode, 
  Copy, 
  CheckCircle2, 
  ArrowLeft,
  Shield,
  Monitor,
  Laptop
} from "lucide-react";
import { getDashboardData, type UserAccount } from "@/lib/mock-api";
import { useEffect, useState } from "react";
import { Link, useRoute, useLocation } from "wouter";

export default function SettingsPage() {
  const [accounts, setAccounts] = useState<UserAccount[]>([]);
  const [location, setLocation] = useLocation();
  const [, params] = useRoute("/settings/:tab");
  const currentTab = params?.tab || "accounts";
  
  // 2FA Flow State
  const [show2FASetup, setShow2FASetup] = useState(false);
  const [setupStep, setSetupStep] = useState(1);
  const [otp, setOtp] = useState("");
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);

  useEffect(() => {
    getDashboardData().then(data => {
        setAccounts(data.accounts);
    });
  }, []);

  const handle2FASetup = () => {
    setShow2FASetup(true);
    setSetupStep(1);
  };

  const render2FASetup = () => {
    switch (setupStep) {
      case 1:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="flex items-center gap-4 mb-8">
              <Button variant="ghost" size="icon" onClick={() => setShow2FASetup(false)}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <h2 className="text-2xl font-display font-bold">Setup Authenticator</h2>
            </div>
            <div className="bg-white p-4 rounded-xl w-48 h-48 mx-auto flex items-center justify-center border-4 border-primary/20">
               <QrCode className="w-40 h-40 text-black" />
            </div>
            <div className="space-y-4 text-center">
              <p className="text-muted-foreground">Scan this QR code with your authenticator app (Google Authenticator, Authy, etc.)</p>
              <div className="bg-sidebar-accent p-3 rounded-lg flex items-center justify-between group cursor-pointer hover:bg-sidebar-accent/80 transition-colors">
                <code className="text-sm font-mono text-primary">JBSW Y3DP EBLA K3PE</code>
                <Copy className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
              </div>
            </div>
            <Button className="w-full" onClick={() => setSetupStep(2)}>Next Step</Button>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="flex items-center gap-4 mb-8">
              <Button variant="ghost" size="icon" onClick={() => setSetupStep(1)}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <h2 className="text-2xl font-display font-bold">Verify Code</h2>
            </div>
            <div className="space-y-4">
              <p className="text-muted-foreground text-center">Enter the 6-digit code from your app</p>
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="w-12 h-14 bg-sidebar-accent border border-white/10 rounded-lg flex items-center justify-center text-xl font-bold font-mono">
                    {otp[i-1] || ""}
                  </div>
                ))}
              </div>
              <input 
                autoFocus
                type="text" 
                maxLength={6}
                value={otp}
                onChange={(e) => {
                  setOtp(e.target.value);
                  if (e.target.value.length === 6) {
                    setTimeout(() => setSetupStep(3), 500);
                  }
                }}
                className="opacity-0 absolute inset-0 pointer-events-none"
              />
            </div>
            <Button variant="ghost" className="w-full text-muted-foreground" onClick={() => setOtp("")}>Clear</Button>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6 text-center animate-in zoom-in-95 duration-500">
            <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/30">
              <CheckCircle2 className="w-10 h-10 text-emerald-500" />
            </div>
            <h2 className="text-3xl font-display font-bold">2FA Enabled!</h2>
            <p className="text-muted-foreground">Your account is now protected with two-factor authentication.</p>
            <div className="bg-sidebar-accent/50 p-6 rounded-xl border border-white/5 space-y-4">
              <p className="text-xs uppercase font-bold text-muted-foreground tracking-widest">Recovery Codes</p>
              <div className="grid grid-cols-2 gap-2 text-sm font-mono text-primary">
                <div>XXXX-XXXX</div>
                <div>YYYY-YYYY</div>
                <div>ZZZZ-ZZZZ</div>
                <div>AAAA-AAAA</div>
              </div>
              <Button variant="outline" size="sm" className="w-full"><Download className="w-4 h-4 mr-2" /> Download Codes</Button>
            </div>
            <Button className="w-full" onClick={() => {
              setIs2FAEnabled(true);
              setShow2FASetup(false);
            }}>Done</Button>
          </div>
        );
    }
  };

  const renderContent = () => {
    switch (currentTab) {
      case "accounts":
        return (
          <div className="w-full">
            <Tabs defaultValue="demo" className="w-full">
              <div className="flex justify-between items-center mb-8">
                <TabsList className="bg-sidebar-accent border border-white/5 p-1 h-11">
                  <TabsTrigger value="live" className="data-[state=active]:bg-background data-[state=active]:text-foreground text-muted-foreground px-6 py-2 rounded-sm transition-all">Live accounts</TabsTrigger>
                  <TabsTrigger value="demo" className="data-[state=active]:bg-background data-[state=active]:text-foreground text-muted-foreground px-6 py-2 rounded-sm transition-all">Demo accounts</TabsTrigger>
                </TabsList>
              </div>
              <TabsContent value="demo" className="mt-0 space-y-6 animate-in slide-in-from-right-4 duration-300">
                {accounts.filter(a => a.isDemo).map((account) => (
                  <AccountCard key={account.id} id={account.id} name={account.name} type={account.type} currency={account.currency} status={account.status} metrics={account.metrics} />
                ))}
                <Button variant="outline" className="w-full py-8 border-dashed border-white/10 hover:border-primary/50 hover:bg-primary/5 text-muted-foreground hover:text-primary transition-all group">
                  <PlusCircle className="mr-2 h-5 w-5 group-hover:scale-110" /> Add Demo account
                </Button>
              </TabsContent>
              <TabsContent value="live" className="mt-0 animate-in slide-in-from-right-4 duration-300">
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <h3 className="text-lg font-medium mb-2">No live accounts yet</h3>
                  <p className="text-muted-foreground mb-6 max-w-sm">Ready to start trading with real money? Create your first live account in minutes.</p>
                  <Button>Create Live Account</Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        );
      case "devices":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-display font-bold">Device activity</h2>
            <div className="space-y-4">
              {[
                { name: "Chrome on macOS", location: "London, UK", ip: "192.168.1.1", active: "Currently active", icon: Laptop },
                { name: "NovaX iOS App", location: "London, UK", ip: "192.168.1.45", active: "2 hours ago", icon: Smartphone },
                { name: "Firefox on Windows", location: "Paris, FR", ip: "84.23.1.12", active: "Yesterday", icon: Monitor },
              ].map((device, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-sidebar-accent/30 border border-white/5 rounded-xl hover:bg-sidebar-accent/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-sidebar-accent rounded-lg text-primary">
                      <device.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium">{device.name}</h4>
                      <p className="text-xs text-muted-foreground">{device.location} • {device.ip}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-[10px] uppercase font-bold ${device.active.includes('active') ? 'text-emerald-500' : 'text-muted-foreground'}`}>
                      {device.active}
                    </span>
                    {!device.active.includes('active') && (
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full text-destructive">Log out of all other sessions</Button>
          </div>
        );
      case "notifications":
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-display font-bold">Notifications</h2>
            <div className="space-y-6">
              {[
                { title: "Price Alerts", desc: "Receive notifications when your price targets are hit", email: true, push: true },
                { title: "Security Alerts", desc: "Get notified about login attempts and security changes", email: true, push: true },
                { title: "Account Activity", desc: "Withdrawals, deposits, and margin calls", email: true, push: false },
                { title: "Platform Updates", desc: "News about new features and maintenance", email: false, push: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between py-4 border-b border-white/5 last:border-0">
                  <div className="max-w-md">
                    <h4 className="font-medium mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                  <div className="flex gap-8">
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-[10px] text-muted-foreground uppercase font-bold">Email</span>
                      <Switch defaultChecked={item.email} />
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-[10px] text-muted-foreground uppercase font-bold">In-App</span>
                      <Switch defaultChecked={item.push} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "platform":
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-display font-bold">Platform settings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Appearance</label>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1 bg-background border-primary">Dark</Button>
                    <Button variant="outline" className="flex-1 bg-white text-black hover:bg-white/90 border-transparent">Light</Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Language</label>
                  <select title="language" className="w-full bg-sidebar-accent border border-white/10 rounded-lg p-2.5 outline-none focus:ring-1 focus:ring-primary">
                    <option>English (UK)</option>
                    <option>English (US)</option>
                    <option>Deutsch</option>
                    <option>Español</option>
                  </select>
                </div>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Timezone</label>
                  <select title="timezone" className="w-full bg-sidebar-accent border border-white/10 rounded-lg p-2.5 outline-none focus:ring-1 focus:ring-primary">
                    <option>(UTC+00:00) London</option>
                    <option>(UTC-05:00) New York</option>
                    <option>(UTC+01:00) Berlin</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Currency Display</label>
                  <select title="currency" className="w-full bg-sidebar-accent border border-white/10 rounded-lg p-2.5 outline-none focus:ring-1 focus:ring-primary">
                    <option>GBP (£)</option>
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                  </select>
                </div>
              </div>
            </div>
            <Button className="px-12">Save Settings</Button>
          </div>
        );
      case "2fa":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            {show2FASetup ? (
              render2FASetup()
            ) : (
              <>
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-display font-bold">Two-Factor Authentication</h2>
                  <span className={`text-xs px-2 py-1 border rounded font-bold uppercase ${is2FAEnabled ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-destructive/10 text-destructive border-destructive/20'}`}>
                    {is2FAEnabled ? 'Secured' : 'Unsecured'}
                  </span>
                </div>
                <div className="bg-sidebar-accent/30 p-8 rounded-xl border border-white/5 text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${is2FAEnabled ? 'bg-emerald-500/10' : 'bg-destructive/10'}`}>
                    {is2FAEnabled ? <Shield className="w-8 h-8 text-emerald-500" /> : <X className="w-8 h-8 text-destructive" />}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{is2FAEnabled ? 'Protected' : 'Your account is at risk'}</h3>
                  <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
                    {is2FAEnabled 
                      ? 'Two-factor authentication is active on your account using Google Authenticator.' 
                      : '2FA adds an extra layer of security to your account. We highly recommend enabling it to protect your funds.'}
                  </p>
                  <Button 
                    className={is2FAEnabled ? "bg-sidebar-accent hover:bg-sidebar-accent/80" : "bg-primary hover:bg-primary/90"}
                    onClick={is2FAEnabled ? () => setIs2FAEnabled(false) : handle2FASetup}
                  >
                    {is2FAEnabled ? 'Disable 2FA' : 'Setup 2FA Now'}
                  </Button>
                </div>
              </>
            )}
          </div>
        );
      case "personal":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-display font-bold">Personal details</h2>
            <div className="grid grid-cols-2 gap-6 bg-sidebar-accent/30 p-6 rounded-lg border border-white/5">
              <div><label className="text-xs text-muted-foreground uppercase mb-1 block">Full Name</label><p className="font-medium">Alex Nova</p></div>
              <div><label className="text-xs text-muted-foreground uppercase mb-1 block">Email Address</label><p className="font-medium">alex@novax.com</p></div>
              <div><label className="text-xs text-muted-foreground uppercase mb-1 block">Country</label><p className="font-medium">United Kingdom</p></div>
              <div><label className="text-xs text-muted-foreground uppercase mb-1 block">Date of Birth</label><p className="font-medium">12/05/1992</p></div>
            </div>
            <Button variant="outline">Edit Details</Button>
          </div>
        );
      case "password":
        return (
          <div className="max-w-md space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-display font-bold">Change password</h2>
            <div className="space-y-4">
              <div className="space-y-2"><label className="text-sm text-muted-foreground">Current Password</label><input type="password" title="curr" className="w-full bg-sidebar-accent border border-white/10 rounded-md p-2 h-10 outline-none focus:ring-1 focus:ring-primary" /></div>
              <div className="space-y-2"><label className="text-sm text-muted-foreground">New Password</label><input type="password" title="new" className="w-full bg-sidebar-accent border border-white/10 rounded-md p-2 h-10 outline-none focus:ring-1 focus:ring-primary" /></div>
              <div className="space-y-2"><label className="text-sm text-muted-foreground">Confirm New Password</label><input type="password" title="conf" className="w-full bg-sidebar-accent border border-white/10 rounded-md p-2 h-10 outline-none focus:ring-1 focus:ring-primary" /></div>
              <Button className="w-full">Update Password</Button>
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
             <div className="flex-1 flex max-w-6xl mx-auto w-full bg-card/50 backdrop-blur-xl border border-white/5 rounded-xl shadow-2xl overflow-hidden relative">
                <SettingsSidebar />
                <div className="flex-1 flex flex-col bg-background/50 p-8 overflow-y-auto">
                    <div className="relative h-full">
                       {renderContent()}
                       <div className="absolute top-0 right-0">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={() => setLocation("/")}>
                              <X className="h-5 w-5" />
                          </Button>
                       </div>
                    </div>
                </div>
             </div>
        </div>
      </div>
    </AppShell>
  );
}