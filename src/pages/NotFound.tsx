import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { EditorialImage } from "@/components/EditorialImage";
import { Reveal } from "@/components/Reveal";
import { useBooking } from "@/context/BookingContext";

const suggestions = [
  {
    label: "The collection",
    note: "Bridal & Habesha packages",
    href: "/pricing",
    image: "slide1" as const,
  },
  {
    label: "Artistry gallery",
    note: "Timeless bridal & editorial looks",
    href: "/gallery",
    image: "slide3" as const,
  },
  {
    label: "Frequently asked questions",
    note: "Booking, travel & trials",
    href: "/faq",
    image: "slide4" as const,
  },
];

export function NotFound() {
  const { openBooking } = useBooking();
  return (
    <div className="animate-page-in">
      <section className="relative flex min-h-[calc(100svh-72px)] flex-col justify-center overflow-hidden bg-paper px-5 py-20 sm:min-h-[calc(100svh-68px)]">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[58%] select-none font-serif text-[clamp(12rem,34vw,32rem)] leading-none tracking-[-0.06em] text-outline"
        >
          404
        </p>

        <div className="container-luxe relative z-10 text-center">
          <p className="eyebrow text-ink/40">Page not found · 404</p>
          <h1 className="mx-auto mt-6 max-w-4xl font-serif text-[clamp(3.2rem,8vw,8rem)] font-light leading-[0.84] tracking-[-0.045em]">
            Lost in the <em className="italic">edit.</em>
          </h1>
          <p className="mx-auto mt-6 max-w-sm text-[12px] leading-[1.9] text-muted">
            The page you were looking for has moved, or perhaps it never made the final cut. Let’s take you
            somewhere beautiful.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-xs uppercase tracking-micro text-paper transition-colors hover:bg-ink/85"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} /> Back to home
            </Link>
            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-3.5 text-xs uppercase tracking-micro text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              Reserve a date <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-sand py-16 sm:py-20">
        <div className="container-luxe">
          <div className="flex items-end justify-between border-b border-ink/10 pb-5">
            <h2 className="font-serif text-[2rem] leading-none tracking-[-0.02em] sm:text-[2.6rem]">
              You may be interested in
            </h2>
            <span className="hidden text-[8px] uppercase tracking-wide text-ink/35 sm:block">The studio</span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {suggestions.map((item, index) => {
              const content = (
                <>
                  <div className="img-frame aspect-[4/5] rounded-none">
                    <EditorialImage
                      image={item.image}
                      alt={`${item.label} — Abel Look`}
                      sizes="(min-width: 640px) 30vw, 92vw"
                    />
                    <span className="absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md">
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <div>
                      <p className="font-serif text-[1.25rem] leading-none">{item.label}</p>
                      <p className="mt-1.5 text-[8px] uppercase tracking-wide text-ink/40">{item.note}</p>
                    </div>
                    <span className="text-[7px] uppercase tracking-wide text-ink/25">0{index + 1}</span>
                  </div>
                </>
              );

              return (
                <Reveal key={item.label} delay={index * 70}>
                  {item.href.startsWith("/#") ? (
                    <a href={item.href} className="group block">
                      {content}
                    </a>
                  ) : (
                    <Link href={item.href} className="group block">
                      {content}
                    </Link>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
