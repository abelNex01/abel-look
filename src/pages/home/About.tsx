import { ArrowDownRight } from "lucide-react";
import { Link } from "wouter";
import { EditorialImage } from "@/components/EditorialImage";
import { Reveal } from "@/components/Reveal";

export function About() {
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
                  href="/pricing"
                  className="link-underline mt-7 inline-flex text-xs uppercase tracking-micro text-ink/80 transition-colors hover:text-ink"
                >
                  Explore our collection <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
