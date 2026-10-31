import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { EditorialImage } from "@/components/EditorialImage";
import { Reveal } from "@/components/Reveal";
import { ContactSection } from "@/components/ContactSection";
import { included, reviews, seasonLooks } from "@/data/site";
import { useBooking } from "@/context/BookingContext";

const aboutFacts = [
  { label: "Since 2018", note: "The studio" },
  { label: "Calgary, Canada", note: "Home atelier" },
  { label: "Canada Travel", note: "Destinations across Canada" },
  { label: "By inquiry", note: "Private appointments" },
];

const heroTitles = [
  { line1: "LOOKS YOU", italic: "REMEMBER" },
  { line1: "BEAUTY BEYOND", italic: "CONVENTION" },
  { line1: "TIMELESS FOR", italic: "THE CAMERA" },
];

function Hero() {
  const { openBooking } = useBooking();
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % heroTitles.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  const currentTitle = heroTitles[titleIndex];

  return (
    <section className="relative min-h-[calc(100svh-72px)] overflow-hidden bg-ink lg:min-h-[calc(100svh-88px)]">
      <EditorialImage
        image="hero"
        alt="A bride and groom in black tie, photographed on desert dunes"
        priority
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover object-[54%_center]"
      />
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
    </section>
  );
}

function Season() {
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

      <div className="mt-11 sm:mt-16">
        <div className="no-scrollbar flex snap-x snap-mandatory items-start gap-3 overflow-x-auto px-5 pb-8 sm:gap-4 sm:px-8 lg:justify-center lg:overflow-visible lg:px-12">
          {seasonLooks.map((look, index) => (
            <Reveal
              key={look.title}
              delay={index * 80}
              className={`group w-[72vw] shrink-0 snap-center sm:w-[42vw] lg:w-auto lg:flex-1 ${index === 0
                ? "lg:mt-8 lg:-rotate-1"
                : index === 1
                  ? "lg:-mt-2 lg:rotate-1"
                  : index === 3
                    ? "lg:mt-5 lg:-rotate-1"
                    : index === 4
                      ? "lg:mt-12 lg:rotate-1"
                      : ""
                }`}
            >
              <div
                className={`img-frame rounded-none shadow-[0_18px_50px_rgba(17,17,16,0.08)] transition-all duration-500 ease-editorial group-hover:shadow-[0_28px_70px_rgba(17,17,16,0.16)] ${index === 1 || index === 3 ? "aspect-[4/5]" : "aspect-[3/4]"
                  }`}
              >
                <EditorialImage
                  image={look.image}
                  alt={`${look.title} — ${look.category} editorial by Abel Look`}
                  sizes="(min-width: 1024px) 19vw, (min-width: 640px) 42vw, 72vw"
                  focal={look.focal}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="container-luxe mt-2 flex items-center justify-between gap-6 border-t border-ink/10 pt-6">
        <p className="text-xs uppercase tracking-wide text-ink/55">Five looks · Calgary, Canada &amp; beyond</p>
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

function About() {
  return (
    <section id="about" className="scroll-mt-[72px] border-y border-ink/10 bg-sand py-20 sm:py-28 lg:scroll-mt-[88px] lg:py-32">
      <div className="container-luxe">
        <Reveal>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-y border-ink/10 py-5 text-xs font-medium uppercase tracking-micro text-ink/65 sm:gap-x-10">
            {["About the artist", "Since 2018", "Calgary, Canada", "Habesha heritage"].map((item, index) => (
              <span key={item} className="flex items-center gap-5 sm:gap-8">
                {index > 0 && <span className="h-1.5 w-1.5 rounded-full bg-ink/25" />}
                {item}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow text-ink/45">The artist</p>
            <h2 className="mt-5 max-w-[620px] font-serif text-[clamp(3.2rem,6.4vw,6.8rem)] font-light leading-[0.84] tracking-[-0.04em]">
              Where <em className="italic">radiance</em> meets heritage
            </h2>
            <p className="mt-8 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
              Abel Look is a premier Calgary, Canada atelier for brides who want to be recognised as themselves — only more
              luminous. Founded in 2018, the studio pairs editorial precision with deep respect for heritage and individuality.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <span className="h-px w-12 bg-ink/20" />
              <div>
                <p className="font-serif text-[1.7rem] leading-none">Abel</p>
                <p className="mt-1.5 text-xs uppercase tracking-wide text-ink/55">Founder &amp; lead artist · Calgary, Canada</p>
              </div>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-2 gap-x-8 gap-y-6 border-t border-ink/10 pt-7">
              {aboutFacts.map((fact) => (
                <div key={fact.label}>
                  <p className="font-serif text-xl leading-none">{fact.label}</p>
                  <p className="mt-1.5 text-xs uppercase tracking-wide text-ink/55">{fact.note}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="grid gap-8 sm:grid-cols-[1.05fr_0.95fr] sm:items-end lg:grid-cols-1 xl:grid-cols-[1.02fr_0.98fr]">
              <Reveal delay={100} className="w-full">
                <div className="relative mx-auto max-w-[340px] sm:mx-0 lg:mx-auto xl:mx-0">
                  <div className="arch img-frame aspect-[3/4] shadow-[0_24px_70px_rgba(17,17,16,0.12)]">
                    <EditorialImage
                      image="about"
                      alt="Black and white editorial beauty portrait by Abel Look"
                      sizes="(min-width: 1024px) 24vw, 80vw"
                      focal="50% 32%"
                    />
                  </div>
                  <div className="absolute -bottom-5 -left-5 h-24 w-20 overflow-hidden rounded-none border-[3px] border-sand shadow-lg sm:h-28 sm:w-24">
                    <EditorialImage
                      image="aboutSmall"
                      alt="Close-up of bridal lace and hair detail"
                      sizes="120px"
                      focal="50% 38%"
                    />
                  </div>
                  <div className="absolute -right-3 top-8 flex h-16 w-16 rotate-6 flex-col items-center justify-center rounded-full border border-ink/15 bg-paper/85 text-center backdrop-blur-md">
                    <span className="font-serif text-lg leading-none">AL</span>
                    <span className="mt-1 text-[5px] uppercase tracking-wide text-ink/45">Est. 2018</span>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={180} className="w-full sm:pb-6 lg:pb-0">
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  His work lives between restraint and romance. Each look is built around bone structure, skin and
                  story — never a template. The finish is polished, never predictable.
                </p>
                <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                  From Calgary studios to destination ceremonies across Canada, every booking is private and unhurried. You are
                  the only client on the day. The kit is curated, the schedule is considered, and the room stays
                  calm.
                </p>
                <div className="mt-8 border-t border-ink/10 pt-6">
                  <p className="font-serif text-[1.45rem] italic leading-snug text-ink/85">
                    “We don’t create a mask <br /> We turn the volume up on you”
                  </p>
                </div>
                <Link
                  href="/services"
                  className="link-underline mt-7 inline-flex text-xs uppercase tracking-micro text-ink/80 transition-colors hover:text-ink"
                >
                  Explore our services <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EditorialStrip() {
  const { openBooking } = useBooking();

  return (
    <section id="editorial" className="scroll-mt-[72px] bg-ink py-20 text-paper sm:py-24 lg:scroll-mt-[88px] lg:py-28 bg-[#35292d]">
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

function Reviews() {
  // Duplicate reviews array to create seamless infinite marquee loop
  const loopReviews = [...reviews, ...reviews];

  return (
    <section className="overflow-hidden bg-paper py-20 sm:py-28 lg:py-32">
      <div className="container-luxe mb-12 sm:mb-16">
        <div className="flex flex-col justify-between gap-6 border-b border-ink/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow text-ink/60">Kind words</p>
            <h2 className="mt-4 font-serif text-[clamp(2.7rem,5vw,5.2rem)] leading-[0.88] tracking-[-0.03em]">
              Words from our <em className="italic">brides</em>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ink/65">
            A few notes from the brides and creative directors who trusted us across Canada.
          </p>
        </div>
      </div>

      {/* Infinite Horizontal Carousel */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Subtle edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-paper to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-paper to-transparent sm:w-28" />

        <div className="animate-infinite-loop flex gap-6 px-4">
          {loopReviews.map((review, index) => (
            <div
              key={`${review.name}-${index}`}
              className="flex w-[340px] shrink-0 flex-col justify-between border border-ink/10 bg-sand/40 p-8 sm:w-[420px] sm:p-10"
            >
              <div>
                <Quote className="h-6 w-6 text-ink/30" strokeWidth={1} />
                <p className="mt-6 text-sm leading-relaxed text-ink/85 sm:text-base">
                  “{review.quote}”
                </p>
              </div>
              <div className="mt-8 flex items-end justify-between gap-4 border-t border-ink/10 pt-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-micro text-ink">{review.name}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-wide text-ink/55">{review.type}</p>
                </div>
                <span className="border border-ink/15 bg-white/70 px-3 py-1.5 text-[10px] uppercase tracking-wide text-ink/70">
                  {review.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container-luxe mt-12 sm:mt-16">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-y border-ink/10 py-5 text-xs font-medium uppercase tracking-micro text-ink/65">
          {included.map((item, index) => (
            <span key={item} className="flex items-center gap-6 sm:gap-8">
              {index > 0 && <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />}
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <div className="animate-page-in">
      <Hero />
      <Season />
      <About />
      <EditorialStrip />
      <Reviews />
      <ContactSection />
    </div>
  );
}
