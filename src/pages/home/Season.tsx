import { ArrowUpRight } from "lucide-react";
import { EditorialImage } from "@/components/EditorialImage";
import { Reveal } from "@/components/Reveal";
import { seasonLooks } from "@/data/site";

export function Season() {
  // Seamless loop with 2 sets of all looks for GPU-accelerated continuous scrolling
  const loopLooks = [...seasonLooks, ...seasonLooks];

  return (
    <section id="bride" className="scroll-mt-[72px] overflow-hidden bg-paper py-20 sm:py-28 lg:scroll-mt-[88px] lg:py-32">
      <div className="container-luxe">
        <Reveal className="text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-7 bg-ink/20 sm:w-10" />
            <span className="eyebrow text-ink/45">Our Work</span>
            <span className="h-px w-7 bg-ink/20 sm:w-10" />
          </div>
          <h2 className="mt-5 font-serif text-[clamp(2.8rem,6.4vw,6.6rem)] font-light leading-[0.84] tracking-[-0.03em]">
            Portfolio Gallery
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[11px] leading-relaxed text-muted sm:text-[12px]">
            A curated collection of our makeup artistry, showcasing beautiful transformations, timeless bridal looks, and creative expressions that celebrate every individual's unique beauty.
          </p>
        </Reveal>
      </div>

      {/* Pure hardware-accelerated seamless infinite slide carousel */}
      <div className="relative mt-11 w-full overflow-hidden py-4 sm:mt-16">
        {/* Soft edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-paper to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-paper to-transparent sm:w-24" />

        <div className="animate-gallery-loop flex items-start gap-4 px-4 sm:gap-6">
          {loopLooks.map((look, index) => (
            <div
              key={`${look.title}-${index}`}
              className={`group w-[72vw] shrink-0 sm:w-[42vw] md:w-[320px] lg:w-[340px] ${
                index % 5 === 0
                  ? "lg:mt-8 lg:-rotate-1"
                  : index % 5 === 1
                    ? "lg:-mt-2 lg:rotate-1"
                    : index % 5 === 3
                      ? "lg:mt-5 lg:-rotate-1"
                      : index % 5 === 4
                        ? "lg:mt-12 lg:rotate-1"
                        : "lg:mt-2 lg:rotate-0"
              }`}
            >
              <div
                className={`img-frame rounded-none shadow-[0_18px_50px_rgba(17,17,16,0.08)] transition-all duration-500 ease-editorial group-hover:shadow-[0_28px_70px_rgba(17,17,16,0.16)] ${
                  index % 2 === 1 ? "aspect-[4/5]" : "aspect-[3/4]"
                }`}
              >
                <EditorialImage
                  image={look.image}
                  alt={`${look.title} — ${look.category} editorial by Abel Look`}
                  sizes="(min-width: 1024px) 19vw, (min-width: 640px) 42vw, 72vw"
                  focal={look.focal}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container-luxe mt-2 flex items-center justify-between gap-6 border-t border-ink/10 pt-6">
        <p className="text-xs uppercase tracking-wide text-ink/55">
          {seasonLooks.length} signature looks · Calgary, Canada &amp; beyond
        </p>
        <a
          href="https://www.instagram.com/abel_look/"
          target="_blank"
          rel="noreferrer"
          className="link-underline text-xs uppercase tracking-wide text-ink/75 transition-colors hover:text-ink sm:text-xs"
        >
          Explore the lookbook <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </a>
      </div>
    </section>
  );
}

export default Season;
