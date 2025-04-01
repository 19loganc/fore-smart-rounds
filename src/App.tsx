
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { GolfProvider } from "@/contexts/GolfContext";
import { useEffect } from "react";
import { initializeMapKit, configureForXcode } from "@/utils/xcode-compatibility";

import HomePage from "./pages/HomePage";
import CoursesPage from "./pages/CoursesPage";
import PlayPage from "./pages/PlayPage";
import StatsPage from "./pages/StatsPage";
import SettingsPage from "./pages/SettingsPage";
import NotFound from "./pages/NotFound";
import NavBar from "./components/NavBar";

const queryClient = new QueryClient();

// AppContent component to handle per-route logic after navigation
const AppContent = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  useEffect(() => {
    // Initialize MapKit when app starts
    initializeMapKit();
    
    // Configure app for Xcode environment
    configureForXcode();
  }, []);
  
  // Determine if we should show the navbar
  const hideNavBarRoutes = ['/play-fullscreen']; // Routes where navbar should be hidden
  const showNavBar = !hideNavBarRoutes.includes(location.pathname);
  
  return (
    <div className="min-h-screen pb-16">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/play" element={<PlayPage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {showNavBar && <NavBar />}
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <GolfProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </GolfProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
