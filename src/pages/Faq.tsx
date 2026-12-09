import { useState, useMemo } from "react";
import { ChevronDown, ChevronUp, ArrowUpRight } from "lucide-react";
import { faqCategories, INSTAGRAM_DM, type FaqCategory } from "@/data/site";
import { ContactSection } from "@/components/ContactSection";
import { useContent } from "@/context/ContentContext";

type Filter = "All" | FaqCategory;

export function Faq() {
  const { faqs, extra } = useContent();
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered = useMemo(
    () => (activeFilter === "All" ? faqs : faqs.filter((faq) => faq.category === activeFilter)),
    [activeFilter, faqs],
  );

  const setFilter = (filter: Filter) => {
    setActiveFilter(filter);
    setOpenIndex(0);
  };

  return (
    <div className="animate-page-in min-h-screen bg-[#F5F4F0] text-[#111110]">
      {/* Top Hero Section matching reference UI */}
      <section className="relative overflow-hidden border-b border-[#E5E2DA] bg-[#F3F2EE] pt-6 sm:pt-10 pb-0">
        <div className="w-full">
          {/* Large Hero Title "FAQ's" centered, clear and readable */}
          <div className="relative w-full flex flex-col items-center justify-center text-center px-4">
            <h1
              className="font-serif text-[clamp(4.5rem,14vw,12rem)] font-light leading-none tracking-[-0.03em] text-[#111110] select-none z-10 mb-[-1.5vw] sm:mb-[-2vw]"
              style={{ fontFamily: "Aquilaf, serif" }}
            >
              {extra.faqTitle}
            </h1>

            {/* Hero image taking full width of the screen with adjusted vertical positioning */}
            <div className="relative w-full overflow-hidden">
              <img
                src={extra.faqHeroImage}
                alt="Abel Look Atelier FAQ"
                loading="eager"
                decoding="async"
                className="w-full h-[320px] sm:h-[420px] md:h-[500px] lg:h-[580px] object-cover object-[center_20%] block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Pills Filter */}
      <section className="sticky top-[72px] z-30 border-b border-[#E5E2DA] bg-[#F5F4F0]/90 backdrop-blur-md lg:top-[68px]">
        <div className="mx-auto max-w-4xl px-6 sm:px-10 py-3.5 flex items-center justify-between gap-4">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            {(["All", ...faqCategories] as Filter[]).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setFilter(filter)}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-[9px] uppercase tracking-[0.16em] transition-all duration-200 ${activeFilter === filter
                  ? "border-[#111110] bg-[#111110] text-[#FAF9F6]"
                  : "border-[#D6D2C4] bg-white/60 text-[#76736D] hover:border-[#111110] hover:text-[#111110]"
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>
          <span className="hidden sm:block text-[9px] uppercase tracking-wider text-[#88857F] shrink-0 font-mono">
            {String(filtered.length).padStart(2, "0")} questions
          </span>
        </div>
      </section>

      {/* Accordion Questions List matching reference stacked white rows */}
      <section className="mx-auto max-w-4xl px-6 sm:px-10 py-16 sm:py-24">
        <div className="space-y-4">
          {filtered.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={`${faq.category}-${faq.question}`}
                className="overflow-hidden border border-[#E5E2DA] bg-white transition-all duration-300 hover:border-[#CDC8BD]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between gap-6 p-7 sm:p-9 text-left transition-colors"
                >
                  <div className="pr-4">
                    <h2 className="font-sans text-[16px] sm:text-[19px] font-medium leading-snug tracking-tight text-[#111110]">
                      {faq.question}
                    </h2>

                    {/* Answer displayed directly under question when opened */}
                    {isOpen && (
                      <p className="mt-4 font-sans text-[13px] sm:text-[14px] leading-relaxed text-[#55524C] max-w-2xl font-normal">
                        {faq.answer}
                      </p>
                    )}
                  </div>

                  {/* Clean minimal chevron icon */}
                  <span className="shrink-0 text-[#111110]/70 hover:text-[#111110] transition-transform">
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5" strokeWidth={1.5} />
                    ) : (
                      <ChevronDown className="h-5 w-5" strokeWidth={1.5} />
                    )}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom Direct Inquiry */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E5E2DA] pt-8 text-[11px] text-[#76736D]">
          <span className="uppercase tracking-[0.16em]">
            Have a custom inquiry or destination question?
          </span>
          <a
            href={INSTAGRAM_DM}
            target="_blank"
            rel="noreferrer"
            className="link-underline font-medium uppercase tracking-[0.18em] text-[#111110] flex items-center gap-1.5"
          >
            Direct Message Us <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* Keep the Contact Section */}
      <ContactSection />
    </div>
  );
}

export default Faq;