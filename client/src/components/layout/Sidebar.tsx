import { Link, useLocation } from "wouter";
import { 
  Wallet, 
  User, 
  Lock, 
  ShieldCheck, 
  Blocks, 
  Smartphone, 
  Bell, 
  Settings, 
  LayoutDashboard,
  LineChart,
  LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "My accounts", href: "/settings/accounts", icon: Wallet },
  { name: "Personal details", href: "/settings/personal", icon: User },
  { name: "Change password", href: "/settings/password", icon: Lock },
  { name: "Two-Factor Auth", href: "/settings/2fa", icon: ShieldCheck, alert: "Account is not secure" },
  { name: "API integrations", href: "/settings/api", icon: Blocks },
  { name: "Device activity", href: "/settings/devices", icon: Smartphone },
  { name: "Notifications", href: "/settings/notifications", icon: Bell },
  { name: "Platform settings", href: "/settings/platform", icon: Settings },
];

export function SettingsSidebar() {
  const [location] = useLocation();

  return (
    <div className="w-64 flex flex-col border-r border-sidebar-border bg-sidebar h-full">
      <div className="p-6">
        <h2 className="text-xl font-display font-bold tracking-tight text-foreground">Settings</h2>
      </div>
      <nav className="flex-1 px-3 space-y-1">
        {navigation.map((item) => {
          // Allow /settings to match /settings/accounts
          const isActive = location === item.href || (item.href === '/settings/accounts' && location === '/settings');
          return (
            <Link key={item.name} href={item.href} className={cn(
                  "group flex items-center px-3 py-3 text-sm font-medium rounded-md transition-colors cursor-pointer",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-primary border-l-2 border-sidebar-primary"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
                )}>
                <item.icon
                  className={cn(
                    "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
                    isActive ? "text-sidebar-primary" : "text-muted-foreground group-hover:text-foreground"
                  )}
                  aria-hidden="true"
                />
                <div className="flex flex-col">
                  <span>{item.name}</span>
                  {item.alert && (
                    <span className="text-[10px] text-destructive font-normal mt-0.5">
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

export function MainSidebar() {
    const [location] = useLocation();

    const mainNav = [
        { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
        { name: "Analytics", href: "/analytics", icon: LineChart },
        { name: "Modules", href: "/modules", icon: Blocks },
        { name: "Wallet", href: "/wallet", icon: Wallet },
        { name: "Notifications", href: "/notifications", icon: Bell },
        { name: "Settings", href: "/settings/accounts", icon: Settings },
    ];

    return (
        <div className="w-16 flex flex-col items-center py-4 border-r border-border bg-background z-20">
            <div className="mb-8">
                <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold font-display">
                    N
                </div>
            </div>
            <nav className="flex-1 space-y-4 w-full px-2">
                {mainNav.map((item) => {
                     const isActive = location === item.href || (item.href !== '/' && location.startsWith(item.href));
                     return (
                        <Link key={item.name} href={item.href} className={cn(
                                "flex flex-col items-center justify-center p-2 rounded-lg transition-all w-full aspect-square cursor-pointer",
                                isActive 
                                    ? "text-primary bg-sidebar-accent" 
                                    : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/50"
                            )}>
                                <item.icon className="w-5 h-5" />
                                <span className="text-[10px] mt-1 font-medium hidden group-hover:block">{item.name}</span>
                        </Link>
                     )
                })}
            </nav>
            <div className="mt-auto pt-4 border-t border-border w-full px-2">
                <button className="flex flex-col items-center justify-center p-2 rounded-lg text-muted-foreground hover:text-foreground w-full hover:bg-sidebar-accent/50">
                    <LogOut className="w-5 h-5" />
                </button>
            </div>
        </div>
    )
}