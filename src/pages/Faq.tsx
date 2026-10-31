import { useMemo, useState } from "react";
import { ArrowUpRight, Instagram, Plus } from "lucide-react";
import { Link } from "wouter";
import { EditorialImage } from "@/components/EditorialImage";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { faqCategories, faqs, INSTAGRAM_DM, type FaqCategory } from "@/data/site";
import { useBooking } from "@/context/BookingContext";
import { cn } from "@/lib/utils";

type Filter = "All" | FaqCategory;

export function Faq() {
  const { openBooking } = useBooking();
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered = useMemo(
    () => (activeFilter === "All" ? faqs : faqs.filter((faq) => faq.category === activeFilter)),
    [activeFilter],
  );

  const setFilter = (filter: Filter) => {
    setActiveFilter(filter);
    setOpenIndex(0);
  };

  return (
    <div className="animate-page-in">
      <PageIntro
        eyebrow="Client care"
        title={
          <>
            Questions
            <br />
            <em className="italic">answered</em>
          </>
        }
        description={
          <>
            The details that make a wedding morning feel easy — booking windows, travel, heritage styling and the
            finishing touches. If your question isn’t here, the studio is one message away.
          </>
        }
        aside={
          <a
            href={INSTAGRAM_DM}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 text-[8px] uppercase tracking-micro text-ink/60 transition-colors hover:border-ink hover:text-ink"
          >
            <Instagram className="h-3 w-3" strokeWidth={1.5} /> Ask us directly
          </a>
        }
      />

      <div className="sticky top-[72px] z-30 border-y border-ink/10 bg-paper/90 backdrop-blur-xl lg:top-[88px]">
        <div className="container-luxe flex items-center justify-between gap-6 py-3.5">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto sm:gap-2">
            {(["All", ...faqCategories] as Filter[]).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setFilter(filter)}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-2 text-[8px] uppercase tracking-micro transition-all duration-300 sm:px-4 sm:text-[9px]",
                  activeFilter === filter
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/15 text-ink/55 hover:border-ink/35 hover:text-ink",
                )}
              >
                {filter}
              </button>
            ))}
          </div>
          <span className="hidden shrink-0 text-[8px] uppercase tracking-wide text-ink/35 sm:block">
            {String(filtered.length).padStart(2, "0")} notes
          </span>
        </div>
      </div>

      <section className="container-luxe pb-20 pt-10 sm:pb-28 sm:pt-14">
        <div className="mx-auto max-w-5xl">
          {activeFilter !== "All" && (
            <p className="mb-8 max-w-md text-[11px] leading-relaxed text-muted">
              Showing notes on <span className="text-ink">{activeFilter.toLowerCase()}</span>. Switch filters above
              to explore another part of the studio.
            </p>
          )}

          <div className="border-t border-ink/15">
            {filtered.map((faq, index) => {
              const isOpen = openIndex === index;
              const id = `faq-${activeFilter}-${index}`;

              return (
                <Reveal key={`${faq.category}-${faq.question}`} delay={Math.min(index, 5) * 40}>
                  <div className="border-b border-ink/10">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={id}
                      className="group grid w-full grid-cols-[30px_1fr_28px] items-start gap-3 py-6 text-left sm:grid-cols-[44px_1fr_32px] sm:gap-5 sm:py-8"
                    >
                      <span className="pt-1 text-[8px] uppercase tracking-wide text-ink/30">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="block text-[8px] uppercase tracking-wide text-ink/45 sm:hidden">
                          {faq.category}
                        </span>
                        <span
                          className={cn(
                            "mt-1 block text-base font-medium leading-snug tracking-tight transition-colors sm:mt-0 sm:text-lg",
                            isOpen ? "text-ink" : "text-ink/80 group-hover:text-ink",
                          )}
                        >
                          {faq.question}
                        </span>
                        <span className="mt-2 hidden text-[8px] uppercase tracking-wide text-ink/40 sm:block">
                          {faq.category}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 sm:h-8 sm:w-8",
                          isOpen
                            ? "rotate-45 border-ink bg-ink text-paper"
                            : "border-ink/15 text-ink/50 group-hover:border-ink/40 group-hover:text-ink",
                        )}
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.25} />
                      </span>
                    </button>

                    <div
                      id={id}
                      className={cn(
                        "grid transition-all duration-500 ease-editorial",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-2xl pb-7 pl-[42px] pr-10 text-[11px] leading-[1.95] text-muted sm:pb-9 sm:pl-[64px] sm:text-[13px]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-[9px] uppercase tracking-wide text-ink/35">
              A question we haven’t answered?
            </p>
            <a
              href={INSTAGRAM_DM}
              target="_blank"
              rel="noreferrer"
              className="link-underline text-[9px] uppercase tracking-micro text-ink/65 transition-colors hover:text-ink"
            >
              Send a note <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </section>


    </div>
  );
}
