import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import SplashCursor from "@/components/SplashCursor";
import { CookieConsent } from "@/components/CookieConsent";



// ── Lazy-load every page so only the current page JS loads (fixes lag) ──────
const Index                  = lazy(() => import("./pages/Index"));
const NotFound               = lazy(() => import("./pages/NotFound"));
const Placeholder            = lazy(() => import("./pages/Placeholder"));
const BlogPage               = lazy(() => import("./pages/Blog"));
const BlogDetailPage         = lazy(() => import("./pages/BlogDetail"));
const AdminLogin             = lazy(() => import("./pages/AdminLogin"));
const AdminPortal            = lazy(() => import("./pages/AdminPortal"));
const PaidAdsServicesPage    = lazy(() => import("./pages/PaidAdsServices"));
const OrganicAdsServicesPage = lazy(() => import("./pages/OrganicAdsServices"));
const ServicesPage           = lazy(() => import("./pages/Services"));
const CaseStudiesPage        = lazy(() => import("./pages/CaseStudies"));
const Expertise              = lazy(() => import("./pages/Expertise"));
const DigitalAdsPage         = lazy(() => import("./pages/Digital-ads"));
const SmoPage                = lazy(() => import("./pages/Smo"));
const ContentMarketPage      = lazy(() => import("./pages/ContentMarket"));
const Smm                    = lazy(() => import("./pages/Smm"));
const InfluencerMarketPage   = lazy(() => import("./pages/InfluencerMarket"));
const SeoPage                = lazy(() => import("./pages/Seo"));
const WebDevPage             = lazy(() => import("./pages/WebDev"));
const CreativeDesignPage     = lazy(() => import("./pages/Creative-Design"));





// Minimal dark spinner — no UI change, just shows while chunk loads
function PageLoader() {
  return (
    <div role="status" aria-label="Loading" style={{ minHeight: "100vh", background: "#131313", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 36, height: 36, border: "3px solid rgba(255,255,255,0.08)", borderTop: "3px solid #f97316", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
      <style>{"@keyframes spin{to{transform:rotate(360deg)}}"}</style>
    </div>
  );
}

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1 } },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <SplashCursor />
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/"                              element={<Index />} />
            <Route path="/services"                      element={<ServicesPage />} />
            <Route path="/expertise"                     element={<Expertise />} />
            <Route path="/paid-ads"                      element={<PaidAdsServicesPage />} />
            <Route path="/organic-ads"                   element={<OrganicAdsServicesPage />} />
            <Route path="/case-studies"                  element={<CaseStudiesPage />} />
            <Route path="/blog"                          element={<BlogPage />} />
            <Route path="/blog/:id"                      element={<BlogDetailPage />} />
            <Route path="/admin/login"                   element={<AdminLogin />} />
            <Route path="/admin"                         element={<AdminPortal />} />
            <Route path="/digital-ads"                   element={<DigitalAdsPage />} />
            <Route path="/Smo"                           element={<SmoPage />} />
            <Route path="/Smm"                           element={<Smm />} />
             <Route path="/Seo"                          element={<SeoPage />} />
              <Route path="/WebDev"                      element={<WebDevPage />} />
              <Route path="/Creative-Design"             element={<CreativeDesignPage/>} />
            <Route path="/InfluencerMarket"              element={<InfluencerMarketPage/>} />
            <Route path="/Contentmarket"                 element={<ContentMarketPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*"             element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
      <CookieConsent />
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
