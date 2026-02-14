import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Overview from "./pages/about/Overview";
import MissionVision from "./pages/about/MissionVision";
import GoverningCouncil from "./pages/about/GoverningCouncil";
import OurTeam from "./pages/about/OurTeam";
import AwardsPage from "./pages/about/Awards";
import CertificatesPage from "./pages/about/Certificates";
import Financials from "./pages/about/Financials";
import MentalDisability from "./pages/whatwedo/MentalDisability";
import FreeFoodTravel from "./pages/whatwedo/FreeFoodTravel";
import ProfessionalTherapy from "./pages/whatwedo/ProfessionalTherapy";
import DisasterRelief from "./pages/whatwedo/DisasterRelief";
import Partners from "./pages/Partners";
import GetConnected from "./pages/GetConnected";
import Donate from "./pages/Donate";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about/overview" element={<Overview />} />
          <Route path="/about/mission-vision" element={<MissionVision />} />
          <Route path="/about/governing-council" element={<GoverningCouncil />} />
          <Route path="/about/our-team" element={<OurTeam />} />
          <Route path="/about/awards" element={<AwardsPage />} />
          <Route path="/about/certificates" element={<CertificatesPage />} />
          <Route path="/about/financials" element={<Financials />} />
          <Route path="/what-we-do/mental-disability" element={<MentalDisability />} />
          <Route path="/what-we-do/free-food-travel" element={<FreeFoodTravel />} />
          <Route path="/what-we-do/professional-therapy" element={<ProfessionalTherapy />} />
          <Route path="/what-we-do/disaster-relief" element={<DisasterRelief />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/get-connected" element={<GetConnected />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
