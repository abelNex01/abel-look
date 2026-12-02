import { lazy, Suspense } from "react";
import { Route, Switch } from "wouter";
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

// Home is loaded eagerly so the landing page renders immediately and first
import { Home } from "@/pages/Home";

// All other pages are code-split & lazy loaded on demand when the user visits them
const Gallery = lazy(() => import("@/pages/Gallery").then((m) => ({ default: m.Gallery })));
const Pricing = lazy(() => import("@/pages/Pricing").then((m) => ({ default: m.Pricing })));
const Faq = lazy(() => import("@/pages/Faq").then((m) => ({ default: m.Faq })));
const Privacy = lazy(() => import("@/pages/Privacy").then((m) => ({ default: m.Privacy })));
const Terms = lazy(() => import("@/pages/Terms").then((m) => ({ default: m.Terms })));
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
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PreloaderProvider>
        <BookingProvider>
          <div className="flex min-h-screen flex-col bg-paper">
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
        </BookingProvider>
      </PreloaderProvider>
    </MotionConfig>
  );
}
