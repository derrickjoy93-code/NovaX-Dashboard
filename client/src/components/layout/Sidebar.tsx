import { Link, useLocation } from "wouter";
import { 
  Wallet, 
  Bell, 
  Calendar, 
  Settings, 
  MessageSquare,
  BarChart3,
  LogOut,
  ChevronRight,
  TrendingUp,
  FileText,
  User,
  Lock,
  ShieldCheck,
  Blocks,
  Smartphone
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  theme?: 'dark' | 'light';
}

const mainNavigation = [
  { name: "Discover", href: "/discover", icon: BarChart3 },
  { name: "Portfolio", href: "/wallet", icon: Wallet },
  { name: "Analytics", href: "/analytics", icon: TrendingUp },
  { name: "Modules", href: "/modules", icon: Blocks },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "Calendar", href: "/calendar", icon: Calendar },
  { name: "All alerts", href: "/alerts", icon: Bell },
];

const bottomNav = [
  { name: "Live Chat", type: "chat", icon: MessageSquare },
  { name: "Settings", href: "/settings/accounts", icon: Settings },
];

const settingsNavigation = [
  { name: "My accounts", href: "/settings/accounts", icon: Wallet },
  { name: "Personal details", href: "/settings/personal", icon: User },
  { name: "Change password", href: "/settings/password", icon: Lock },
  { name: "Two-Factor Auth", href: "/settings/2fa", icon: ShieldCheck, alert: "Account is not secure" },
  { name: "API integrations", href: "/settings/api", icon: Blocks },
  { name: "Device activity", href: "/settings/devices", icon: Smartphone },
  { name: "Notifications", href: "/settings/notifications", icon: Bell },
  { name: "Platform settings", href: "/settings/platform", icon: Settings },
];

export function Sidebar({ theme = 'dark' }: SidebarProps) {
  const [location] = useLocation();

  const handleChatClick = () => {
    window.dispatchEvent(new CustomEvent('open-nova-chat'));
  };

  return (
    <div className={cn(
      "w-16 md:w-20 flex flex-col border-r h-full z-50 transition-colors duration-300",
      theme === 'dark' ? "bg-[#1a1a1a] border-[#2a2a2a]" : "bg-white border-[#eee]"
    )}>
      <div className="p-4 mb-4 flex justify-center">
        <div className="w-8 h-8 rounded bg-[#F2994A] flex items-center justify-center text-black font-bold font-display shadow-lg shadow-primary/10">
          N
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-2">
        {mainNavigation.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <div className={cn(
                "group relative flex flex-col items-center justify-center p-2.5 rounded-lg transition-all cursor-pointer aspect-square",
                isActive 
                  ? "text-[#F2994A] bg-[#F2994A]/10 border border-[#F2994A]/20" 
                  : cn(
                      "text-muted-foreground transition-colors duration-200",
                      theme === 'dark' ? "hover:text-white hover:bg-[#252525]" : "hover:text-black hover:bg-slate-100"
                    )
              )}>
                <item.icon className={cn("w-5 h-5", isActive && "text-[#F2994A]")} />
                <span className="text-[9px] mt-1 font-bold uppercase tracking-tighter text-center leading-none">
                  {item.name}
                </span>
                {isActive && (
                  <div className="absolute left-0 top-1/4 bottom-1/4 w-0.5 bg-[#F2994A] rounded-full" />
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className={cn(
        "mt-auto p-2 space-y-1 border-t transition-colors duration-300",
        theme === 'dark' ? "border-[#2a2a2a]" : "border-[#eee]"
      )}>
        {bottomNav.map((item) => {
          const isActive = item.href ? location.startsWith(item.href) : false;
          
          const Content = (
            <div 
              onClick={item.type === 'chat' ? handleChatClick : undefined}
              className={cn(
                "group flex flex-col items-center justify-center p-2.5 rounded-lg text-muted-foreground cursor-pointer aspect-square transition-colors",
                isActive 
                  ? "text-[#F2994A] bg-[#F2994A]/10" 
                  : theme === 'dark' ? "hover:text-white hover:bg-[#252525]" : "hover:text-black hover:bg-slate-100"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive && "text-[#F2994A]")} />
              <span className="text-[9px] mt-1 font-bold uppercase tracking-tighter text-center leading-none">
                {item.name}
              </span>
            </div>
          );

          return item.href ? (
            <Link key={item.name} href={item.href}>{Content}</Link>
          ) : (
            <div key={item.name}>{Content}</div>
          );
        })}
      </div>
    </div>
  );
}

export function SettingsSidebar() {
  const [location] = useLocation();

  return (
    <div className="w-64 flex flex-col border-r border-[#2a2a2a] bg-[#1a1a1a] h-full">
      <div className="p-6 border-b border-[#2a2a2a]">
        <h2 className="text-lg font-display font-bold tracking-tight text-white uppercase">Settings</h2>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {settingsNavigation.map((item) => {
          const isActive = location === item.href || (item.href === '/settings/accounts' && location === '/settings');
          return (
            <Link key={item.name} href={item.href} className={cn(
                  "group flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-all cursor-pointer",
                  isActive
                    ? "bg-[#F2994A]/10 text-[#F2994A] border border-[#F2994A]/20 shadow-lg shadow-primary/5"
                    : "text-muted-foreground hover:bg-[#252525] hover:text-white"
                )}>
                <item.icon
                  className={cn(
                    "mr-3 h-4.5 w-4.5 flex-shrink-0 transition-colors",
                    isActive ? "text-[#F2994A]" : "text-muted-foreground group-hover:text-white"
                  )}
                />
                <div className="flex flex-col">
                  <span className="font-bold tracking-tight">{item.name}</span>
                  {item.alert && (
                    <span className="text-[10px] text-rose-500 font-bold mt-0.5 uppercase">
                      {item.alert}
                    </span>
                  )}
                </div>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}