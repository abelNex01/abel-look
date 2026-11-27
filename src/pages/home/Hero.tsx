import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useBooking } from "@/context/BookingContext";
import hero1 from "@/assets/herobg.webp";
import hero2 from "@/assets/hero2.webp";
import hero3 from "@/assets/hero3.webp";

const heroSlides = [
  {
    image: hero1,
    alt: "A bride and groom in black tie, photographed on desert dunes",
    focal: "object-[54%_28%]",
    line1: "LOOKS YOU",
    italic: "REMEMBER",
  },
  {
    image: hero2,
    alt: "High-fashion bridal elegance and couture hair styling",
    focal: "object-[center_28%]",
    line1: "BEAUTY BEYOND",
    italic: "CONVENTION",
  },
  {
    image: hero3,
    alt: "Timeless wedding portrait with radiant bespoke artistry",
    focal: "object-[center_25%]",
    line1: "TIMELESS FOR",
    italic: "THE CAMERA",
  },
];

export function Hero() {
  const { openBooking } = useBooking();
  const [slideIndex, setSlideIndex] = useState(0);
  const containerRef = useRef<HTMLElement>(null);

  // Parallax & smooth Spyker-style scale down on scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // As user scrolls down, scale from 1 down to 0.92, round corners subtly, and adjust opacity
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], ["0px", "24px"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.9, 0.65]);
  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = heroSlides[slideIndex];

  return (
    <section
      ref={containerRef}
      className="relative min-h-[calc(100svh-72px)] overflow-hidden bg-ink lg:min-h-[calc(100svh-68px)]"
    >
      <motion.div
        style={{ scale, borderRadius, opacity }}
        className="relative h-full w-full overflow-hidden will-change-transform"
      >
        {/* Synchronized Cross-fading Hero Images with subtle Parallax */}
        <motion.div style={{ y: yParallax }} className="absolute inset-0 h-[115%] w-full -top-[4%]">
          <AnimatePresence initial={false}>
            <motion.img
              key={slideIndex}
              src={currentSlide.image}
              alt={currentSlide.alt}
              loading={slideIndex === 0 ? "eager" : "lazy"}
              // @ts-expect-error fetchpriority is a modern HTML attribute supported in modern browsers
              fetchpriority={slideIndex === 0 ? "high" : "auto"}
              decoding="async"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className={`absolute inset-0 h-full w-full object-cover ${currentSlide.focal}`}
            />
          </AnimatePresence>
        </motion.div>

        {/* Ambient atmospheric dark gradients for text contrast */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/10 to-ink/75" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,transparent_0%,rgba(17,17,16,0.25)_75%)]" />

        {/* Hero Foreground Content */}
        <div className="relative z-10 flex min-h-[calc(100svh-72px)] flex-col justify-center lg:min-h-[calc(100svh-68px)]">
          <div className="flex flex-col items-center justify-center px-5 py-20 text-center text-paper sm:py-24 lg:py-28">
            <p className="animate-[pageIn_1.2s_ease_both] font-sans text-[8px] sm:text-[9px] font-light tracking-[0.28em] uppercase text-paper/75">
              Est. 2018
            </p>

            {/* Title Sliding Text Effect with AnimatePresence */}
            <div className="relative mt-4 sm:mt-5 min-h-[5.5rem] sm:min-h-[7.5rem] lg:min-h-[9.5rem] flex items-center justify-center w-full px-2">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={slideIndex}
                  initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -16, filter: "blur(4px)" }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  className="font-serif text-[clamp(2.4rem,6.2vw,5.8rem)] font-light leading-[0.95] tracking-[-0.03em] text-shadow-soft py-2"
                >
                  {currentSlide.line1}
                  <br />
                  <em className="font-light italic text-paper/95">{currentSlide.italic}</em>
                </motion.h1>
              </AnimatePresence>
            </div>

            <p className="mt-4 sm:mt-5 max-w-md text-xs sm:text-[13px] leading-relaxed tracking-[0.02em] font-light text-paper/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)]">
              Luxury bridal hair &amp; makeup, composed for the camera and remembered long after the last dance.
            </p>

            <button
              type="button"
              onClick={() => openBooking()}
              className="mt-6 sm:mt-7 border border-white/60 text-white px-8 py-3.5 text-[0.65rem] uppercase tracking-[0.2em] transition-all duration-300 hover:bg-white hover:text-black hover:border-white cursor-pointer"
            >
              Make a Reservation
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
