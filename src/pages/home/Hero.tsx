import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { EditorialImage } from "@/components/EditorialImage";
import { useBooking } from "@/context/BookingContext";

const heroTitles = [
  { line1: "LOOKS YOU", italic: "REMEMBER" },
  { line1: "BEAUTY BEYOND", italic: "CONVENTION" },
  { line1: "TIMELESS FOR", italic: "THE CAMERA" },
];

export function Hero() {
  const { openBooking } = useBooking();
  const [titleIndex, setTitleIndex] = useState(0);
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
      setTitleIndex((prev) => (prev + 1) % heroTitles.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  const currentTitle = heroTitles[titleIndex];

  return (
    <section
      ref={containerRef}
      className="relative min-h-[calc(100svh-72px)] overflow-hidden bg-ink lg:min-h-[calc(100svh-88px)]"
    >
      <motion.div
        style={{ scale, borderRadius, opacity }}
        className="relative h-full w-full overflow-hidden will-change-transform"
      >
        <motion.div style={{ y: yParallax }} className="absolute inset-0 h-[115%] w-full -top-[7%]">
          <EditorialImage
            image="hero"
            alt="A bride and groom in black tie, photographed on desert dunes"
            priority
            sizes="100vw"
            className="h-full w-full object-cover object-[54%_center]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/10 to-ink/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,transparent_0%,rgba(17,17,16,0.22)_75%)]" />

        <div className="relative z-10 flex min-h-[calc(100svh-72px)] flex-col justify-center lg:min-h-[calc(100svh-88px)]">
          <div className="flex flex-col items-center justify-center px-5 py-20 text-center text-paper sm:py-24 lg:py-28">
            <p className="animate-[pageIn_1.2s_ease_both] font-sans text-[8px] sm:text-[9px] font-light tracking-[0.28em] uppercase text-paper/75">
              Est. 2018
            </p>

            <div className="relative mt-4 sm:mt-5 min-h-[5.5rem] sm:min-h-[7.5rem] lg:min-h-[9.5rem] flex items-center justify-center w-full px-2">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={titleIndex}
                  initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -16, filter: "blur(4px)" }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  className="font-serif text-[clamp(2.4rem,6.2vw,5.8rem)] font-light leading-[0.95] tracking-[-0.03em] text-shadow-soft py-2"
                >
                  {currentTitle.line1}
                  <br />
                  <em className="font-light italic text-paper/95">{currentTitle.italic}</em>
                </motion.h1>
              </AnimatePresence>
            </div>

            <p className="mt-4 sm:mt-5 max-w-md text-xs sm:text-[13px] leading-relaxed tracking-[0.02em] font-light text-paper/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)]">
              Luxury bridal hair &amp; makeup, composed for the camera and remembered long after the last dance.
            </p>

            <button
              type="button"
              onClick={() => openBooking()}
              className="mt-6 sm:mt-7 border border-white/60 text-white px-8 py-3.5 text-[0.65rem] uppercase tracking-[0.2em] transition-all duration-300 hover:bg-white hover:text-black hover:border-white"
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
