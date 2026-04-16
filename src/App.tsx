import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MetaPixelTracker from "./components/MetaPixelTracker";
import Index from "./pages/Index";
import CaseStudies from "./pages/CaseStudies";
import FounderV3 from "./pages/founderslander/FounderV3";
import FounderLogosLanding from "./pages/founderslander/FounderLogosLanding";
import FounderslanderThankYou from "./pages/founderslander/FounderslanderThankYou";
import NotFound from "./pages/NotFound";
import ProposalPage from "./proposals/ProposalPage";
import DeckPage from "./pages/deck/DeckPage";
import AgencyLandingPage from "./pages/AgencyLandingPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <MetaPixelTracker />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/founderslander" element={<FounderV3 />} />
          <Route path="/founderpage" element={<FounderLogosLanding />} />
          <Route path="/founderslander/thankyou" element={<FounderslanderThankYou />} />
          <Route path="/deck" element={<DeckPage />} />
          <Route path="/agency" element={<AgencyLandingPage />} />
          <Route path="/proposal/:proposalSlug" element={<ProposalPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
