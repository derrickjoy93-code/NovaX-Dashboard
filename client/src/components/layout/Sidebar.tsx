import { AppShell } from "@/components/layout/AppShell";
import { Link, useLocation } from "wouter";
import { 
  LineChart, 
  LayoutDashboard, 
  Wallet, 
  Bell, 
  Calendar, 
  Settings, 
  MessageSquare,
  BarChart3,
  LogOut,
  ChevronRight,
  TrendingUp,
  FileText
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Trade", href: "/trade", icon: LineChart },
  { name: "Discover", href: "/discover", icon: BarChart3 },
  { name: "Charts", href: "/charts", icon: LayoutDashboard },
  { name: "Portfolio", href: "/portfolio", icon: Wallet },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "Calendar", href: "/calendar", icon: Calendar },
  { name: "All alerts", href: "/alerts", icon: Bell },
];

const bottomNav = [
  { name: "Live Chat", href: "/chat", icon: MessageSquare },
  { name: "Settings", href: "/settings/accounts", icon: Settings },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="w-16 md:w-20 flex flex-col border-r border-[#2a2a2a] bg-[#1a1a1a] h-full z-50">
      <div className="p-4 mb-4 flex justify-center">
        <div className="w-8 h-8 rounded bg-[#F2994A] flex items-center justify-center text-black font-bold font-display shadow-lg shadow-primary/10">
          N
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-2">
        {navigation.map((item) => {
          const isActive = location === item.href || (item.href !== '/trade' && location.startsWith(item.href));
          return (
            <Link key={item.name} href={item.href}>
              <div className={cn(
                "group relative flex flex-col items-center justify-center p-2.5 rounded-lg transition-all cursor-pointer aspect-square",
                isActive 
                  ? "text-primary bg-[#F2994A]/10 border border-[#F2994A]/20" 
                  : "text-muted-foreground hover:text-white hover:bg-[#252525]"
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

      <div className="mt-auto p-2 space-y-1 border-t border-[#2a2a2a]">
        {bottomNav.map((item) => (
          <Link key={item.name} href={item.href}>
            <div className="group flex flex-col items-center justify-center p-2.5 rounded-lg text-muted-foreground hover:text-white hover:bg-[#252525] cursor-pointer aspect-square">
              <item.icon className="w-5 h-5" />
              <span className="text-[9px] mt-1 font-bold uppercase tracking-tighter text-center leading-none">
                {item.name}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}