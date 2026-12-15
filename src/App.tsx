import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Edition2026 from "./pages/Edition2026.tsx";
import TeacherSpace from "./pages/TeacherSpace.tsx";
import CompanySpace from "./pages/CompanySpace.tsx";
import Romania from "./pages/Romania.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/edition-2026" element={<Edition2026 />} />
          <Route path="/espace-enseignant" element={<TeacherSpace />} />
          <Route path="/espace-entreprise" element={<CompanySpace />} />
          <Route path="/en-roumanie" element={<Romania />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
