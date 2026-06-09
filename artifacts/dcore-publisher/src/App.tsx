import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { MainLayout } from "@/components/layout/MainLayout";

import Dashboard from "@/pages/dashboard";
import Projects from "@/pages/projects";
import NewProject from "@/pages/new-project";
import ProjectDetail from "@/pages/project-detail";
import ContentPacks from "@/pages/content-packs";
import ContentDetail from "@/pages/content-detail";
import StatusBoard from "@/pages/status-board";
import Integrations from "@/pages/integrations";
import GenerateHub from "@/pages/generate";
import Templates from "@/pages/templates";
import Calendar from "@/pages/calendar";

const queryClient = new QueryClient();

function Router() {
  return (
    <MainLayout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/projects" component={Projects} />
        <Route path="/projects/new" component={NewProject} />
        <Route path="/projects/:id" component={ProjectDetail} />
        <Route path="/generate" component={GenerateHub} />
        <Route path="/content" component={ContentPacks} />
        <Route path="/content/:id" component={ContentDetail} />
        <Route path="/calendar" component={Calendar} />
        <Route path="/status-board" component={StatusBoard} />
        <Route path="/templates" component={Templates} />
        <Route path="/integrations" component={Integrations} />
        <Route component={NotFound} />
      </Switch>
    </MainLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
