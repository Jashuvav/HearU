import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import { Login, Signup } from "./pages/Auth";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import { GoogleOAuthProvider } from '@react-oauth/google';
import VideoCall from "./pages/VideoCall";
import Chat from "./pages/Chat";
import Safety from "./pages/Safety";
import Support from "./pages/Support";
import Chess from "./pages/games/Chess";
import FruitSlice from "./pages/games/FruitSlice";
import Racing from "./pages/games/Racing";


const queryClient = new QueryClient();
const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID_HERE"; // TODO: Replace with your actual Google OAuth Client ID

const App = () => (
  <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/about" element={<About />} />
            <Route path="/videocall" element={<VideoCall />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/safety" element={<Safety />} />
            <Route path="/support" element={<Support />} />
            <Route path="/games/chess" element={<Chess />} />
            <Route path="/games/fruit-slice" element={<FruitSlice />} />
            <Route path="/games/racing" element={<Racing />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </GoogleOAuthProvider>
);

export default App;
