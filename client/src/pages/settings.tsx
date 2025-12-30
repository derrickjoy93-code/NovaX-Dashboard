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
import { authenticator } from 'otplib';
import QRCode from 'qrcode';

// Browser-safe configuration
authenticator.options = { 
  window: 1,
  step: 30
};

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
    return localStorage.getItem("nova_2fa") === "true";
  });
  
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

  // 2FA Real States
  const [secret, setSecret] = useState("");
  const [qrCodeUrl, setQrCodeUrl] = useState("");

  const generate2FA = useCallback(async () => {
    try {
      console.log("[2FA] Starting generation...");
      // Generate a fresh secret
      const newSecret = authenticator.generateSecret(20);
      const otpauth = authenticator.keyuri('AlexNova', 'NovaX', newSecret);
      
      // Generate QR Code data URL
      const url = await QRCode.toDataURL(otpauth, {
        margin: 2,
        scale: 10,
        color: {
          dark: '#000000',
          light: '#ffffff'
        }
      });
      
      setSecret(newSecret);
      setQrCodeUrl(url);
      console.log("[2FA] Generation successful. Secret:", newSecret);
    } catch (error) {
      console.error("[2FA] Generation error:", error);
      toast.error("Security initialization failed. Please try again.");
    }
  }, []);

  useEffect(() => {
    // Only generate when setup starts and we don't have a secret yet
    if (show2FASetup && setupStep === 1 && !secret) {
      generate2FA();
    }
  }, [show2FASetup, setupStep, secret, generate2FA]);

  // WebSocket Simulation
  useEffect(() => {
    const interval = setInterval(() => {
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
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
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
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      localStorage.setItem(key, JSON.stringify(data));
      toast.success(`${key.replace('nova_', '').toUpperCase()} saved`);
    }, 1500);
  }, []);

  const handleToggle = (cat: string, channel: string, checked: boolean) => {
    const next = { ...notifications, [cat]: { ...notifications[cat], [channel]: checked } };
    setNotifications(next);
    autoSave("nova_notifications", next);
  };

  const verifyOTP = useCallback((codeValue?: string) => {
    const code = codeValue || otp;
    if (code.length === 6) {
      console.log("[2FA] Attempting verification for code:", code);
      setIsLoading(true);
      
      setTimeout(() => {
        try {
          const isValid = authenticator.verify({
            token: code,
            secret: secret
          });
          
          console.log("[2FA] Verification result:", isValid);
          
          if (isValid) {
            setSetupStep(3);
            toast.success("Identity verified successfully");
          } else {
            toast.error("Invalid verification code. Please try again.");
            setOtp("");
          }
        } catch (error) {
          console.error("[2FA] Verification technical error:", error);
          toast.error("Security verification failed. Please restart setup.");
          setShow2FASetup(false);
          setSetupStep(1);
          setSecret(""); // Clear secret on error to force regen
        } finally {
          setIsLoading(false);
        }
      }, 800);
    }
  }, [otp, secret]);

  const render2FASetup = () => {
    switch (setupStep) {
      case 1:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 max-w-sm mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <Button variant="ghost" size="icon" onClick={() => {
                setShow2FASetup(false);
                setSecret(""); // Clear on cancel
              }} aria-label="Go back" className="h-10 w-10"><ArrowLeft className="w-5 h-5" /></Button>
              <h2 className="text-xl font-bold">Setup Authenticator</h2>
            </div>
            {qrCodeUrl ? (
              <div className="bg-white p-3 rounded-xl w-52 h-52 mx-auto flex items-center justify-center border border-white/10 shadow-2xl">
                <img src={qrCodeUrl} alt="2FA QR Code" className="w-full h-full object-contain" />
              </div>
            ) : (
              <div className="w-52 h-52 mx-auto bg-sidebar-accent/50 animate-pulse rounded-xl flex items-center justify-center border border-white/5">
                <QrCode className="w-12 h-12 text-primary/20" />
              </div>
            )}
            <div className="space-y-4 text-center">
              <p className="text-muted-foreground text-xs leading-relaxed px-4">Scan this QR code with your authenticator app (Google Authenticator, Authy, etc.)</p>
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest block">Manual Entry Key</label>
                <div 
                  role="button"
                  tabIndex={0}
                  className="bg-sidebar-accent/50 p-3 rounded-lg flex items-center justify-between group cursor-pointer hover:bg-sidebar-accent transition-colors border border-white/5" 
                  onClick={() => {
                    if (secret) {
                      navigator.clipboard.writeText(secret); 
                      toast.info("Secret copied to clipboard");
                    }
                  }}
                >
                  <code className="text-sm font-mono text-primary truncate flex-1 text-left">{secret || "Generating..."}</code>
                  <Copy className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0 ml-2" />
                </div>
              </div>
            </div>
            <Button className="w-full h-11 font-bold" onClick={() => setSetupStep(2)} disabled={!secret}>Next Step</Button>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 max-w-sm mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <Button variant="ghost" size="icon" onClick={() => setSetupStep(1)} className="h-10 w-10"><ArrowLeft className="w-5 h-5" /></Button>
              <h2 className="text-xl font-bold">Verify Code</h2>
            </div>
            <div className="space-y-4">
              <p className="text-muted-foreground text-center text-sm">Enter the 6-digit code from your app</p>
              <Input 
                autoFocus
                placeholder="000 000" 
                className="text-center text-2xl tracking-[0.2em] font-mono h-14 bg-sidebar-accent/50 border-white/10 focus:border-primary" 
                maxLength={6}
                value={otp}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '');
                  setOtp(val);
                  if (val.length === 6) {
                    verifyOTP(val);
                  }
                }}
              />
            </div>
            {isLoading && (
              <div className="flex flex-col items-center justify-center gap-3 py-2">
                 <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                 <span className="text-primary text-sm font-medium animate-pulse">Verifying Security Code...</span>
              </div>
            )}
            <Button 
              className="w-full h-11 font-bold relative overflow-hidden" 
              onClick={() => verifyOTP()} 
              disabled={otp.length !== 6 || isLoading}
            >
              {isLoading ? "Validating..." : "Verify & Enable"}
            </Button>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6 text-center animate-in zoom-in-95 max-w-sm mx-auto">
            <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/30 shadow-lg shadow-emerald-500/10"><CheckCircle2 className="w-8 h-8 text-emerald-500" /></div>
            <h2 className="text-2xl font-bold">2FA Enabled!</h2>
            <div className="bg-sidebar-accent/50 p-5 rounded-xl border border-white/5 space-y-3">
              <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Recovery Codes</p>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono text-primary">
                <div>A1B2-C3D4</div><div>E5F6-G7H8</div><div>I9J0-K1L2</div><div>M3N4-O5P6</div>
              </div>
              <Button variant="outline" size="sm" className="w-full h-9 text-xs" onClick={() => toast.success("Codes downloaded")}><Download className="w-3.5 h-3.5 mr-2" /> Download Backup Codes</Button>
            </div>
            <Button className="w-full h-11 font-bold" onClick={() => { 
              setIs2FAEnabled(true); 
              localStorage.setItem("nova_2fa", "true"); 
              setShow2FASetup(false);
              setSetupStep(1);
              setOtp("");
              setSecret(""); // Reset for next time
            }}>Return to Settings</Button>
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
                  <Button variant="outline" className="w-full h-24 border-dashed border-white/10 hover:border-primary/50 group bg-sidebar-accent/5">
                    <PlusCircle className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" /> Add Demo account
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
                <h2 className="text-xl font-bold">Device Activity</h2>
                <Button variant="destructive" size="sm" onClick={() => toast.success("Signed out all sessions")} className="w-full sm:w-auto h-9"><LogOut className="mr-2 h-4 w-4" /> Sign out all</Button>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search devices..." className="pl-10 h-10 text-sm" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" className="h-10 w-10"><Filter className="h-4 w-4" /></Button>
                  <Button variant="outline" size="icon" className="h-10 w-10"><Calendar className="h-4 w-4" /></Button>
                </div>
              </div>
              <div className="overflow-x-auto rounded-xl border border-white/5 bg-sidebar-accent/5">
                <table className="w-full text-left text-xs min-w-[700px]">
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
                        <td className="p-4 flex items-center gap-3">
                          <div className="p-2 bg-sidebar-accent rounded-lg text-primary"><row.icon className="h-4 w-4" /></div>
                          <div><div className="font-medium flex items-center gap-2">{row.device} {row.status === 'Active' && <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />}</div> <span className="text-muted-foreground text-[10px]">{row.browser}</span></div>
                        </td>
                        <td className="p-4 flex items-center gap-1.5"><Globe className="h-3 w-3 text-muted-foreground" /> {row.loc}</td>
                        <td className="p-4 font-mono">{row.ip}</td>
                        <td className="p-4 text-muted-foreground">{row.time}</td>
                        <td className="p-4 text-right"><Button variant="ghost" size="sm" className="h-8 text-destructive hover:bg-destructive/10" onClick={() => toast.info("Activity reported")}>Report</Button></td>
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
                <h2 className="text-xl font-bold">Notifications</h2>
                <div className="flex gap-2 w-full sm:w-auto">
                  <Button variant="outline" size="sm" className="h-9 flex-1 sm:flex-none" onClick={() => toast.success("Marked as read")}><VolumeX className="mr-2 h-4 w-4" /> Mark as Read</Button>
                </div>
              </div>
              <div className="space-y-6">
                {Object.entries(notifications).map(([cat, channels]: [string, any]) => (
                  <div key={cat} className="space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary">{cat} Alerts</h3>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {Object.entries(channels).map(([channel, val]: [string, any]) => (
                        <div key={channel} className="p-3 bg-sidebar-accent/10 border border-white/5 rounded-xl flex items-center justify-between">
                          <span className="text-xs font-medium capitalize">{channel}</span>
                          <Switch checked={val} onCheckedChange={(checked) => handleToggle(cat, channel, checked)} className="scale-75" />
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
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-xl font-bold">Platform Settings</h2>
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">Profile</h3>
                  <div className="bg-sidebar-accent/10 p-5 rounded-2xl border border-white/5 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl font-bold border border-primary/20">AN</div>
                      <div className="flex-1 space-y-2">
                        <Input placeholder="Full Name" defaultValue="Alex Nova" className="h-10 text-sm" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Session Control</h3>
                  <div className="bg-sidebar-accent/10 p-5 rounded-2xl border border-white/5 space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-muted-foreground uppercase flex justify-between">Auto-Timeout <span>{platformSettings.sessionTimeout}m</span></label>
                      <input 
                        type="range" min="5" max="120" step="5"
                        value={platformSettings.sessionTimeout}
                        onChange={(e) => {
                          const next = { ...platformSettings, sessionTimeout: e.target.value };
                          setPlatformSettings(next);
                          autoSave("nova_platform", next);
                        }}
                        className="w-full h-1 bg-sidebar-accent rounded-lg appearance-none cursor-pointer accent-primary" 
                      />
                    </div>
                  </div>
                </div>
              </div>
              <Button className="h-11 px-8 text-sm font-bold" onClick={() => toast.success("Settings synced")}>Save Changes</Button>
            </div>
          </ErrorBoundary>
        );
      case "2fa":
        return (
          <ErrorBoundary>
            <div className="max-w-md mx-auto h-full flex flex-col justify-center py-10">
              {show2FASetup ? render2FASetup() : (
                <div className="text-center space-y-6 animate-in fade-in zoom-in-95">
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-xl ${is2FAEnabled ? 'bg-emerald-500/20 text-emerald-500' : 'bg-primary/10 text-primary'}`}>
                    {is2FAEnabled ? <Shield className="w-10 h-10" /> : <ShieldAlert className="w-10 h-10" />}
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold">{is2FAEnabled ? 'Protected' : 'Secure Your Account'}</h2>
                    <p className="text-muted-foreground text-sm">Add an extra layer of defense to your platform actions.</p>
                  </div>
                  <div className="pt-4">
                    {is2FAEnabled ? (
                      <Button variant="outline" className="h-11 px-8 rounded-xl hover:bg-destructive/10 hover:text-destructive" onClick={() => setShowDisable2FAModal(true)}>
                        Disable 2FA
                      </Button>
                    ) : (
                      <Button className="h-11 px-10 rounded-xl font-bold shadow-lg shadow-primary/20" onClick={() => setShow2FASetup(true)}>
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
        return <div className="h-full flex items-center justify-center text-muted-foreground text-sm italic">Under Development</div>;
    }
  };

  return (
    <AppShell className="p-0">
      <div className="h-screen bg-background overflow-hidden flex flex-col md:flex-row relative">
        <div className="md:hidden flex items-center justify-between p-4 border-b border-white/10 bg-sidebar/50 backdrop-blur-xl z-[60]">
           <div className="flex items-center gap-2 font-bold"><Shield className="text-primary w-5 h-5" /> NovaX</div>
           <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(true)} className="h-10 w-10"><Menu className="w-6 h-6" /></Button>
        </div>

        <div className={`fixed inset-0 bg-black/80 backdrop-blur-md z-[100] transition-opacity duration-300 md:hidden ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMobileMenuOpen(false)}>
          <div className={`absolute left-0 top-0 bottom-0 w-72 bg-sidebar transform transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`} onClick={e => e.stopPropagation()}>
             <SettingsSidebar />
             <Button variant="ghost" size="icon" className="absolute top-4 right-4 h-10 w-10" onClick={() => setIsMobileMenuOpen(false)}><X className="w-5 h-5" /></Button>
          </div>
        </div>

        <div className="hidden md:block shrink-0 border-r border-white/5">
          <SettingsSidebar />
        </div>

        <div className="flex-1 flex flex-col bg-background relative overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 md:p-12 lg:p-16 custom-scrollbar scroll-smooth">
            <div className="max-w-4xl mx-auto h-full">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>

      <Dialog open={showDisable2FAModal} onOpenChange={setShowDisable2FAModal}>
        <DialogContent className="bg-sidebar border-white/10 rounded-2xl p-6 max-w-sm">
          <DialogHeader className="space-y-3">
            <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center mx-auto"><ShieldAlert className="w-6 h-6 text-destructive" /></div>
            <DialogTitle className="text-xl font-bold text-center">Disable 2FA?</DialogTitle>
            <DialogDescription className="text-center text-sm">Your funds will be less secure. This action requires identity verification.</DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-col gap-2 mt-4">
            <Button variant="destructive" className="w-full h-10" onClick={() => { 
              setIs2FAEnabled(false); 
              localStorage.removeItem("nova_2fa"); 
              setShowDisable2FAModal(false); 
              toast.error("Security Disabled"); 
            }}>Confirm Disable</Button>
            <Button variant="ghost" className="w-full h-10" onClick={() => setShowDisable2FAModal(false)}>Keep Active</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}