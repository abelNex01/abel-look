import { lazy, Suspense } from "react";
import { Route, Switch, useLocation } from "wouter";
import { MotionConfig } from "framer-motion";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ScrollManager } from "@/components/ScrollManager";
import { SmoothScroll } from "@/components/SmoothScroll";
import { BookingModal } from "@/components/BookingModal";
import { LoadingScreen } from "@/components/LoadingScreen";
import { StudioChatbot } from "@/components/StudioChatbot";
import { BookingProvider } from "@/context/BookingContext";
import { PreloaderProvider } from "@/context/PreloaderContext";
import { ContentProvider, useContent } from "@/context/ContentContext";

// Home is loaded eagerly so the landing page renders immediately and first
import { Home } from "@/pages/Home";

// All other pages are code-split & lazy loaded on demand when the user visits them
const Gallery = lazy(() => import("@/pages/Gallery").then((m) => ({ default: m.Gallery })));
const Pricing = lazy(() => import("@/pages/Pricing").then((m) => ({ default: m.Pricing })));
const Faq = lazy(() => import("@/pages/Faq").then((m) => ({ default: m.Faq })));
const Privacy = lazy(() => import("@/pages/Privacy").then((m) => ({ default: m.Privacy })));
const Terms = lazy(() => import("@/pages/Terms").then((m) => ({ default: m.Terms })));
const AdminApp = lazy(() => import("@/pages/admin/AdminApp"));
const NotFound = lazy(() => import("@/pages/NotFound").then((m) => ({ default: m.NotFound })));

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-ink/20 border-t-ink" />
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/gallery" component={Gallery} />
        <Route path="/shop" component={Gallery} />
        <Route path="/pricing" component={Pricing} />
        <Route path="/faq" component={Faq} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/terms" component={Terms} />
        <Route path="/admin" component={AdminApp} />
        <Route path="/admin/:rest*" component={AdminApp} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function AppShell() {
  const [location] = useLocation();
  const { isPreviewMode } = useContent();
  const isAdmin = location.startsWith("/admin");

  if (isAdmin) {
    return <Router />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      {isPreviewMode && (
        <div className="sticky top-0 z-[100] bg-ink px-4 py-2 text-center text-xs uppercase tracking-micro text-paper">
          Draft Preview Mode — Unpublished changes are visible only to you
        </div>
      )}
      <LoadingScreen />
      <SmoothScroll />
      <ScrollManager />
      <Navbar />
      <main className="flex-1">
        <Router />
      </main>
      <Footer />
      <BookingModal />
      <StudioChatbot />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ContentProvider>
        <PreloaderProvider>
          <BookingProvider>
            <AppShell />
          </BookingProvider>
        </PreloaderProvider>
      </ContentProvider>
    </MotionConfig>
  );
}
