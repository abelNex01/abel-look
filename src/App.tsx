import { Route, Switch } from "wouter";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ScrollManager } from "@/components/ScrollManager";
import { SmoothScroll } from "@/components/SmoothScroll";
import { BookingModal } from "@/components/BookingModal";
import { CheckoutModal } from "@/components/CheckoutModal";
import { CartDrawer } from "@/components/CartDrawer";
import { BackToTop } from "@/components/BackToTop";
import { BookingProvider } from "@/context/BookingContext";
import { CartProvider } from "@/context/CartContext";
import { Faq } from "@/pages/Faq";
import { Home } from "@/pages/Home";
import { NotFound } from "@/pages/NotFound";
import { Pricing } from "@/pages/Pricing";
import { Services } from "@/pages/Services";
import { Shop } from "@/pages/Shop";
import { ProductDetail } from "@/pages/ProductDetail";
import { Privacy } from "@/pages/Privacy";
import { Terms } from "@/pages/Terms";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services" component={Services} />
      <Route path="/shop" component={Shop} />
      <Route path="/product/:id" component={ProductDetail} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/faq" component={Faq} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <BookingProvider>
      <CartProvider>
        <div className="flex min-h-screen flex-col bg-paper">
          <SmoothScroll />
          <ScrollManager />
          <Navbar />
          <main className="flex-1">
            <Router />
          </main>
          <Footer />
          <BookingModal />
          <CheckoutModal />
          <CartDrawer />
          <BackToTop />
        </div>
      </CartProvider>
    </BookingProvider>
  );
}
