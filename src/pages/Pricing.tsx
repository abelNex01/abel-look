import { useEffect } from "react";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { useSearch } from "wouter";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { packages, included, houseAdditions } from "@/data/site";
import { useBooking } from "@/context/BookingContext";

export function Pricing() {
  const search = useSearch();
  const { openBooking } = useBooking();

  useEffect(() => {
    const service = new URLSearchParams(search).get("service");
    if (!service) return;

    const timer = window.setTimeout(() => {
      document.getElementById(`collection-${service}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 260);

    return () => window.clearTimeout(timer);
  }, [search]);

  return (
    <div className="animate-page-in">
      <PageIntro
        eyebrow="Investment Guide"
        title={
          <>
            Transparent pricing <br />
            <em className="italic">uncompromising artistry</em>
          </>
        }
        description={
          <>
            Four curated atelier packages tailored for brides, heritage celebrations, and bridal parties.
            All prices are in CAD; travel across Canada is quoted transparently before reservation.
          </>
        }
        aside={
          <div className="flex flex-wrap items-center gap-3">
            <span className="border border-ink/20 px-4 py-2 text-xs uppercase tracking-micro text-ink/75">
              Booking 2026 / 2027
            </span>
            <button
              type="button"
              onClick={() => openBooking()}
              className="link-underline text-xs uppercase tracking-micro text-ink/80 hover:text-ink"
            >
              Ask about your date <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        }
      />

      {/* 4 Professional Pricing Cards Grid */}
      <section className="container-luxe pb-24 pt-4 sm:pb-32">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg, index) => {
            const isFeatured = index === 0 || pkg.tag === "Most requested";
            return (
              <Reveal key={pkg.id} id={`collection-${pkg.id}`} delay={index * 90}>
                <div
                  className={`relative flex h-full flex-col justify-between border p-7 sm:p-8 transition-all duration-300 hover:shadow-xl ${isFeatured
                    ? "border-ink bg-ink text-paper shadow-lg"
                    : "border-ink/15 bg-paper text-ink hover:border-ink/50"
                    }`}
                >
                  {/* Top Tag */}
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[0.65rem] uppercase tracking-[0.2em] px-2.5 py-1 font-sans ${isFeatured
                          ? "bg-white/15 text-white border border-white/20"
                          : "bg-ink/5 text-ink/70 border border-ink/10"
                          }`}
                      >
                        {pkg.tag}
                      </span>
                      <span
                        className={`font-mono text-xs ${isFeatured ? "text-paper/40" : "text-ink/40"
                          }`}
                      >
                        {pkg.number}
                      </span>
                    </div>

                    {/* Title & Price */}
                    <h3 className="mt-6 text-xl font-medium leading-snug tracking-tight">
                      {pkg.name}
                    </h3>
                    <div className="mt-4 pb-6 border-b border-current/15">
                      <p className="text-3xl font-semibold leading-none tracking-tight">
                        {pkg.price}
                      </p>
                      <p
                        className={`mt-1.5 text-xs tracking-wide ${isFeatured ? "text-paper/60" : "text-muted"
                          }`}
                      >
                        {pkg.priceNote}
                      </p>
                    </div>

                    {/* Description */}
                    <p
                      className={`mt-6 text-xs leading-relaxed ${isFeatured ? "text-paper/75" : "text-muted"
                        }`}
                    >
                      {pkg.description}
                    </p>

                    {/* Feature Checklist */}
                    <ul className="mt-6 space-y-3">
                      {pkg.includes.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-xs leading-relaxed">
                          <Check
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${isFeatured ? "text-white" : "text-ink"
                              }`}
                            strokeWidth={2}
                          />
                          <span className={isFeatured ? "text-paper/85" : "text-ink/80"}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Action */}
                  <div className="mt-8 pt-6 border-t border-current/15">
                    <button
                      type="button"
                      onClick={() => openBooking(pkg.name)}
                      className={`flex w-full items-center justify-center gap-2 py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 ${isFeatured
                        ? "bg-white text-ink hover:bg-white/90"
                        : "border border-ink bg-ink text-paper hover:bg-transparent hover:text-ink"
                        }`}
                    >
                      Select Package <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Standards Banner */}
        <section className="mt-20 border-y border-ink/10 bg-sand/60 py-12 sm:py-16">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <p className="eyebrow text-ink/50">The Atelier Standard</p>
              <h2 className="mt-2 font-serif text-3xl font-light text-ink sm:text-4xl" style={{ fontFamily: "Aquilaf, serif" }}>
                Included with every booking
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-muted">
              Thoughtful preparation and luxury details so your morning feels tranquil and effortless.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 border-t border-ink/10 pt-8">
            {included.map((item) => (
              <div key={item} className="flex items-start gap-2">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink/40" />
                <span className="text-xs text-ink/80">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* House Additions */}
        <section className="mt-16">
          <div className="mb-8">
            <p className="eyebrow text-ink/50">Customizations</p>
            <h3 className="mt-2 font-serif text-2xl font-light text-ink sm:text-3xl" style={{ fontFamily: "Aquilaf, serif" }}>
              House additions &amp; enhancements
            </h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {houseAdditions.map((addition) => (
              <div
                key={addition.name}
                className="flex items-center justify-between border border-ink/10 bg-white p-5 transition-colors hover:border-ink/30"
              >
                <span className="text-xs uppercase tracking-micro text-ink/80">
                  {addition.name}
                </span>
                <span className="text-xs font-semibold text-ink">
                  {addition.price}
                </span>
              </div>
            ))}
          </div>
        </section>
      </section>
    </div>
  );
}
