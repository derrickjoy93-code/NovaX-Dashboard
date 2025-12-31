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
  Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";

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
    <div className="space-y-6">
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
            <h2 className="text-xl font-bold text-black">Account status</h2>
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
    <div className="space-y-4">
      <div className="bg-white rounded-xl p-8 border border-black/5 relative overflow-hidden">
        <div className="flex justify-between items-start mb-4">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-black">Personal details</h2>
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
          <h2 className="text-xl font-bold text-black">Closing your account?</h2>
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
    <div className="bg-white rounded-xl p-8 border border-black/5">
      <h2 className="text-xl font-bold text-black mb-6">Change password</h2>
      <div className="space-y-4 max-w-md">
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-tight text-muted-foreground">Current password</label>
          <input type="password" placeholder="••••••••" className="w-full bg-[#f8f9fa] border border-black/5 rounded-lg p-3 text-sm focus:outline-none focus:border-primary/30" />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-tight text-muted-foreground">New password</label>
          <input type="password" className="w-full bg-[#f8f9fa] border border-black/5 rounded-lg p-3 text-sm focus:outline-none focus:border-primary/30" />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-tight text-muted-foreground">Confirm new password</label>
          <input type="password" className="w-full bg-[#f8f9fa] border border-black/5 rounded-lg p-3 text-sm focus:outline-none focus:border-primary/30" />
        </div>
        <Button className="w-full mt-4 bg-primary text-black font-bold h-12 uppercase text-xs tracking-widest">Update password</Button>
      </div>
    </div>
  );
}

function TwoFactorAuthTab() {
  return (
    <div className="bg-white rounded-xl p-8 border border-black/5">
      <div className="flex items-start justify-between mb-8">
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-black">Two-Factor Authentication</h2>
          <div className="flex items-center gap-2 text-rose-500 font-bold text-[10px] uppercase tracking-tight">
            <AlertCircle className="w-3.5 h-3.5" />
            Account is not secure
          </div>
        </div>
        <ShieldCheck className="w-10 h-10 text-slate-200" />
      </div>
      
      <p className="text-sm text-muted-foreground mb-8 max-w-lg leading-relaxed">
        Two-factor authentication (2FA) adds an extra layer of security to your account. To log in, you will need to enter your password and a unique code generated by an app on your mobile device.
      </p>

      <Button className="bg-primary text-black font-bold px-8 uppercase text-xs tracking-widest h-12">Enable 2FA</Button>
    </div>
  );
}

function ApiIntegrationsTab() {
  return (
    <div className="bg-white rounded-xl p-8 border border-black/5">
      <div className="mb-10">
        <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center mb-6">
          <Blocks className="w-6 h-6 text-amber-600" />
        </div>
        <h2 className="text-xl font-bold text-black mb-2">API integrations</h2>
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
    <div className="bg-white rounded-xl p-8 border border-black/5">
      <h2 className="text-xl font-bold text-black mb-1">Device activity</h2>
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
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-black">Notifications</h2>
      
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
    <div className="space-y-4">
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
      <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tight block">{label}</span>
      <span className={cn("text-xs font-black text-black", valueClassName)}>{value}</span>
    </div>
  );
}

function DetailField({ label, value }: { label: string, value: string }) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-tight block">{label}</label>
      <div className="bg-[#f8f9fa] border border-black/5 rounded-lg p-3 text-sm text-[#444] font-medium leading-relaxed">
        {value}
      </div>
    </div>
  );
}

function NotificationSection({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="space-y-3 pt-4">
      <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">{title}</h3>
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
        <h4 className="font-bold text-sm text-black">{title}</h4>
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
    <div className="bg-[#f8f9fa] rounded-xl p-8 border border-black/5">
      <div className="space-y-1 mb-2">
        <h2 className="text-xl font-bold text-black">{title}</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
      </div>
      {children}
    </div>
  );
}

function ChevronDown(props: any) {
  return (
    <svg 
      {...props} 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6"/>
    </svg>
  );
}