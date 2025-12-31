import { useParams, Link } from "wouter";
import { AppShell } from "@/components/layout/AppShell";
import { SettingsSidebar } from "@/components/layout/Sidebar";
import { 
  Wallet, 
  User, 
  Lock, 
  ShieldCheck, 
  Blocks, 
  Smartphone, 
  Bell, 
  Settings,
  AlertCircle,
  ChevronRight,
  Plus,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  LogOut,
  Globe,
  Monitor,
  Search,
  Filter,
  Calendar,
  ChevronDown,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";

export default function SettingsPage() {
  const { tab } = useParams();

  return (
    <AppShell className="flex">
      <SettingsSidebar />
      <div className="flex-1 overflow-y-auto bg-[#f5f5f5] p-8">
        <div className="max-w-3xl mx-auto space-y-6">
          {tab === "accounts" && <MyAccountsTab />}
          {tab === "personal" && <PersonalDetailsTab />}
          {tab === "password" && <ChangePasswordTab />}
          {tab === "2fa" && <TwoFactorAuthTab />}
          {tab === "api" && <ApiIntegrationsTab />}
          {tab === "devices" && <DeviceActivityTab />}
          {tab === "notifications" && <NotificationsTab />}
          {tab === "platform" && <PlatformSettingsTab />}
        </div>
      </div>
    </AppShell>
  );
}

function MyAccountsTab() {
  const [activeSubTab, setActiveSubTab] = useState<'live' | 'demo'>('demo');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex gap-2">
        <button 
          onClick={() => setActiveSubTab('live')}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-bold transition-all",
            activeSubTab === 'live' ? "bg-white shadow-sm text-black" : "text-muted-foreground hover:text-black"
          )}
        >
          Live accounts
        </button>
        <button 
          onClick={() => setActiveSubTab('demo')}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-bold transition-all",
            activeSubTab === 'demo' ? "bg-white shadow-sm text-black" : "text-muted-foreground hover:text-black"
          )}
        >
          Demo accounts
        </button>
      </div>

      {activeSubTab === 'live' ? (
        <div className="bg-white rounded-xl p-8 border border-black/5 flex flex-col items-center justify-between">
          <div className="w-full flex justify-between items-center mb-12">
            <h2 className="text-xl font-bold text-black font-display">Account status</h2>
            <div className="flex items-center gap-2 bg-rose-50 text-rose-500 px-3 py-1.5 rounded-md border border-rose-100">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-tight">Not verified</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-6 border border-black/5">
            <div className="flex items-start justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-100 rounded-lg">
                  <Wallet className="w-5 h-5 text-slate-400" />
                </div>
                <div>
                  <h3 className="font-bold text-black flex items-center gap-2">
                    Demo - GBP
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </h3>
                  <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-tight">CFD</span>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-blue-50 text-blue-500 px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-tight">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Active
              </div>
            </div>

            <div className="grid grid-cols-4 gap-8 mb-8">
              <StatItem label="Available" value="£1,000.00" />
              <StatItem label="Equity" value="£1,000.00" />
              <StatItem label="P&L" value="£0" valueClassName="text-blue-500" />
              <StatItem label="Margin" value="£0" />
            </div>

            <div className="flex gap-4 pt-6 border-t border-slate-50">
              <div className="p-2.5 rounded-full border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors">
                <Smartphone className="w-4 h-4 text-slate-400" />
              </div>
              <div className="p-2.5 rounded-full border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors">
                <Settings className="w-4 h-4 text-slate-400" />
              </div>
              <div className="p-2.5 rounded-full border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors">
                <Plus className="w-4 h-4 text-slate-400" />
              </div>
            </div>
          </div>

          <Button variant="outline" className="w-full py-8 border-dashed border-2 text-primary hover:text-primary hover:bg-primary/5 font-bold text-sm bg-white">
            <Plus className="w-4 h-4 mr-2" />
            Add Demo account
          </Button>
        </div>
      )}
    </div>
  );
}

function PersonalDetailsTab() {
  return (
    <div className="space-y-4 animate-in fade-in duration-500">
      <div className="bg-white rounded-xl p-8 border border-black/5 relative overflow-hidden">
        <div className="flex justify-between items-start mb-4">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-black font-display">Personal details</h2>
            <p className="text-sm text-muted-foreground max-w-md">
              This is the information you provided during registration. To update this information please <span className="text-primary font-bold cursor-pointer hover:underline">contact support.</span>
            </p>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg">
             <User className="w-8 h-8 text-slate-300" />
          </div>
        </div>

        <div className="space-y-6 mt-10">
          <DetailField label="Email" value="sallymont22@gmail.com" />
          <DetailField label="Date of birth" value="28 July 1971" />
          <DetailField label="Address" value="15911 Frontier Road 15911 , Stagecoach, 77355, United Kingdom" />
        </div>
      </div>

      <div className="bg-white rounded-xl p-8 border border-black/5 flex justify-between items-center group cursor-pointer hover:bg-slate-50 transition-colors">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-black font-display">Closing your account?</h2>
          <div className="flex items-start gap-3 mt-4 bg-slate-50 p-6 rounded-xl border border-slate-100">
            <AlertCircle className="w-5 h-5 text-slate-400 mt-0.5" />
            <div className="text-xs text-muted-foreground space-y-3 leading-relaxed">
              <p>We're sorry to see you go.</p>
              <p>Just so you know, you won't be able to log in again - even to demo.</p>
              <p>We'll keep <span className="text-primary/70 font-bold underline cursor-pointer">some of your data</span> as required by law.</p>
            </div>
          </div>
          <Button variant="outline" className="mt-6 border-rose-200 text-rose-500 font-bold hover:bg-rose-50 hover:text-rose-600">
            Close account
          </Button>
        </div>
        <div className="opacity-10 group-hover:opacity-20 transition-opacity">
          <LogOut className="w-24 h-24" />
        </div>
      </div>
    </div>
  );
}

function ChangePasswordTab() {
  return (
    <div className="bg-white rounded-xl p-8 border border-black/5 animate-in fade-in duration-500">
      <h2 className="text-xl font-bold text-black font-display mb-6">Change password</h2>
      <div className="space-y-4 max-w-md">
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-tight text-muted-foreground">Current password</label>
          <input type="password" placeholder="••••••••" className="w-full bg-[#f8f9fa] border border-black/5 rounded-lg p-3 text-sm focus:outline-none focus:border-primary/30 transition-all" />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-tight text-muted-foreground">New password</label>
          <input type="password" className="w-full bg-[#f8f9fa] border border-black/5 rounded-lg p-3 text-sm focus:outline-none focus:border-primary/30 transition-all" />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-tight text-muted-foreground">Confirm new password</label>
          <input type="password" className="w-full bg-[#f8f9fa] border border-black/5 rounded-lg p-3 text-sm focus:outline-none focus:border-primary/30 transition-all" />
        </div>
        <Button className="w-full mt-4 bg-primary text-black font-bold h-12 uppercase text-xs tracking-widest hover:bg-primary/90">Update password</Button>
      </div>
    </div>
  );
}

function TwoFactorAuthTab() {
  const [step, setStep] = useState(0);

  const renderStep = () => {
    switch(step) {
      case 0:
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-[#F2994A]/10 rounded-2xl flex items-center justify-center border border-[#F2994A]/20">
                <ShieldCheck className="w-8 h-8 text-[#F2994A]" />
              </div>
              <h2 className="text-2xl font-bold text-black font-display">How Two-Factor authentication works</h2>
            </div>
            
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
              We recommend to enable two-factor authentication (2FA) to protect your account in case someone gets your password.
            </p>

            <ul className="space-y-6">
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2 shrink-0" />
                <p className="text-sm text-[#444] font-medium leading-relaxed">When logging in, you will need to provide an extra code after your password</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2 shrink-0" />
                <p className="text-sm text-[#444] font-medium leading-relaxed">Your code will be generated in a separate authenticator app</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2 shrink-0" />
                <p className="text-sm text-[#444] font-medium leading-relaxed">Once you enter the code, we'll know it's really you</p>
              </li>
            </ul>

            <Button 
              onClick={() => setStep(1)}
              className="bg-[#F2994A]/90 text-white font-bold px-8 h-12 hover:bg-[#F2994A]"
            >
              Get the 2FA app
            </Button>
          </div>
        );
      case 1:
        return (
          <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
            <h2 className="text-2xl font-bold text-black font-display">1. Install 2FA app</h2>
            <p className="text-sm text-muted-foreground">Please, install Google Authenticator on your phone</p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col items-center gap-6">
                <div className="bg-white p-2 rounded-lg shadow-sm border border-slate-100">
                  <div className="w-32 h-32 bg-slate-100 flex items-center justify-center font-mono text-[10px] text-slate-400">QR CODE</div>
                </div>
                <div className="w-full bg-black rounded-lg py-2.5 flex items-center justify-center gap-2 text-white font-bold text-xs uppercase cursor-pointer hover:bg-black/90 transition-colors">
                  <ExternalLink className="w-3.5 h-3.5" />
                  App Store
                </div>
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col items-center gap-6">
                <div className="bg-white p-2 rounded-lg shadow-sm border border-slate-100">
                  <div className="w-32 h-32 bg-slate-100 flex items-center justify-center font-mono text-[10px] text-slate-400">QR CODE</div>
                </div>
                <div className="w-full bg-black rounded-lg py-2.5 flex items-center justify-center gap-2 text-white font-bold text-xs uppercase cursor-pointer hover:bg-black/90 transition-colors">
                  <ExternalLink className="w-3.5 h-3.5" />
                  Google Play
                </div>
              </div>
            </div>

            <Button 
              onClick={() => setStep(2)}
              className="bg-[#F2994A]/90 text-white font-bold px-8 h-12 hover:bg-[#F2994A]"
            >
              I have the app
            </Button>
          </div>
        );
      case 2:
        return (
          <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
            <h2 className="text-2xl font-bold text-black font-display">2. Scan the QR code</h2>
            <p className="text-sm text-muted-foreground">Launch Google Authenticator app on your phone and scan QR code.</p>
            
            <div className="bg-slate-100/50 p-8 rounded-2xl flex items-center gap-8 border border-slate-200/50">
              <div className="bg-white p-2 rounded-lg shadow-sm border border-slate-100">
                <div className="w-32 h-32 bg-slate-100 flex items-center justify-center font-mono text-[10px] text-slate-400">QR CODE</div>
              </div>
              <div className="flex-1 space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Or enter code manually</label>
                  <div className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-lg group hover:border-primary/30 transition-all">
                    <span className="text-sm font-mono font-bold text-black tracking-widest">DO3G3TM7RMUOJSOX</span>
                    <LogOut className="w-4 h-4 text-slate-300 cursor-pointer hover:text-primary transition-colors rotate-180" />
                  </div>
                </div>
                <p className="text-[10px] text-muted-foreground leading-relaxed italic">
                  Please, backup this key to restore 2FA if you lose access to Google Authenticator app.
                </p>
              </div>
            </div>

            <Button 
              onClick={() => setStep(3)}
              className="bg-[#F2994A]/90 text-white font-bold px-12 h-12 hover:bg-[#F2994A]"
            >
              Next
            </Button>
          </div>
        );
      case 3:
        return (
          <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
            <h2 className="text-2xl font-bold text-black font-display">3. Secure your account</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Once you enable this feature, you will need your security app every time you log in.
            </p>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-[#333] tracking-tight">Enter the 6-digits code from your 2FA app.</label>
                <div className="relative">
                  <Input 
                    placeholder="Code" 
                    className="h-14 bg-white border-slate-200 text-lg font-mono tracking-[0.5em] pl-4 focus:ring-primary/20" 
                  />
                  <X className="w-4 h-4 text-slate-300 absolute right-4 top-5 cursor-pointer hover:text-black" />
                </div>
                <p className="text-[10px] text-muted-foreground">A new code is generated every 30 seconds.</p>
              </div>

              <Button disabled className="w-40 h-12 bg-slate-100 text-slate-400 font-bold border-none cursor-not-allowed">
                Enable 2FA
              </Button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="bg-white rounded-xl p-12 border border-black/5 min-h-[500px] flex flex-col justify-center">
      {renderStep()}
    </div>
  );
}

function ApiIntegrationsTab() {
  return (
    <div className="bg-white rounded-xl p-8 border border-black/5 animate-in fade-in duration-500">
      <div className="mb-10">
        <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center mb-6">
          <Blocks className="w-6 h-6 text-amber-600" />
        </div>
        <h2 className="text-xl font-bold text-black font-display mb-2">API integrations</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          You can generate API key with Trade permission only.
        </p>
      </div>

      <div className="text-sm text-muted-foreground">
        Please check out <span className="text-primary font-bold cursor-pointer hover:underline">FAQ</span> and <span className="text-primary font-bold cursor-pointer hover:underline">API docs</span> for more information.
      </div>
    </div>
  );
}

function DeviceActivityTab() {
  return (
    <div className="bg-white rounded-xl p-8 border border-black/5 animate-in fade-in duration-500">
      <h2 className="text-xl font-bold text-black font-display mb-1">Device activity</h2>
      <p className="text-xs text-muted-foreground font-bold uppercase tracking-tight mt-6 mb-4">Active sessions</p>

      <div className="bg-[#f8f9fa] rounded-xl p-4 flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-all border border-black/5">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center">
            <Smartphone className="w-5 h-5 text-indigo-500" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-black">Windows 10, Chrome</h4>
            <div className="flex items-center gap-2 text-[10px] font-bold">
              <span className="text-blue-500">Active now</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-400">Ibadan, Nigeria</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-emerald-500 text-[10px] font-bold uppercase tracking-tight">
             <CheckCircle2 className="w-3.5 h-3.5" />
             Successful log in
          </div>
          <ChevronRight className="w-4 h-4 text-slate-300" />
        </div>
      </div>
    </div>
  );
}

function NotificationsTab() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h2 className="text-xl font-bold text-black font-display">Notifications</h2>
      
      <NotificationSection title="Marketing">
        <NotificationItem 
          title="Education and trading strategies" 
          desc="Become a better trader and build your strategy with our free educational materials, guides and videos"
        />
        <NotificationItem 
          title="Webinar announcement" 
          desc="Follow our webinars for exclusive insights from industry experts and trading veterans"
        />
        <NotificationItem 
          title="Trading conditions changes" 
          desc="Trading conditions changes notify you immediately about any useful updates, for example trading hours"
          disabled
        />
        <NotificationItem 
          title="Weekly news ahead on Monday" 
          desc="Our Week Ahead every Monday offers you a calendar of the week's most important economic events"
        />
      </NotificationSection>

      <div className="bg-[#f8f9fa] rounded-xl p-6 border border-black/5">
        <div className="flex items-start gap-4">
          <AlertCircle className="w-5 h-5 text-slate-400 mt-1" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            In compliance with regulatory requirements we will always send you push notifications and email regarding margin calls, close-outs as well as money transfers.
          </p>
        </div>
      </div>

      <NotificationSection title="Communication">
        <div className="bg-white rounded-xl p-6 border border-black/5 space-y-4">
          <h4 className="font-bold text-sm text-black">Direct communication by personal manager</h4>
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded border-2 border-primary bg-primary flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-black" />
                </div>
                <span className="text-xs font-bold text-black">Phone</span>
             </div>
          </div>
        </div>
      </NotificationSection>

      <div className="pt-4 flex flex-col items-center gap-4">
        <p className="text-[10px] text-muted-foreground text-center max-w-sm">
          If you want to stop receiving all emails from us, tap on "Unsubscribe from all" button below. It may sting for a while, but we'll get over it eventually.
        </p>
        <Button variant="outline" className="text-primary font-bold border-primary/20 hover:bg-primary/5">
          Unsubscribe from all
        </Button>
      </div>
    </div>
  );
}

function PlatformSettingsTab() {
  return (
    <div className="space-y-4 animate-in fade-in duration-500">
      <PlatformCard title="Display settings" desc="Language settings will be applied for all capital.com apps.">
        <div className="flex flex-col gap-2 mt-4">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Language</label>
          <div className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-lg group cursor-pointer hover:border-primary/30 transition-all">
            <div className="flex items-center gap-3">
              <Globe className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-bold text-black">English</span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-300" />
          </div>
        </div>
      </PlatformCard>

      <PlatformCard title="Timezone" desc="Timezone is turned on individually for each device.">
        <div className="space-y-4 mt-6">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Timezone</label>
            <div className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-lg group cursor-pointer hover:border-primary/30 transition-all">
              <span className="text-sm font-bold text-black">Chicago (GMT -06:00)</span>
              <ChevronDown className="w-4 h-4 text-slate-300" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded border border-slate-200" />
            <span className="text-xs font-bold text-black">Set timezone automatically</span>
          </div>
        </div>
      </PlatformCard>

      <PlatformCard title="Chart defaults" desc="This will be applied for every new market opened.">
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="flex flex-col gap-2">
             <label className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Timeframe</label>
             <div className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-lg">
                <span className="text-sm font-bold text-black">1H</span>
                <ChevronDown className="w-4 h-4 text-slate-300" />
             </div>
          </div>
          <div className="flex flex-col gap-2">
             <label className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Chart Type</label>
             <div className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-lg">
                <span className="text-sm font-bold text-black">Candles</span>
                <ChevronDown className="w-4 h-4 text-slate-300" />
             </div>
          </div>
        </div>
      </PlatformCard>
    </div>
  );
}

// Helper Components
function StatItem({ label, value, valueClassName }: { label: string, value: string, valueClassName?: string }) {
  return (
    <div className="space-y-1">
      <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tight block font-display">{label}</span>
      <span className={cn("text-xs font-black text-black", valueClassName)}>{value}</span>
    </div>
  );
}

function DetailField({ label, value }: { label: string, value: string }) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-tight block font-display">{label}</label>
      <div className="bg-[#f8f9fa] border border-black/5 rounded-lg p-3 text-sm text-[#444] font-medium leading-relaxed">
        {value}
      </div>
    </div>
  );
}

function NotificationSection({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="space-y-3 pt-4">
      <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1 font-display">{title}</h3>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function NotificationItem({ title, desc, disabled }: { title: string, desc: string, disabled?: boolean }) {
  return (
    <div className={cn(
      "bg-white rounded-xl p-6 border border-black/5 flex flex-col gap-4",
      disabled && "opacity-60"
    )}>
      <div className="space-y-1">
        <h4 className="font-bold text-sm text-black font-display">{title}</h4>
        <p className="text-[10px] text-muted-foreground leading-relaxed">{desc}</p>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
           <div className="w-4 h-4 rounded border-2 border-primary bg-primary flex items-center justify-center">
             <CheckCircle2 className="w-3 h-3 text-black" />
           </div>
           <span className="text-xs font-bold text-black">Email</span>
        </div>
        <div className="flex items-center gap-2">
           <div className="w-4 h-4 rounded border-2 border-primary bg-primary flex items-center justify-center">
             <CheckCircle2 className="w-3 h-3 text-black" />
           </div>
           <span className="text-xs font-bold text-black">Push notification</span>
        </div>
      </div>
    </div>
  );
}

function PlatformCard({ title, desc, children }: { title: string, desc: string, children: React.ReactNode }) {
  return (
    <div className="bg-[#f8f9fa] rounded-xl p-8 border border-black/5 transition-all">
      <div className="space-y-1 mb-2">
        <h2 className="text-xl font-bold text-black font-display">{title}</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
      </div>
      {children}
    </div>
  );
}
