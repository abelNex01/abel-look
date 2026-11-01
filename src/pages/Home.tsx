import { Hero, Season, About, EditorialStrip, Reviews } from "./home/index";
import { ServicesSliderSection } from "@/components/ServicesSliderSection";
import { ContactSection } from "@/components/ContactSection";

export function Home() {
  return (
    <div className="animate-page-in">
      <Hero />
      <Season />
      <About />
      <ServicesSliderSection />
      <EditorialStrip />
      <Reviews />
      <ContactSection />
    </div>
  );
}

export default Home;