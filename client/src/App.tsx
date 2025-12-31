import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import SettingsPage from "@/pages/settings";
import AlertsPage from "@/pages/alerts";
import DashboardPage from "@/pages/dashboard";
import AnalyticsPage from "@/pages/analytics";
import ModulesPage from "@/pages/modules";
import WalletPage from "@/pages/wallet";
import NotificationsPage from "@/pages/notifications";
import TradePage from "@/pages/trade";
import ReportsPage from "@/pages/reports";
import CalendarPage from "@/pages/calendar";
import DiscoverPage from "@/pages/discover";

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <Redirect to="/trade" />} />
      <Route path="/trade" component={TradePage} />
      <Route path="/discover" component={DiscoverPage} />
      <Route path="/dashboard" component={DashboardPage} />
      <Route path="/analytics" component={AnalyticsPage} />
      <Route path="/modules" component={ModulesPage} />
      <Route path="/wallet" component={WalletPage} />
      <Route path="/notifications" component={NotificationsPage} />
      <Route path="/reports" component={ReportsPage} />
      <Route path="/calendar" component={CalendarPage} />
      <Route path="/settings" component={() => <Redirect to="/settings/accounts" />} />
      <Route path="/settings/:tab" component={SettingsPage} />
      <Route path="/alerts" component={AlertsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;