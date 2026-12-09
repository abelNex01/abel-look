import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Reveal } from "@/components/Reveal";
import { useContent } from "@/context/ContentContext";

export function ServicesSliderSection() {
  const { services: atelierServices, extra } = useContent();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = atelierServices.length;

  // Auto-advance to the next service on delay (every 4.5s) unless paused
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 2500);

    return () => clearInterval(timer);
  }, [isPaused, total]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  // Helper to grab indices relative to currentIndex in the continuous ring
  const getServiceAt = (offset: number) => {
    const idx = (currentIndex + offset + total * 10) % total;
    return { service: atelierServices[idx], index: idx };
  };

  const active = atelierServices[currentIndex];
  const left2 = getServiceAt(-2);
  const left1 = getServiceAt(-1);
  const right1 = getServiceAt(1);
  const right2 = getServiceAt(2);

  return (
    <section
      id="services"
      className="scroll-mt-[72px] overflow-hidden border-b border-ink/10 bg-[#FAF9F6] py-14 sm:py-20 lg:scroll-mt-[68px] lg:py-28"
    >
      <div className="container-luxe">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 border-b border-ink/10 pb-6 sm:pb-8">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-ink/20" />
              <span className="text-[10px] uppercase tracking-[0.24em] text-ink/50 font-sans">
                {extra.servicesEyebrow}
              </span>
            </div>
            <h2
              className="mt-3 font-serif text-[clamp(2.4rem,5.2vw,4.5rem)] font-light leading-[0.88] tracking-[-0.035em] text-[#111110]"
              style={{ fontFamily: "Aquilaf, serif" }}
            >
              {extra.servicesHeading}
            </h2>
          </Reveal>

          {/* Right index indicator and pagination controls */}
          <div className="flex items-center gap-5 text-[11px] font-sans tracking-[0.18em] text-[#111110]">
            <div className="flex items-center gap-1.5">
              <span className="font-medium">
                {String(currentIndex + 1).padStart(2, "0")}
              </span>
              <span className="text-ink/35">/</span>
              <span className="text-ink/45">
                {String(total).padStart(2, "0")}
              </span>
            </div>

            <div className="flex items-center gap-2 border-l border-ink/15 pl-5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous service"
                className="h-8 w-8 rounded-full border border-ink/15 flex items-center justify-center text-ink/70 hover:border-ink hover:text-ink hover:bg-ink hover:text-paper transition-all active:scale-95"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next service"
                className="h-8 w-8 rounded-full border border-ink/15 flex items-center justify-center text-ink/70 hover:border-ink hover:text-ink hover:bg-ink hover:text-paper transition-all active:scale-95"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Unified Showcase (< lg): Image + Text + Thumbnails together */}
        <div className="mt-8 lg:hidden">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Centerpiece Image */}
            <div className="sm:col-span-6">
              <Link
                href="/pricing"
                className="group relative w-full aspect-[4/5] overflow-hidden border border-ink/15 shadow-[0_16px_44px_rgba(17,17,16,0.12)] block bg-[#111110]"
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: "easeInOut" }}
                    className="absolute inset-0 h-full w-full"
                  >
                    <img
                      src={active.image}
                      alt={active.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>
              </Link>
            </div>

            {/* Service Details paired beside/below image */}
            <div className="sm:col-span-6 flex flex-col justify-center">
              <span className="text-[9px] uppercase tracking-[0.22em] text-ink/50 font-mono">
                {active.subcategory}
              </span>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  <h3
                    className="mt-2 font-serif text-[28px] sm:text-[34px] font-light leading-[1.05] tracking-tight text-[#111110]"
                    style={{ fontFamily: "Aquilaf, serif" }}
                  >
                    {active.name}
                  </h3>
                  <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-[#6F6A62] font-light">
                    {active.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between gap-4">
                    <Link
                      href="/pricing"
                      className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#111110] border-b border-[#111110] pb-0.5"
                    >
                      Explore pricing <ArrowUpRight className="h-3 w-3" />
                    </Link>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous service"
                        className="h-8 w-8 rounded-full border border-ink/15 flex items-center justify-center text-ink/70 hover:border-ink hover:bg-ink hover:text-paper transition-all"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next service"
                        className="h-8 w-8 rounded-full border border-ink/15 flex items-center justify-center text-ink/70 hover:border-ink hover:bg-ink hover:text-paper transition-all"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Compact horizontal thumbnail strip */}
          <div className="mt-5 flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
            {atelierServices.map((service, idx) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Select ${service.name}`}
                className={`relative h-14 w-12 shrink-0 overflow-hidden border transition-all cursor-pointer ${
                  idx === currentIndex
                    ? "border-ink opacity-100 scale-105"
                    : "border-ink/15 opacity-55 hover:opacity-85"
                }`}
              >
                <img
                  src={service.image}
                  alt={service.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Main Stage (lg+): Left editorial typography & description, Center Big Card, Right cards */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="hidden lg:grid mt-16 grid-cols-12 gap-8 items-center"
        >
          {/* Left Column: Big Title + Short Description + Left preview cards */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full space-y-8">
            {/* Desktop Left Title & Short Description */}
            <div className="hidden lg:block">
              <span className="text-[9px] uppercase tracking-[0.24em] text-ink/40 font-mono">
                {active.subcategory}
              </span>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.name}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3
                    className="mt-3 font-serif text-[clamp(2.4rem,3.4vw,3.8rem)] font-light leading-[0.9] tracking-tight text-[#111110]"
                    style={{ fontFamily: "Aquilaf, serif" }}
                  >
                    {active.name}
                  </h3>

                  {/* Short Description added under left big title */}
                  <p className="mt-4 text-xs sm:text-[13px] leading-relaxed text-[#6F6A62] font-light max-w-sm">
                    {active.description}
                  </p>

                  <div className="mt-6 flex items-center gap-5">
                    <Link
                      href="/pricing"
                      className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#111110] border-b border-[#111110] pb-1 hover:opacity-60 transition-opacity"
                    >
                      Inquire service <ArrowUpRight className="h-3 w-3" />
                    </Link>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-ink/40">
                      Calgary Studio
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Left 2 smaller preview cards (Completely clean, image only) */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[left2, left1].map(({ service, index: sIdx }) => (
                <button
                  key={`${service.id}-${sIdx}`}
                  type="button"
                  onClick={() => setCurrentIndex(sIdx)}
                  className="group relative aspect-[3/4] overflow-hidden bg-stone border border-ink/10 transition-all duration-500 hover:border-ink/40 cursor-pointer"
                >
                  <img
                    src={service.image}
                    alt={service.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 opacity-75 group-hover:opacity-100"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Center Column: Big Hero Centerpiece Card (Cross-fade so it never flashes blank) */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <Link
              href="/pricing"
              className="group relative w-full aspect-[3/4.2] sm:aspect-[3/4.4] overflow-hidden border border-ink/15 shadow-[0_20px_60px_rgba(17,17,16,0.14)] block transition-transform duration-500 hover:scale-[1.01] bg-[#111110]"
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="absolute inset-0 h-full w-full will-change-opacity"
                >
                  <img
                    src={active.image}
                    alt={active.name}
                    className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                </motion.div>
              </AnimatePresence>
            </Link>
          </div>

          {/* Right Column: Right 2 smaller preview cards (Clean, image only) & Bottom detail caption */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full space-y-8">
            {/* Right 2 preview cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[right1, right2].map(({ service, index: sIdx }) => (
                <button
                  key={`${service.id}-${sIdx}`}
                  type="button"
                  onClick={() => setCurrentIndex(sIdx)}
                  className="group relative aspect-[3/4] overflow-hidden bg-stone border border-ink/10 transition-all duration-500 hover:border-ink/40 cursor-pointer"
                >
                  <img
                    src={service.image}
                    alt={service.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 opacity-75 group-hover:opacity-100"
                  />
                </button>
              ))}
            </div>

            {/* Bottom editorial caption */}
            <div className="pt-4 border-t border-ink/10">
              <p className="text-[11px] uppercase tracking-[0.2em] text-ink/50">
                Bespoke Bridal &amp; Editorial
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted font-light">
                Every look is composed exclusively around your bone structure, ceremony timeline, and wedding light.
              </p>
              <Link
                href="/pricing"
                className="mt-4 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#111110] border-b border-[#111110] pb-1 hover:opacity-60 transition-opacity"
              >
                View Complete Pricing <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesSliderSection;