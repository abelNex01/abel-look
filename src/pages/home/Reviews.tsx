import { Quote } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useContent } from "@/context/ContentContext";

export function Reviews() {
  const { reviews, included, extra } = useContent();
  // Duplicate reviews array to create seamless infinite marquee loop
  const loopReviews = [...reviews, ...reviews];

  return (
    <section className="overflow-hidden bg-paper py-20 sm:py-28 lg:py-32">
      <div className="container-luxe mb-12 sm:mb-16">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-ink/10 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-ink/60">{extra.reviewsEyebrow}</p>
              <h2 className="mt-4 font-serif text-[clamp(2.7rem,5vw,5.2rem)] leading-[0.88] tracking-[-0.03em]">
                {extra.reviewsHeadingPrefix}<em className="italic">{extra.reviewsHeadingItalic}</em>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-ink/65">
              {extra.reviewsSubtitle}
            </p>
          </div>
        </Reveal>
      </div>

      {/* Infinite Horizontal Carousel */}
      <Reveal direction="fade" delay={80} className="relative w-full overflow-hidden py-4">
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
      </Reveal>

      <div className="container-luxe mt-12 sm:mt-16">
        <Reveal delay={120}>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-y border-ink/10 py-5 text-xs font-medium uppercase tracking-micro text-ink/65">
            {included.map((item, index) => (
              <span key={item} className="flex items-center gap-6 sm:gap-8">
                {index > 0 && <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />}
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Reviews;
