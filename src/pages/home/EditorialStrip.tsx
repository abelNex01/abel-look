import { ArrowUpRight } from "lucide-react";
import { EditorialImage } from "@/components/EditorialImage";
import { Reveal } from "@/components/Reveal";
import { useBooking } from "@/context/BookingContext";

export function EditorialStrip() {
  const { openBooking } = useBooking();

  return (
    <section id="editorial" className="scroll-mt-[72px] py-20 text-[#f2e4d4] sm:py-24 lg:scroll-mt-[88px] lg:py-28 bg-[#35292d]">
      <div className="container-luxe grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
        <Reveal className="lg:col-span-4">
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
          <Reveal delay={80}>
            <div className="img-frame aspect-[3/4] rounded-none">
              <EditorialImage
                image="editorial1"
                alt="High fashion editorial portrait in a sculpted checked suit"
                sizes="(min-width: 1024px) 28vw, 48vw"
                focal="50% 20%"
              />
            </div>
          </Reveal>
          <Reveal delay={160} className="pt-8 sm:pt-12">
            <div className="img-frame aspect-[3/4] rounded-none">
              <EditorialImage
                image="editorial2"
                alt="Editorial beauty portrait in a black dress"
                sizes="(min-width: 1024px) 28vw, 48vw"
                focal="50% 22%"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default EditorialStrip;
