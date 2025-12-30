import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import SettingsPage from "@/pages/settings";
import AlertsPage from "@/pages/alerts";

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <Redirect to="/settings/accounts" />} />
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