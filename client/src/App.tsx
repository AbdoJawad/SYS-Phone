import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/lib/theme-provider";
import Home from "@/pages/Home";
import Products from "@/pages/Products";
import Reparation from "@/pages/Reparation";
import SpareParts from "@/pages/SpareParts";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/products" component={Products} />
      <Route path="/smartphones" component={Products} />
      <Route path="/ordinateurs" component={Products} />
      <Route path="/consoles" component={Products} />
      <Route path="/accessoires" component={Products} />
      <Route path="/reparation" component={Reparation} />
      <Route path="/pieces-detachees" component={SpareParts} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
