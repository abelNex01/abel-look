import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EditorialImage } from "@/components/EditorialImage";
import { Reveal } from "@/components/Reveal";
import { useBooking } from "@/context/BookingContext";

export function EditorialStrip() {
  const { openBooking } = useBooking();
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax & smooth Spyker-style scale down when scrolling through the bridal section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scales down smoothly from 1 to 0.94 as it reaches the top/past viewport
  const sectionScale = useTransform(scrollYProgress, [0, 0.45, 0.85, 1], [0.96, 1, 1, 0.93]);
  const sectionRadius = useTransform(scrollYProgress, [0.7, 1], ["0px", "28px"]);

  return (
    <section
      ref={sectionRef}
      id="editorial"
      className="scroll-mt-[72px] overflow-hidden py-20 text-[#f2e4d4] sm:py-24 lg:scroll-mt-[68px] lg:py-28 bg-[#35292d] will-change-transform"
    >
      <motion.div
        style={{ scale: sectionScale, borderRadius: sectionRadius }}
        className="container-luxe grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14"
      >
        <Reveal direction="up" className="lg:col-span-4">
          <p className="eyebrow text-paper/60 text-[10px] font-light pb-2">Reserve Your Date </p>
          <h2 className="mt-5 font-serif text-[clamp(2.8rem,5.2vw,5.4rem)] font-light leading-[0.86] tracking-[-0.03em]">
            Bridal <em className="italic text-paper/75">Booking</em>
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/70 sm:text-base font-light">
            Securing your wedding morning with Abel Look is an unhurried, bespoke experience. From trial consultations to final veil placement, we dedicate our full focus to you—ensuring you feel radiant, calm, and effortlessly timeless.
          </p>
          <button
            type="button"
            onClick={() => openBooking()}
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-3.5 text-xs uppercase tracking-micro text-paper transition-colors hover:bg-paper hover:text-ink"
          >
            Reserve Your Date <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-8">
          <Reveal direction="scale" delay={100}>
            <div className="img-frame aspect-[3/4] rounded-none shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
              <EditorialImage
                image="editorial1"
                alt="High fashion editorial portrait in a sculpted checked suit"
                sizes="(min-width: 1024px) 28vw, 48vw"
                focal="50% 20%"
              />
            </div>
          </Reveal>
          <Reveal direction="scale" delay={200} className="pt-8 sm:pt-12">
            <div className="img-frame aspect-[3/4] rounded-none shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
              <EditorialImage
                image="editorial2"
                alt="Editorial beauty portrait in a black dress"
                sizes="(min-width: 1024px) 28vw, 48vw"
                focal="50% 22%"
              />
            </div>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}

export default EditorialStrip;
