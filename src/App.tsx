import { ThemeProvider } from "@/context/theme-context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

import ProtectedRoute from "@/routes/ProtectedRoute";

import Index from "./pages/Index";
import ReadLater from "./pages/ReadLater";
import Annotated from "./pages/Annotated";
import TrainAlexandre from "./pages/TrainAlexandre";
import Feed from "./pages/Feeds";
import AddFeeds from "./pages/AddFeeds";
import SearchPage from "./pages/Search";
import Tools from "./pages/Tools";
import Help from "./pages/Help";
import SynthesisSettings from "./pages/SynthesisSettings";
import AuthPage from "./pages/AuthPage";
import VerifyEmail from "./pages/VerifyEmail";
import SourcePage from "./pages/SourcePage";
import TwoFactorsAuthenticate from "./pages/2FAPage";
import Twofactorverifypage from "@/components/Twofactorverify";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const P = ({ children }: { children: React.ReactNode }) => (
  <ProtectedRoute>{children}</ProtectedRoute>
);

export default function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />

          <BrowserRouter
            future={{
              v7_startTransition: true,
              v7_relativeSplatPath: true,
            }}
          >
            <Routes>
              {/* Routes publiques */}
              <Route
                path="/connexion"
                element={<AuthPage initialMode="login" />}
              />

              <Route
                path="/inscription"
                element={<AuthPage initialMode="signup" />}
              />

              <Route
                path="/verifier-email"
                element={<VerifyEmail />}
              />

              {/* Routes protégées */}

              <Route
                path="/"
                element={
                  <P>
                    <Index />
                  </P>
                }
              />

              <Route
                path="/a-lire-plus-tard"
                element={
                  <P>
                    <ReadLater />
                  </P>
                }
              />

              <Route
                path="/parametres/methode-connexion"
                element={
                  <P>
                    <TwoFactorsAuthenticate />
                  </P>
                }
              />

              <Route
                path="/connection-double-fateurs"
                element={
                  <P>
                    <Twofactorverifypage />
                  </P>
                }
              />

              <Route
                path="/annotes"
                element={
                  <P>
                    <Annotated />
                  </P>
                }
              />

              <Route
                path="/entrainer-alexandre"
                element={
                  <P>
                    <TrainAlexandre />
                  </P>
                }
              />

              <Route
                path="/flux/:slug"
                element={
                  <P>
                    <Feed />
                  </P>
                }
              />

              <Route
                path="/ajouter-flux"
                element={
                  <P>
                    <AddFeeds />
                  </P>
                }
              />

              <Route
                path="/recherche"
                element={
                  <P>
                    <SearchPage />
                  </P>
                }
              />

              <Route
                path="/outils"
                element={
                  <P>
                    <Tools />
                  </P>
                }
              />

              <Route
                path="/help"
                element={
                  <P>
                    <Help />
                  </P>
                }
              />

              <Route
                path="/tools/synthetisation-IA"
                element={
                  <P>
                    <SynthesisSettings />
                  </P>
                }
              />

              <Route
                path="/source/:id"
                element={
                  <P>
                    <SourcePage />
                  </P>
                }
              />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}