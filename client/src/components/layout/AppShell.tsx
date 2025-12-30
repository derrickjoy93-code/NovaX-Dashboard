import { MainSidebar } from "./Sidebar";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: React.ReactNode;
  className?: string;
  hideMainSidebar?: boolean;
}

export function AppShell({ children, className, hideMainSidebar = false }: AppShellProps) {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-foreground">
      {!hideMainSidebar && <MainSidebar />}
      <main className={cn("flex-1 overflow-auto relative", className)}>
        {children}
      </main>
    </div>
  );
}