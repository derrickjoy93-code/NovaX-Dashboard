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
import { ErrorBoundary } from "@/components/error-boundary";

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
  const [is2FAEnabled, setIs2FAEnabled] = useState(() => {
    console.log("[Persistence] Checking 2FA status...");
    return localStorage.getItem("nova_2fa") === "true";
  });
  
  const [notifications, setNotifications] = useState(() => {
    console.log("[Persistence] Checking Notification preferences...");
    const saved = localStorage.getItem("nova_notifications");
    return saved ? JSON.parse(saved) : {
      price: { email: true, push: true, sms: false },
      security: { email: true, push: true, sms: true },
      updates: { email: false, push: true, sms: false }
    };
  });

  const [platformSettings, setPlatformSettings] = useState(() => {
    console.log("[Persistence] Checking Platform settings...");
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

  // WebSocket Simulation
  useEffect(() => {
    const interval = setInterval(() => {
      console.log("[WS Simulation] Receiving new device activity...");
      const newEvent = {
        id: Date.now(),
        device: "Edge on Android",
        browser: "Edge",
        loc: "Paris, FR",
        ip: `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.1.1`,
        time: "Just now",
        status: "Active",
        icon: Globe,
        geo: { lat: 48.8566, lng: 2.3522 }
      };
      setDevices(prev => [newEvent, ...prev.slice(0, 4)]);
      toast.info("New login activity detected", { 
        icon: <AlertCircle className="w-4 h-4" />,
        description: `IP: ${newEvent.ip} from ${newEvent.loc}`
      });
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        console.log("[Shortcut] Global Search (Ctrl+K)");
        toast.info("Global search activated");
      }
      if (e.key === 'Escape') {
        setShow2FASetup(false);
        setIsMobileMenuOpen(false);
        setShowDisable2FAModal(false);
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
    console.log(`[AutoSave] Queueing save for ${key}...`);
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      console.log(`[AutoSave] Saving ${key} to localStorage:`, data);
      localStorage.setItem(key, JSON.stringify(data));
      toast.success(`${key.replace('nova_', '').toUpperCase()} settings saved`);
    }, 1500);
  }, []);

  const handleToggle = (cat: string, channel: string, checked: boolean) => {
    console.log(`[Interaction] Toggle ${cat}/${channel}: ${checked}`);
    const next = { ...notifications, [cat]: { ...notifications[cat], [channel]: checked } };
    setNotifications(next);
    autoSave("nova_notifications", next);
  };

  const render2FASetup = () => {
    switch (setupStep) {
      case 1:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="flex items-center gap-4 mb-8">
              <Button variant="ghost" size="icon" onClick={() => {
                console.log("[Interaction] Cancel 2FA Setup Step 1");
                setShow2FASetup(false);
              }} aria-label="Go back"><ArrowLeft className="w-5 h-5" /></Button>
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
                onClick={() => {
                  console.log("[Interaction] Copying Manual 2FA Code");
                  navigator.clipboard.writeText("JBSW Y3DP EBLA K3PE"); 
                  toast.info("Copied to clipboard");
                }}
              >
                <code className="text-sm font-mono text-primary">JBSW Y3DP EBLA K3PE</code>
                <Copy className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
              </div>
            </div>
            <Button className="w-full h-12 text-lg font-bold shadow-lg shadow-primary/20" onClick={() => {
              console.log("[Interaction] Moving to 2FA Setup Step 2");
              setSetupStep(2);
            }}>Next Step</Button>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="flex items-center gap-4 mb-8">
              <Button variant="ghost" size="icon" onClick={() => {
                console.log("[Interaction] Return to 2FA Setup Step 1");
                setSetupStep(1);
              }}><ArrowLeft className="w-5 h-5" /></Button>
              <h2 className="text-2xl font-display font-bold">Verify Code</h2>
            </div>
            <div className="space-y-4">
              <p className="text-muted-foreground text-center">Enter the 6-digit verification code</p>
              <Input 
                autoFocus
                placeholder="000 000" 
                className="text-center text-2xl tracking-[0.5em] font-mono h-16 bg-sidebar-accent/50 focus:ring-primary focus:border-primary" 
                maxLength={6}
                value={otp}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '');
                  setOtp(val);
                  console.log("[Interaction] Entering OTP:", val);
                  if (val.length === 6) {
                    console.log("[Interaction] Verifying OTP...");
                    setIsLoading(true);
                    setTimeout(() => { 
                      setIsLoading(false); 
                      console.log("[Success] OTP Verified");
                      setSetupStep(3); 
                    }, 1200);
                  }
                }}
              />
            </div>
            {isLoading && <div className="flex items-center justify-center gap-2 text-primary font-medium animate-pulse"><div className="w-2 h-2 bg-primary rounded-full animate-bounce" /><div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" /> Verifying...</div>}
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
              <Button variant="outline" size="sm" className="w-full" onClick={() => {
                console.log("[Interaction] Downloading Backup Codes");
                toast.success("Recovery codes downloaded");
              }}><Download className="w-4 h-4 mr-2" /> Download Backup Codes</Button>
            </div>
            <Button className="w-full h-12" onClick={() => { 
              console.log("[Interaction] 2FA Setup Complete");
              setIs2FAEnabled(true); 
              localStorage.setItem("nova_2fa", "true"); 
              setShow2FASetup(false); 
            }}>Finish Setup</Button>
          </div>
        );
    }
  };

  const filteredDevices = useMemo(() => devices.filter(d => d.device.toLowerCase().includes(searchQuery.toLowerCase()) || d.ip.includes(searchQuery)), [devices, searchQuery]);

  const renderContent = () => {
    switch (currentTab) {
      case "accounts":
        return (
          <ErrorBoundary>
            <div className="w-full animate-in fade-in slide-in-from-bottom-4">
              <Tabs defaultValue="demo" className="w-full">
                <TabsList className="bg-sidebar-accent border border-white/5 p-1 h-11 mb-8">
                  <TabsTrigger value="live" className="px-6 flex-1">Live accounts</TabsTrigger>
                  <TabsTrigger value="demo" className="px-6 flex-1">Demo accounts</TabsTrigger>
                </TabsList>
                <TabsContent value="demo" className="space-y-6">
                  {accounts.filter(a => a.isDemo).map((acc) => <AccountCard key={acc.id} {...acc} />)}
                  <Button variant="outline" className="w-full py-10 border-dashed border-white/10 hover:border-primary/50 group bg-sidebar-accent/5" onClick={() => console.log("[Interaction] Add Account Clicked")}>
                    <PlusCircle className="mr-2 h-6 w-6 group-hover:scale-110 transition-transform" /> Add Demo account
                  </Button>
                </TabsContent>
              </Tabs>
            </div>
          </ErrorBoundary>
        );
      case "devices":
        return (
          <ErrorBoundary>
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                <h2 className="text-2xl font-display font-bold">Device Activity</h2>
                <Button variant="destructive" size="sm" onClick={() => {
                  console.log("[Interaction] Sign out from all sessions");
                  toast.success("Sign out from all devices initiated");
                }} className="w-full sm:w-auto"><LogOut className="mr-2 h-4 w-4" /> Sign out all</Button>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search devices, IPs..." className="pl-10 h-11" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" className="shrink-0 h-11 w-11"><Filter className="h-4 w-4" /></Button>
                  <Button variant="outline" size="icon" className="shrink-0 h-11 w-11"><Calendar className="h-4 w-4" /></Button>
                </div>
              </div>
              <div className="overflow-x-auto rounded-xl border border-white/5 bg-sidebar-accent/5">
                <table className="w-full text-left text-sm min-w-[700px]">
                  <thead className="bg-sidebar-accent/30 text-muted-foreground font-bold uppercase text-[10px] border-b border-white/5">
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
                      <tr key={row.id} className="hover:bg-sidebar-accent/20 transition-colors">
                        <td className="p-4 flex items-center gap-4">
                          <div className="p-2.5 bg-sidebar-accent rounded-lg text-primary"><row.icon className="h-4 w-4" /></div>
                          <div><div className="font-medium flex items-center gap-2">{row.device} {row.status === 'Active' && <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />}</div> <span className="text-muted-foreground text-xs">{row.browser}</span></div>
                        </td>
                        <td className="p-4"><div className="flex items-center gap-1.5"><Globe className="h-3 w-3 text-muted-foreground" /> {row.loc}</div></td>
                        <td className="p-4 font-mono text-xs">{row.ip}</td>
                        <td className="p-4 text-muted-foreground">{row.time}</td>
                        <td className="p-4 text-right"><Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10" onClick={() => {
                          console.log("[Interaction] Reporting suspicious device:", row.id);
                          toast.info("Activity reported to security team");
                        }}>Report</Button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </ErrorBoundary>
        );
      case "notifications":
        return (
          <ErrorBoundary>
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-2xl font-display font-bold">Notifications</h2>
                <div className="flex gap-2 w-full sm:w-auto">
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => {
                    console.log("[Interaction] Mark All As Read");
                    toast.success("All notifications marked as read");
                  }}><VolumeX className="mr-2 h-4 w-4" /> Mark as Read</Button>
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => console.log("[Interaction] Quiet Hours Clicked")}><Clock className="mr-2 h-4 w-4" /> Quiet Hours</Button>
                </div>
              </div>
              <div className="space-y-8">
                {Object.entries(notifications).map(([cat, channels]: [string, any]) => (
                  <div key={cat} className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-primary flex items-center gap-2"><BellRing className="h-4 w-4" /> {cat} Alerts</h3>
                      <Button variant="ghost" size="sm" className="text-[10px] h-6 px-2 hover:bg-primary/5" onClick={() => {
                        console.log(`[Interaction] Preview Sound for ${cat}`);
                        toast.info("Previewing notification sound...");
                      }}><Volume2 className="h-3 w-3 mr-1" /> Test Sound</Button>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4">
                      {Object.entries(channels).map(([channel, val]: [string, any]) => (
                        <div key={channel} className="p-4 bg-sidebar-accent/10 border border-white/5 rounded-xl flex items-center justify-between">
                          <span className="text-sm font-medium capitalize">{channel}</span>
                          <Switch checked={val} onCheckedChange={(checked) => handleToggle(cat, channel, checked)} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ErrorBoundary>
        );
      case "platform":
        return (
          <ErrorBoundary>
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-2xl font-display font-bold">Platform Settings</h2>
              <div className="grid lg:grid-cols-2 gap-10">
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2"><User className="h-4 w-4 text-primary" /> Profile Management</h3>
                    <div className="bg-sidebar-accent/10 p-6 rounded-2xl border border-white/5 space-y-4">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold border-2 border-primary/20 relative group overflow-hidden">
                          AN <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><Pencil className="w-5 h-5" /></div>
                        </div>
                        <div className="flex-1 space-y-2">
                          <Input placeholder="Full Name" defaultValue="Alex Nova" className="h-11 bg-background" onChange={(e) => console.log("[Interaction] Edit Name:", e.target.value)} />
                          <Input placeholder="Email" defaultValue="alex@novax.com" disabled className="h-11 opacity-50" />
                        </div>
                      </div>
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
                            console.log("[Interaction] Slider Change:", e.target.value);
                            const next = { ...platformSettings, sessionTimeout: e.target.value };
                            setPlatformSettings(next);
                            autoSave("nova_platform", next);
                          }}
                          className="w-full h-1.5 bg-sidebar-accent rounded-lg appearance-none cursor-pointer accent-primary" 
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pt-8 border-t border-white/5">
                <Button className="px-10 h-12 text-lg font-bold" onClick={() => {
                   console.log("[Interaction] Save All Changes Clicked");
                   saveSettings("nova_platform", platformSettings);
                }}>Save All Changes</Button>
              </div>
            </div>
          </ErrorBoundary>
        );
      case "2fa":
        return (
          <ErrorBoundary>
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
                      <Button variant="outline" size="lg" className="px-12 py-7 rounded-2xl border-white/10 hover:border-destructive hover:bg-destructive/5 hover:text-destructive transition-all" onClick={() => {
                        console.log("[Interaction] Request Disable 2FA Modal");
                        setShowDisable2FAModal(true);
                      }}>
                        Disable Protection
                      </Button>
                    ) : (
                      <Button size="lg" className="px-16 py-8 rounded-2xl text-xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all" onClick={() => {
                        console.log("[Interaction] Start 2FA Setup Flow");
                        setShow2FASetup(true);
                      }}>
                        Setup 2FA Now
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </ErrorBoundary>
        );
      default:
        return <div className="h-full flex items-center justify-center text-muted-foreground italic">Feature coming soon...</div>;
    }
  };

  const saveSettings = (key: string, data: any) => {
    console.log(`[Interaction] Explicit Save for ${key}...`);
    setIsLoading(true);
    setTimeout(() => {
      localStorage.setItem(key, typeof data === 'string' ? data : JSON.stringify(data));
      setIsLoading(false);
      toast.success("All settings synchronized");
    }, 800);
  };

  return (
    <AppShell className="p-0">
      <div className="h-screen bg-background overflow-hidden flex flex-col md:flex-row relative">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-white/10 bg-sidebar/50 backdrop-blur-xl z-[60]">
           <div className="flex items-center gap-2 font-display font-bold"><Shield className="text-primary w-5 h-5" /> NovaX</div>
           <Button variant="ghost" size="icon" onClick={() => {
             console.log("[Interaction] Open Mobile Menu");
             setIsMobileMenuOpen(true);
           }} aria-label="Open menu"><Menu className="w-6 h-6" /></Button>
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
          <div className="flex-1 overflow-y-auto p-4 md:p-12 lg:p-16 custom-scrollbar scroll-smooth">
            <div className="max-w-5xl mx-auto h-full">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>

      <Dialog open={showDisable2FAModal} onOpenChange={setShowDisable2FAModal}>
        <DialogContent className="bg-sidebar border-white/10 rounded-3xl p-8 max-w-sm">
          <DialogHeader className="space-y-4">
            <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto"><ShieldAlert className="w-8 h-8 text-destructive" /></div>
            <DialogTitle className="text-2xl font-display font-bold text-center">Disable Security?</DialogTitle>
            <DialogDescription className="text-center text-muted-foreground">This will remove the extra layer of protection from your account. Your funds will be less secure.</DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-col gap-2 mt-6">
            <Button variant="destructive" className="w-full h-12 text-lg" onClick={() => { 
              console.log("[Interaction] 2FA Permanently Disabled");
              setIs2FAEnabled(false); 
              localStorage.removeItem("nova_2fa"); 
              setShowDisable2FAModal(false); 
              toast.error("2FA Protection Disabled"); 
            }}>Confirm Disable</Button>
            <Button variant="ghost" className="w-full h-12" onClick={() => setShowDisable2FAModal(false)}>Keep Security</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}