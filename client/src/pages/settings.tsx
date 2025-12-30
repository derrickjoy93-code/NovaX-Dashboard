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
  Laptop,
  Search,
  Download,
  Calendar,
  Filter,
  History,
  ShieldAlert,
  BellRing,
  VolumeX,
  User,
  Eye,
  Languages,
  Database
} from "lucide-react";
import { getDashboardData, type UserAccount } from "@/lib/mock-api";
import { useEffect, useState } from "react";
import { Link, useRoute, useLocation } from "wouter";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export default function SettingsPage() {
  const [accounts, setAccounts] = useState<UserAccount[]>([]);
  const [location, setLocation] = useLocation();
  const [, params] = useRoute("/settings/:tab");
  const currentTab = params?.tab || "accounts";
  
  // Persistence using LocalStorage
  const [is2FAEnabled, setIs2FAEnabled] = useState(() => localStorage.getItem("nova_2fa") === "true");
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem("nova_notifications");
    return saved ? JSON.parse(saved) : {
      price: { email: true, push: true, sms: false },
      security: { email: true, push: true, sms: true },
      updates: { email: false, push: true, sms: false }
    };
  });

  const [platformSettings, setPlatformSettings] = useState(() => {
    const saved = localStorage.getItem("nova_platform");
    return saved ? JSON.parse(saved) : { theme: "dark", lang: "en", timezone: "utc", currency: "gbp" };
  });

  // UI States
  const [show2FASetup, setShow2FASetup] = useState(false);
  const [setupStep, setSetupStep] = useState(1);
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    getDashboardData().then(data => setAccounts(data.accounts));
  }, []);

  const saveSettings = (key: string, data: any) => {
    setIsLoading(true);
    setTimeout(() => {
      localStorage.setItem(key, typeof data === 'string' ? data : JSON.stringify(data));
      setIsLoading(false);
      toast.success("Settings saved successfully");
    }, 800);
  };

  const render2FASetup = () => {
    switch (setupStep) {
      case 1:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="flex items-center gap-4 mb-8">
              <Button variant="ghost" size="icon" onClick={() => setShow2FASetup(false)}><ArrowLeft className="w-5 h-5" /></Button>
              <h2 className="text-2xl font-display font-bold">Setup Authenticator</h2>
            </div>
            <div className="bg-white p-4 rounded-xl w-48 h-48 mx-auto flex items-center justify-center border-4 border-primary/20"><QrCode className="w-40 h-40 text-black" /></div>
            <div className="space-y-4 text-center">
              <p className="text-muted-foreground">Scan QR or enter code manually</p>
              <div className="bg-sidebar-accent p-3 rounded-lg flex items-center justify-between group cursor-pointer hover:bg-sidebar-accent/80 transition-colors" onClick={() => {navigator.clipboard.writeText("JBSW Y3DP EBLA K3PE"); toast.info("Copied to clipboard")}}>
                <code className="text-sm font-mono text-primary">JBSW Y3DP EBLA K3PE</code>
                <Copy className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
              </div>
            </div>
            <Button className="w-full" onClick={() => setSetupStep(2)}>Next Step</Button>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="flex items-center gap-4 mb-8">
              <Button variant="ghost" size="icon" onClick={() => setSetupStep(1)}><ArrowLeft className="w-5 h-5" /></Button>
              <h2 className="text-2xl font-display font-bold">Verify Code</h2>
            </div>
            <div className="space-y-4">
              <p className="text-muted-foreground text-center">Enter the 6-digit verification code</p>
              <Input 
                placeholder="000 000" 
                className="text-center text-2xl tracking-[0.5em] font-mono h-16" 
                maxLength={6}
                value={otp}
                onChange={(e) => {
                  setOtp(e.target.value);
                  if (e.target.value.length === 6) {
                    setIsLoading(true);
                    setTimeout(() => { setIsLoading(false); setSetupStep(3); }, 1000);
                  }
                }}
              />
            </div>
            {isLoading && <p className="text-center text-xs animate-pulse text-primary">Verifying...</p>}
          </div>
        );
      case 3:
        return (
          <div className="space-y-6 text-center animate-in zoom-in-95">
            <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/30"><CheckCircle2 className="w-10 h-10 text-emerald-500" /></div>
            <h2 className="text-3xl font-display font-bold">2FA Enabled!</h2>
            <div className="bg-sidebar-accent/50 p-6 rounded-xl border border-white/5 space-y-4">
              <p className="text-xs uppercase font-bold text-muted-foreground tracking-widest">Backup Codes</p>
              <div className="grid grid-cols-2 gap-2 text-sm font-mono text-primary">
                <div>XXXX-XXXX</div><div>YYYY-YYYY</div><div>ZZZZ-ZZZZ</div><div>AAAA-AAAA</div>
              </div>
              <Button variant="outline" size="sm" className="w-full" onClick={() => toast.info("Downloading backup codes...")}><Download className="w-4 h-4 mr-2" /> Download Codes</Button>
            </div>
            <Button className="w-full" onClick={() => { setIs2FAEnabled(true); saveSettings("nova_2fa", "true"); setShow2FASetup(false); }}>Finish Setup</Button>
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
              <TabsList className="bg-sidebar-accent border border-white/5 p-1 h-11 mb-8">
                <TabsTrigger value="live" className="px-6">Live accounts</TabsTrigger>
                <TabsTrigger value="demo" className="px-6">Demo accounts</TabsTrigger>
              </TabsList>
              <TabsContent value="demo" className="space-y-6 animate-in slide-in-from-right-4">
                {accounts.filter(a => a.isDemo).map((acc) => <AccountCard key={acc.id} {...acc} />)}
                <Button variant="outline" className="w-full py-8 border-dashed border-white/10 hover:border-primary/50 group"><PlusCircle className="mr-2 h-5 w-5 group-hover:scale-110" /> Add Demo account</Button>
              </TabsContent>
              <TabsContent value="live" className="py-20 text-center animate-in slide-in-from-right-4">
                <h3 className="text-lg font-medium mb-2">No live accounts yet</h3>
                <Button>Create Live Account</Button>
              </TabsContent>
            </Tabs>
          </div>
        );
      case "devices":
        return (
          <div className="space-y-6 animate-in fade-in">
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-2xl font-display font-bold">Device Activity</h2>
              <Button variant="destructive" size="sm" onClick={() => toast.success("Signed out from all other devices")}>Sign out all</Button>
            </div>
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search devices, IPs..." className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              </div>
              <Button variant="outline" size="icon"><Filter className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon"><Calendar className="h-4 w-4" /></Button>
            </div>
            <div className="overflow-hidden rounded-xl border border-white/5 bg-sidebar-accent/10">
              <table className="w-full text-left text-sm">
                <thead className="bg-sidebar-accent/50 text-muted-foreground font-bold uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="p-4">Device / Browser</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">IP Address</th>
                    <th className="p-4">Time</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    { device: "MacBook Pro", browser: "Chrome", loc: "London, UK", ip: "192.168.1.1", time: "Just now", status: "Active", icon: Laptop },
                    { device: "iPhone 15", browser: "App", loc: "London, UK", ip: "172.16.0.4", time: "2h ago", status: "Active", icon: Smartphone },
                    { device: "Windows PC", browser: "Firefox", loc: "New York, US", ip: "98.12.3.44", time: "Oct 24", status: "Logged Out", icon: Monitor },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-sidebar-accent/30 transition-colors">
                      <td className="p-4 flex items-center gap-3"><row.icon className="h-4 w-4 text-primary" /> <div>{row.device} <span className="text-muted-foreground text-xs block">{row.browser}</span></div></td>
                      <td className="p-4">{row.loc}</td>
                      <td className="p-4 font-mono text-xs">{row.ip}</td>
                      <td className="p-4 text-muted-foreground">{row.time}</td>
                      <td className="p-4"><span className={`text-[10px] font-bold uppercase ${row.status === 'Active' ? 'text-emerald-500' : 'text-muted-foreground'}`}>{row.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case "notifications":
        return (
          <div className="space-y-8 animate-in fade-in">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-display font-bold">Notifications</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => toast.info("All notifications muted for 1h")}><VolumeX className="mr-2 h-4 w-4" /> Mute All</Button>
                <Button variant="outline" size="sm" onClick={() => toast.info("Snoozed for 8 hours")}>Snooze</Button>
              </div>
            </div>
            <div className="space-y-10">
              {Object.entries(notifications).map(([cat, channels]: [string, any]) => (
                <div key={cat} className="space-y-4">
                  <div className="flex items-center gap-2 text-primary font-bold uppercase text-xs tracking-widest"><ShieldAlert className="h-4 w-4" /> {cat}</div>
                  <div className="grid gap-4">
                    {Object.entries(channels).map(([channel, val]: [string, any]) => (
                      <div key={channel} className="flex items-center justify-between p-4 bg-sidebar-accent/30 border border-white/5 rounded-xl">
                        <div><h4 className="font-medium capitalize">{channel} Notifications</h4><p className="text-xs text-muted-foreground">Receive {cat} alerts via {channel}</p></div>
                        <Switch checked={val} onCheckedChange={(checked) => {
                          const next = { ...notifications, [cat]: { ...channels, [channel]: checked } };
                          setNotifications(next);
                          saveSettings("nova_notifications", next);
                        }} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-8 border-t border-white/5">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><History className="h-5 w-5" /> Recent History</h3>
              <div className="space-y-2">
                {["Login from new device detected", "Price alert: BTC/USD > $65,000", "Security code changed"].map((log, i) => (
                  <div key={i} className="p-3 bg-sidebar-accent/10 text-sm text-muted-foreground flex justify-between border-l-2 border-primary">
                    {log} <span className="text-xs">{i + 1}h ago</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case "platform":
        return (
          <div className="space-y-10 animate-in fade-in">
            <h2 className="text-2xl font-display font-bold">Platform Settings</h2>
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2"><User className="h-4 w-4" /> Profile</h3>
                  <div className="flex items-center gap-4 p-4 bg-sidebar-accent/20 rounded-xl border border-white/5">
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary text-2xl font-bold">AN</div>
                    <div className="flex-1">
                      <Input defaultValue="Alex Nova" className="mb-2" />
                      <Input defaultValue="alex@novax.com" disabled />
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2"><Eye className="h-4 w-4" /> Privacy</h3>
                  <div className="flex items-center justify-between p-4 bg-sidebar-accent/20 rounded-xl">
                    <span>Show profile to public</span>
                    <Switch />
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2"><Languages className="h-4 w-4" /> Language & Region</h3>
                  <select className="w-full bg-sidebar-accent border border-white/10 rounded-xl p-3" value={platformSettings.lang} onChange={(e) => {
                    const next = { ...platformSettings, lang: e.target.value };
                    setPlatformSettings(next);
                    saveSettings("nova_platform", next);
                  }}>
                    <option value="en">English (UK)</option>
                    <option value="de">Deutsch</option>
                    <option value="fr">Français</option>
                  </select>
                </div>
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2"><Database className="h-4 w-4" /> Data Management</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" className="w-full" onClick={() => toast.success("Data export started")}>Export Data</Button>
                    <Button variant="destructive" className="w-full" onClick={() => toast.error("Account deletion requested")}>Delete Account</Button>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-4 pt-8 border-t border-white/5">
              <Button className="px-10" onClick={() => saveSettings("nova_platform", platformSettings)}>Save Changes</Button>
              <Button variant="ghost" onClick={() => setPlatformSettings({ theme: "dark", lang: "en", timezone: "utc", currency: "gbp" })}>Reset to Default</Button>
            </div>
          </div>
        );
      case "2fa":
        return (
          <div className="space-y-6 animate-in fade-in">
            {show2FASetup ? render2FASetup() : (
              <div className="max-w-2xl mx-auto text-center space-y-8 py-10">
                <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto ${is2FAEnabled ? 'bg-emerald-500/10 text-emerald-500' : 'bg-primary/10 text-primary'}`}>
                  {is2FAEnabled ? <Shield className="w-12 h-12" /> : <ShieldAlert className="w-12 h-12" />}
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl font-display font-bold">{is2FAEnabled ? '2FA Protection Active' : 'Enable Two-Factor Auth'}</h2>
                  <p className="text-muted-foreground">Secure your trades and withdrawals with an extra layer of security.</p>
                </div>
                <div className="flex justify-center gap-4">
                   {!is2FAEnabled ? (
                     <Button size="lg" className="px-10 py-6 text-lg font-bold" onClick={() => setShow2FASetup(true)}>Setup 2FA Now</Button>
                   ) : (
                     <Button size="lg" variant="outline" className="px-10" onClick={() => { setIs2FAEnabled(false); localStorage.removeItem("nova_2fa"); toast.warning("2FA has been disabled"); }}>Disable 2FA</Button>
                   )}
                </div>
              </div>
            )}
          </div>
        );
      case "personal":
        return (
          <div className="space-y-6 animate-in fade-in">
            <h2 className="text-2xl font-display font-bold">Personal details</h2>
            <div className="grid grid-cols-2 gap-6 bg-sidebar-accent/30 p-6 rounded-xl border border-white/5">
              <div><label className="text-xs text-muted-foreground uppercase mb-1 block">Full Name</label><p className="font-medium">Alex Nova</p></div>
              <div><label className="text-xs text-muted-foreground uppercase mb-1 block">Email Address</label><p className="font-medium">alex@novax.com</p></div>
            </div>
            <Button variant="outline">Edit Details</Button>
          </div>
        );
      case "password":
        return (
          <div className="max-w-md space-y-6 animate-in fade-in">
            <h2 className="text-2xl font-display font-bold">Change password</h2>
            <div className="space-y-4">
              <div className="space-y-2"><label className="text-sm text-muted-foreground">Current Password</label><Input type="password" /></div>
              <div className="space-y-2"><label className="text-sm text-muted-foreground">New Password</label><Input type="password" /></div>
              <div className="space-y-2"><label className="text-sm text-muted-foreground">Confirm New Password</label><Input type="password" /></div>
              <Button className="w-full" onClick={() => toast.success("Password updated")}>Update Password</Button>
            </div>
          </div>
        );
      default:
        return <div className="py-20 text-center capitalize">Under Development</div>;
    }
  };

  return (
    <AppShell>
      <div className="flex h-full bg-black/50 backdrop-blur-md overflow-hidden p-4 md:p-8">
        <div className="flex-1 flex max-w-7xl mx-auto w-full bg-card/40 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden relative">
          <SettingsSidebar />
          <div className="flex-1 flex flex-col bg-background/40 p-10 overflow-y-auto relative">
             <Button variant="ghost" size="icon" className="absolute top-6 right-6 z-50 rounded-full hover:bg-white/10" onClick={() => setLocation("/")}><X className="h-5 w-5" /></Button>
             {isLoading && <div className="absolute inset-0 bg-background/50 backdrop-blur-[2px] z-[100] flex items-center justify-center"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>}
             <div className="max-w-4xl">{renderContent()}</div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}