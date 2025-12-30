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
  Database,
  Volume2,
  Clock,
  Key,
  LogOut,
  ChevronRight,
  Menu,
  AlertCircle,
  Pencil
} from "lucide-react";
import { getDashboardData, type UserAccount } from "@/lib/mock-api";
import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import { Link, useRoute, useLocation } from "wouter";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";

// Simulation helpers
const mockDevices = [
  { id: 1, device: "MacBook Pro", browser: "Chrome", loc: "London, UK", ip: "192.168.1.1", time: "Just now", status: "Active", icon: Laptop, geo: { lat: 51.5074, lng: -0.1278 } },
  { id: 2, device: "iPhone 15", browser: "App", loc: "London, UK", ip: "172.16.0.4", time: "2h ago", status: "Active", icon: Smartphone, geo: { lat: 51.5074, lng: -0.1278 } },
  { id: 3, device: "Windows PC", browser: "Firefox", loc: "New York, US", ip: "98.12.3.44", time: "Oct 24", status: "Logged Out", icon: Monitor, geo: { lat: 40.7128, lng: -74.0060 } },
];

export default function SettingsPage() {
  const [accounts, setAccounts] = useState<UserAccount[]>([]);
  const [location, setLocation] = useLocation();
  const [, params] = useRoute("/settings/:tab");
  const currentTab = params?.tab || "accounts";
  
  // LocalStorage Persistence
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
    return saved ? JSON.parse(saved) : { theme: "dark", lang: "en", timezone: "utc", currency: "gbp", sessionTimeout: "30" };
  });

  // UI States
  const [show2FASetup, setShow2FASetup] = useState(false);
  const [setupStep, setSetupStep] = useState(1);
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showDisable2FAModal, setShowDisable2FAModal] = useState(false);
  const [devices, setDevices] = useState(mockDevices);

  // WebSocket Simulation for Device Activity
  useEffect(() => {
    const interval = setInterval(() => {
      const newEvent = {
        id: Date.now(),
        device: "Unknown Browser",
        browser: "Edge",
        loc: "Unknown Location",
        ip: `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.1.1`,
        time: "Just now",
        status: "Active",
        icon: Globe,
        geo: { lat: 0, lng: 0 }
      };
      setDevices(prev => [newEvent, ...prev.slice(0, 4)]);
      toast.info("New login activity detected", { icon: <AlertCircle className="w-4 h-4" /> });
    }, 45000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        toast.info("Global search activated (shortcut Ctrl+K)");
      }
      if (e.key === 'Escape') {
        setShow2FASetup(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    getDashboardData().then(data => setAccounts(data.accounts));
  }, []);

  // Debounced Auto-save
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);
  const autoSave = useCallback((key: string, data: any) => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      localStorage.setItem(key, JSON.stringify(data));
      toast.success("Settings auto-saved");
    }, 1500);
  }, []);

  const render2FASetup = () => {
    switch (setupStep) {
      case 1:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="flex items-center gap-4 mb-8">
              <Button variant="ghost" size="icon" onClick={() => setShow2FASetup(false)} aria-label="Go back"><ArrowLeft className="w-5 h-5" /></Button>
              <h2 className="text-2xl font-display font-bold">Setup Authenticator</h2>
            </div>
            <div className="bg-white p-4 rounded-xl w-48 h-48 mx-auto flex items-center justify-center border-4 border-primary/20" role="img" aria-label="QR Code placeholder">
              <QrCode className="w-40 h-40 text-black" />
            </div>
            <div className="space-y-4 text-center">
              <p className="text-muted-foreground text-sm">Scan QR or enter code manually</p>
              <div 
                role="button"
                tabIndex={0}
                className="bg-sidebar-accent p-3 rounded-lg flex items-center justify-between group cursor-pointer hover:bg-sidebar-accent/80 transition-colors focus:ring-2 focus:ring-primary outline-none" 
                onClick={() => {navigator.clipboard.writeText("JBSW Y3DP EBLA K3PE"); toast.info("Copied to clipboard")}}
              >
                <code className="text-sm font-mono text-primary">JBSW Y3DP EBLA K3PE</code>
                <Copy className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
              </div>
            </div>
            <Button className="w-full h-12 text-lg font-bold" onClick={() => setSetupStep(2)}>Next Step</Button>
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
                autoFocus
                placeholder="000 000" 
                className="text-center text-2xl tracking-[0.5em] font-mono h-16 bg-sidebar-accent/50" 
                maxLength={6}
                value={otp}
                onChange={(e) => {
                  setOtp(e.target.value);
                  if (e.target.value.length === 6) {
                    setIsLoading(true);
                    setTimeout(() => { setIsLoading(false); setSetupStep(3); }, 1200);
                  }
                }}
              />
            </div>
            {isLoading && <div className="flex items-center justify-center gap-2 text-primary font-medium animate-pulse"><div className="w-2 h-2 bg-primary rounded-full animate-bounce" /><div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" /> Verifying</div>}
          </div>
        );
      case 3:
        return (
          <div className="space-y-6 text-center animate-in zoom-in-95">
            <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/30 shadow-lg shadow-emerald-500/10"><CheckCircle2 className="w-10 h-10 text-emerald-500" /></div>
            <h2 className="text-3xl font-display font-bold">2FA Enabled!</h2>
            <div className="bg-sidebar-accent/50 p-6 rounded-xl border border-white/5 space-y-4">
              <p className="text-xs uppercase font-bold text-muted-foreground tracking-widest">Backup Codes</p>
              <div className="grid grid-cols-2 gap-2 text-sm font-mono text-primary">
                <div>A1B2-C3D4</div><div>E5F6-G7H8</div><div>I9J0-K1L2</div><div>M3N4-O5P6</div>
              </div>
              <Button variant="outline" size="sm" className="w-full" onClick={() => toast.success("Recovery codes downloaded")}><Download className="w-4 h-4 mr-2" /> Download Backup Codes</Button>
            </div>
            <Button className="w-full h-12" onClick={() => { setIs2FAEnabled(true); localStorage.setItem("nova_2fa", "true"); setShow2FASetup(false); }}>Finish Setup</Button>
          </div>
        );
    }
  };

  const filteredDevices = useMemo(() => devices.filter(d => d.device.toLowerCase().includes(searchQuery.toLowerCase()) || d.ip.includes(searchQuery)), [devices, searchQuery]);

  const renderContent = () => {
    switch (currentTab) {
      case "accounts":
        return (
          <div className="w-full">
            <Tabs defaultValue="demo" className="w-full">
              <TabsList className="bg-sidebar-accent border border-white/5 p-1 h-11 mb-8 overflow-x-auto">
                <TabsTrigger value="live" className="px-6 flex-1">Live accounts</TabsTrigger>
                <TabsTrigger value="demo" className="px-6 flex-1">Demo accounts</TabsTrigger>
              </TabsList>
              <TabsContent value="demo" className="space-y-6 animate-in slide-in-from-right-4">
                {accounts.filter(a => a.isDemo).map((acc) => <AccountCard key={acc.id} {...acc} />)}
                <Button variant="outline" className="w-full py-10 border-dashed border-white/10 hover:border-primary/50 group bg-sidebar-accent/5"><PlusCircle className="mr-2 h-6 w-6 group-hover:scale-110 transition-transform" /> Add Demo account</Button>
              </TabsContent>
            </Tabs>
          </div>
        );
      case "devices":
        return (
          <div className="space-y-6 animate-in fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
              <h2 className="text-2xl font-display font-bold">Device Activity</h2>
              <Button variant="destructive" size="sm" onClick={() => toast.success("Sign out from all devices initiated")} className="w-full sm:w-auto"><LogOut className="mr-2 h-4 w-4" /> Sign out all</Button>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search devices, IPs..." className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="shrink-0"><Filter className="h-4 w-4" /></Button>
                <Button variant="outline" size="icon" className="shrink-0"><Calendar className="h-4 w-4" /></Button>
              </div>
            </div>
            <div className="overflow-x-auto rounded-xl border border-white/5 bg-sidebar-accent/5 backdrop-blur-sm">
              <table className="w-full text-left text-sm min-w-[700px]">
                <thead className="bg-sidebar-accent/30 text-muted-foreground font-bold uppercase text-[10px] tracking-widest border-b border-white/5">
                  <tr>
                    <th className="p-4">Device / Browser</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">IP Address</th>
                    <th className="p-4">Time</th>
                    <th className="p-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredDevices.map((row) => (
                    <tr key={row.id} className="hover:bg-sidebar-accent/20 transition-colors group">
                      <td className="p-4 flex items-center gap-4">
                        <div className="p-2.5 bg-sidebar-accent rounded-lg text-primary group-hover:scale-110 transition-transform"><row.icon className="h-4 w-4" /></div>
                        <div><div className="font-medium flex items-center gap-2">{row.device} {row.status === 'Active' && <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />}</div> <span className="text-muted-foreground text-xs">{row.browser}</span></div>
                      </td>
                      <td className="p-4"><div className="flex items-center gap-1.5"><Globe className="h-3 w-3 text-muted-foreground" /> {row.loc}</div></td>
                      <td className="p-4 font-mono text-xs">{row.ip}</td>
                      <td className="p-4 text-muted-foreground">{row.time}</td>
                      <td className="p-4 text-right"><Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10" onClick={() => toast.info("Activity reported to security team")}>Report</Button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex justify-between items-center text-xs text-muted-foreground pt-4">
              <div>Showing {filteredDevices.length} sessions</div>
              <div className="flex gap-1">
                <Button variant="outline" size="sm" disabled className="h-8 w-8 p-0">1</Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">2</Button>
                <ChevronRight className="h-4 w-4 self-center" />
              </div>
            </div>
          </div>
        );
      case "notifications":
        return (
          <div className="space-y-8 animate-in fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-2xl font-display font-bold">Notifications</h2>
              <div className="flex gap-2 w-full sm:w-auto">
                <Button variant="outline" size="sm" className="flex-1 sm:flex-none" onClick={() => toast.success("All notifications marked as read")}><VolumeX className="mr-2 h-4 w-4" /> Mark as Read</Button>
                <Button variant="outline" size="sm" className="flex-1 sm:flex-none" onClick={() => toast.info("Quiet hours active until 08:00")}><Clock className="mr-2 h-4 w-4" /> Quiet Hours</Button>
              </div>
            </div>
            <div className="space-y-8">
              {Object.entries(notifications).map(([cat, channels]: [string, any]) => (
                <div key={cat} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-primary flex items-center gap-2"><BellRing className="h-4 w-4" /> {cat} Alerts</h3>
                    <Button variant="ghost" size="sm" className="text-[10px] h-6 px-2 hover:bg-primary/5" onClick={() => toast.info("Previewing sound for " + cat)}><Volume2 className="h-3 w-3 mr-1" /> Test Sound</Button>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {Object.entries(channels).map(([channel, val]: [string, any]) => (
                      <div key={channel} className="p-4 bg-sidebar-accent/10 border border-white/5 rounded-xl flex items-center justify-between group hover:bg-sidebar-accent/20 transition-colors">
                        <span className="text-sm font-medium capitalize">{channel}</span>
                        <Switch checked={val} onCheckedChange={(checked) => {
                          const next = { ...notifications, [cat]: { ...channels, [channel]: checked } };
                          setNotifications(next);
                          autoSave("nova_notifications", next);
                        }} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-sidebar-accent/20 p-6 rounded-2xl border border-white/5 space-y-4">
              <h3 className="text-sm font-bold flex items-center gap-2"><Clock className="h-4 w-4" /> Quiet Hours Schedule</h3>
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[120px]"><label className="text-[10px] uppercase text-muted-foreground block mb-1">Start Time</label><Input type="time" defaultValue="22:00" className="bg-background" /></div>
                <div className="flex-1 min-w-[120px]"><label className="text-[10px] uppercase text-muted-foreground block mb-1">End Time</label><Input type="time" defaultValue="08:00" className="bg-background" /></div>
              </div>
            </div>
          </div>
        );
      case "platform":
        return (
          <div className="space-y-10 animate-in fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-2xl font-display font-bold">Platform Settings</h2>
              <div className="flex gap-2 w-full sm:w-auto">
                <Button variant="outline" size="sm" className="flex-1 sm:flex-none" onClick={() => toast.info("Exporting your configuration...")}><Download className="h-4 w-4 mr-2" /> Export JSON</Button>
                <Button variant="outline" size="icon" className="shrink-0" title="Keyboard Shortcuts"><Key className="h-4 w-4" /></Button>
              </div>
            </div>
            <div className="grid lg:grid-cols-2 gap-10">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2"><User className="h-4 w-4 text-primary" /> Profile Management</h3>
                  <div className="bg-sidebar-accent/10 p-6 rounded-2xl border border-white/5 space-y-4">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-20 h-20 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center text-primary text-2xl font-bold relative group cursor-pointer overflow-hidden">
                        AN <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><Pencil className="w-5 h-5" /></div>
                      </div>
                      <div className="flex-1 space-y-2">
                        <Input placeholder="Full Name" defaultValue="Alex Nova" className="h-11 bg-background" />
                        <Input placeholder="Email" defaultValue="alex@novax.com" disabled className="h-11 opacity-50 cursor-not-allowed" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2"><Key className="h-4 w-4 text-primary" /> API Key Management</h3>
                  <div className="bg-sidebar-accent/10 p-5 rounded-2xl border border-white/5 space-y-3">
                    <div className="flex justify-between items-center text-sm font-mono text-muted-foreground bg-black/40 p-3 rounded-lg border border-white/5">
                      <span>nx_live_....88k2</span>
                      <Copy className="w-4 h-4 cursor-pointer hover:text-primary transition-colors" />
                    </div>
                    <Button variant="ghost" size="sm" className="w-full h-10 border border-white/5 hover:border-primary/20">Generate New API Key</Button>
                  </div>
                </div>
              </div>
              <div className="space-y-8">
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2"><Monitor className="h-4 w-4 text-primary" /> Session Control</h3>
                  <div className="bg-sidebar-accent/10 p-6 rounded-2xl border border-white/5 space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-muted-foreground uppercase flex justify-between">Auto-Timeout <span>{platformSettings.sessionTimeout}m</span></label>
                      <input 
                        type="range" 
                        min="5" 
                        max="120" 
                        step="5"
                        value={platformSettings.sessionTimeout}
                        onChange={(e) => {
                          const next = { ...platformSettings, sessionTimeout: e.target.value };
                          setPlatformSettings(next);
                          autoSave("nova_platform", next);
                        }}
                        className="w-full h-1.5 bg-sidebar-accent rounded-lg appearance-none cursor-pointer accent-primary" 
                      />
                    </div>
                    <div className="flex items-center justify-between py-2 border-t border-white/5">
                      <span className="text-sm">Persistent Login</span>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2"><Database className="h-4 w-4 text-primary" /> Data Retention</h3>
                  <div className="bg-sidebar-accent/10 p-6 rounded-2xl border border-white/5 space-y-4">
                    <select className="w-full bg-background border border-white/10 rounded-xl h-11 px-3 outline-none focus:ring-1 focus:ring-primary">
                      <option>Delete activity after 30 days</option>
                      <option>Delete activity after 90 days</option>
                      <option>Never delete activity</option>
                    </select>
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1" onClick={() => toast.success("Export started")}>Request ZIP</Button>
                      <Button variant="destructive" className="flex-1" onClick={() => toast.error("Permanent deletion requires identity check")}>Delete All</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case "2fa":
        return (
          <div className="max-w-2xl mx-auto h-full flex flex-col justify-center py-12">
            {show2FASetup ? render2FASetup() : (
              <div className="text-center space-y-8 py-10 animate-in fade-in zoom-in-95">
                <div className={`w-28 h-28 rounded-full flex items-center justify-center mx-auto shadow-2xl transition-all duration-500 ${is2FAEnabled ? 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/30' : 'bg-primary/10 text-primary border border-primary/20'}`}>
                  {is2FAEnabled ? <Shield className="w-14 h-14" /> : <ShieldAlert className="w-14 h-14" />}
                </div>
                <div className="space-y-3">
                  <h2 className="text-4xl font-display font-black tracking-tight">{is2FAEnabled ? 'Protected' : 'Secure Your Account'}</h2>
                  <p className="text-muted-foreground text-lg max-w-sm mx-auto">Add an extra layer of defense to your trades and withdrawals.</p>
                </div>
                <div className="pt-6">
                  {is2FAEnabled ? (
                    <Button variant="outline" size="lg" className="px-12 py-7 rounded-2xl border-white/10 hover:border-destructive hover:bg-destructive/5 hover:text-destructive transition-all group" onClick={() => setShowDisable2FAModal(true)}>
                      Disable Protection
                    </Button>
                  ) : (
                    <Button size="lg" className="px-16 py-8 rounded-2xl text-xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all" onClick={() => setShow2FASetup(true)}>
                      Setup 2FA Now
                    </Button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4 mt-12 opacity-50">
                   <div className="p-4 rounded-xl border border-white/5 bg-sidebar-accent/5"><Smartphone className="w-5 h-5 mx-auto mb-2 text-primary" /><span className="text-[10px] font-bold uppercase">App-based</span></div>
                   <div className="p-4 rounded-xl border border-white/5 bg-sidebar-accent/5"><History className="w-5 h-5 mx-auto mb-2 text-primary" /><span className="text-[10px] font-bold uppercase">Recovery Codes</span></div>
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
    <AppShell className="p-0">
      <div className="h-screen bg-background overflow-hidden flex flex-col md:flex-row relative">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-white/10 bg-sidebar/50 backdrop-blur-xl z-[60]">
           <div className="flex items-center gap-2 font-display font-bold"><Shield className="text-primary w-5 h-5" /> NovaX</div>
           <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(true)} aria-label="Open menu"><Menu className="w-6 h-6" /></Button>
        </div>

        {/* Desktop Sidebar Overlay for Mobile */}
        <div className={`fixed inset-0 bg-black/80 backdrop-blur-md z-[100] transition-opacity duration-300 md:hidden ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMobileMenuOpen(false)}>
          <div className={`absolute left-0 top-0 bottom-0 w-72 bg-sidebar transform transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`} onClick={e => e.stopPropagation()}>
             <SettingsSidebar />
             <Button variant="ghost" size="icon" className="absolute top-4 right-4" onClick={() => setIsMobileMenuOpen(false)}><X className="w-5 h-5" /></Button>
          </div>
        </div>

        <div className="hidden md:block shrink-0">
          <SettingsSidebar />
        </div>

        <div className="flex-1 flex flex-col bg-background relative overflow-hidden">
          {/* Main Content Viewport */}
          <div className="flex-1 overflow-y-auto p-4 md:p-12 lg:p-16 custom-scrollbar scroll-smooth">
            <div className="max-w-5xl mx-auto h-full">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal for Disabling 2FA */}
      <Dialog open={showDisable2FAModal} onOpenChange={setShowDisable2FAModal}>
        <DialogContent className="bg-sidebar border-white/10 rounded-3xl p-8 max-w-sm">
          <DialogHeader className="space-y-4">
            <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto"><ShieldAlert className="w-8 h-8 text-destructive" /></div>
            <DialogTitle className="text-2xl font-display font-bold text-center">Disable Security?</DialogTitle>
            <DialogDescription className="text-center text-muted-foreground">This will remove the extra layer of protection from your account. Your funds will be less secure.</DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-col gap-2 mt-6">
            <Button variant="destructive" className="w-full h-12 text-lg" onClick={() => { setIs2FAEnabled(false); localStorage.removeItem("nova_2fa"); setShowDisable2FAModal(false); toast.error("2FA Protection Disabled"); }}>Confirm Disable</Button>
            <Button variant="ghost" className="w-full h-12" onClick={() => setShowDisable2FAModal(false)}>Keep Security</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}