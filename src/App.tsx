import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProjectPage from "./pages/ProjectPage";
import FlowPage from "./pages/FlowPage";
import MaturityPage from "./pages/MaturityPage";
import ValuePage from "./pages/ValuePage";
import SalesPage from "./pages/SalesPage";
import FinancePage from "./pages/FinancePage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/sales" replace />} />
          <Route path="/project" element={<ProjectPage />} />
          <Route path="/sales" element={<SalesPage />} />
          <Route path="/flow" element={<FlowPage />} />
          <Route path="/maturity" element={<MaturityPage />} />
          <Route path="/value" element={<ValuePage />} />
          <Route path="/finance" element={<FinancePage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
