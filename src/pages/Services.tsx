import { useState, useMemo } from "react";
import { ArrowUpDown, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { atelierServices, included, type ServiceItem } from "@/data/site";
import { useBooking } from "@/context/BookingContext";

export function Services() {
  const { openBooking } = useBooking();
  const [selectedCategory, setSelectedCategory] = useState<string>("SHOW ALL");
  const [currentPage, setCurrentPage] = useState(1);

  // Dynamic categories with counts matching Shop / IKKARI style
  const categories = useMemo(() => {
    const mainCount = atelierServices.filter((s) => s.category === "Main Makeup").length;
    const additionalCount = atelierServices.filter((s) => s.category === "Additional Beauty").length;
    const bridalCount = atelierServices.filter((s) => s.subcategory.toLowerCase().includes("bridal") || s.name.toLowerCase().includes("bridal")).length;
    const culturalCount = atelierServices.filter((s) => s.subcategory.toLowerCase().includes("cultural") || s.tag === "Heritage").length;

    return [
      { label: "SHOW ALL", count: atelierServices.length },
      { label: "MAIN MAKEUP", count: mainCount },
      { label: "ADDITIONAL BEAUTY", count: additionalCount },
      { label: "BRIDAL & HERITAGE", count: bridalCount },
      { label: "CEREMONIAL", count: culturalCount },
    ];
  }, []);

  const filteredServices = useMemo(() => {
    if (selectedCategory === "SHOW ALL") return atelierServices;
    if (selectedCategory === "MAIN MAKEUP") {
      return atelierServices.filter((s) => s.category === "Main Makeup");
    }
    if (selectedCategory === "ADDITIONAL BEAUTY") {
      return atelierServices.filter((s) => s.category === "Additional Beauty");
    }
    if (selectedCategory === "BRIDAL & HERITAGE") {
      return atelierServices.filter(
        (s) => s.subcategory.toLowerCase().includes("bridal") || s.name.toLowerCase().includes("bridal")
      );
    }
    if (selectedCategory === "CEREMONIAL") {
      return atelierServices.filter(
        (s) => s.subcategory.toLowerCase().includes("cultural") || s.tag === "Heritage" || s.tag === "Ceremonial"
      );
    }
    return atelierServices;
  }, [selectedCategory]);

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-[#111110]">
      {/* Editorial Catalog Container matching Shop / IKKARI design */}
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-16 pt-12 pb-24">
        {/* Page Title */}
        <div className="text-center pt-8 pb-10">
          <h1
            className="font-serif text-[42px] sm:text-[54px] lg:text-[62px] font-normal tracking-tight text-[#111110]"
            style={{ fontFamily: "Aquilaf, serif" }}
          >
            Services Catalog
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-[#88857F] max-w-lg mx-auto">
            Bespoke bridal, traditional Ethiopian Habesha artistry, and high-fashion editorial styling based in Calgary, Canada.
          </p>
        </div>

        {/* Filter Navigation Bar */}
        <div className="border-b border-[#E5E2DA] pb-3 mb-12">
          <div className="flex items-center justify-between gap-6 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-6 sm:gap-8">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.label;
                return (
                  <button
                    key={cat.label}
                    type="button"
                    onClick={() => setSelectedCategory(cat.label)}
                    className={`relative whitespace-nowrap text-[11px] font-medium tracking-[0.08em] uppercase transition-colors pb-3 flex items-start gap-1 ${
                      isActive
                        ? "text-[#111110] border-b-2 border-[#111110]"
                        : "text-[#88857F] hover:text-[#111110]"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="text-[8px] opacity-60 font-mono -mt-0.5">
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="hidden sm:flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#88857F] hover:text-[#111110] pb-3"
            >
              <ArrowUpDown className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* 3-Column Minimal Grid Layout identical to Shop page */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredServices.map((service: ServiceItem) => {
            const badgeText = service.tag || service.subcategory;
            return (
              <div key={service.id} className="group flex flex-col">
                {/* Badge above the frame */}
                <div className="h-6 mb-2 flex items-center justify-between">
                  {badgeText ? (
                    <span className="text-[10px] tracking-[0.14em] uppercase text-[#66635D] font-medium font-sans">
                      {badgeText}
                    </span>
                  ) : <span />}
                  <span className="text-[10px] font-mono text-[#88857F]/70">
                    {service.number}
                  </span>
                </div>

                {/* Minimal Clean Gray Frame */}
                <div
                  onClick={() => openBooking(service.name)}
                  className="cursor-pointer relative aspect-square w-full bg-[#EAE8E2]/60 overflow-hidden flex items-center justify-center transition-colors duration-500 group-hover:bg-[#EAE8E2]/90"
                >
                  <img
                    src={service.image}
                    alt={service.name}
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Subtle hover overlay hint */}
                  <div className="absolute inset-0 bg-[#111110]/0 group-hover:bg-[#111110]/10 transition-colors duration-300 flex items-end p-4">
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#FAF9F6] bg-[#111110]/80 backdrop-blur-sm px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Reserve Session
                    </span>
                  </div>
                </div>

                {/* Caption Bar underneath: Title on left, Price on right */}
                <div className="mt-4 flex items-baseline justify-between gap-4 text-[#111110]">
                  <button
                    type="button"
                    onClick={() => openBooking(service.name)}
                    className="text-left text-[12px] uppercase tracking-[0.08em] font-medium hover:underline underline-offset-4"
                  >
                    {service.name}
                  </button>
                  <span className="font-mono text-[13px] tracking-tight whitespace-nowrap">
                    {service.price || "By inquiry"}
                  </span>
                </div>

                {/* Description snippet */}
                <p className="mt-2 text-xs text-[#6F6A62] line-clamp-2 leading-relaxed">
                  {service.description}
                </p>

                {/* Included offerings preview */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {service.services.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="text-[9px] uppercase tracking-wider px-2 py-0.5 bg-[#EAE8E2]/50 text-[#55524C] border border-[#DDD9CF]"
                    >
                      {item}
                    </span>
                  ))}
                  {service.services.length > 3 && (
                    <span className="text-[9px] text-[#88857F] self-center">
                      +{service.services.length - 3} more
                    </span>
                  )}
                </div>

                {/* Quick actions on hover / mobile touch */}
                <div className="mt-4 flex items-center gap-3 pt-2 border-t border-[#E5E2DA] opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    type="button"
                    onClick={() => openBooking(service.name)}
                    className="text-[10px] uppercase tracking-wider text-[#111110] font-semibold underline underline-offset-4"
                  >
                    Book Now
                  </button>
                  <span className="text-[#CCC] text-xs">·</span>
                  <button
                    type="button"
                    onClick={() => openBooking(service.name)}
                    className="text-[10px] uppercase tracking-wider text-[#77746E] hover:text-[#111110]"
                  >
                    Inquire Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Minimal Pagination footer matching Shop design */}
        <div className="mt-24 pt-12 border-t border-[#E5E2DA] flex justify-center">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#77746E]">
            {[1, 2, 3].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setCurrentPage(num)}
                className={`px-1.5 py-0.5 transition-colors ${
                  currentPage === num
                    ? "text-[#111110] underline underline-offset-4 font-semibold"
                    : "hover:text-[#111110]"
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>

        {/* Standards Banner - clean & minimalist */}
        <div className="mt-24 border-t border-b border-[#E5E2DA] py-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#88857F]">
                Atelier Standards
              </p>
              <h2
                className="mt-2 font-serif text-3xl font-light text-[#111110]"
                style={{ fontFamily: "Aquilaf, serif" }}
              >
                Included with every booking
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#6F6A62]">
              Camera-tested luxury kits, strict hygiene protocols, and an unhurried, peaceful experience guaranteed across Calgary &amp; destination weddings.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 pt-4">
            {included.map((item) => (
              <div key={item} className="flex items-start gap-2">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#88857F]" />
                <span className="text-xs text-[#111110]/80">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Destination & Custom Proposal Banner */}
        <div className="mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 border border-[#E5E2DA] bg-[#EAE8E2]/30 p-8 sm:p-12">
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#88857F]">
              Custom &amp; Multi-Day · Canada
            </p>
            <h3
              className="mt-2 font-serif text-2xl font-light text-[#111110]"
              style={{ fontFamily: "Aquilaf, serif" }}
            >
              Planning a destination wedding or multi-ceremony celebration?
            </h3>
            <p className="mt-2 text-xs text-[#6F6A62] max-w-xl">
              We craft bespoke proposals for destination weddings in Banff, Canmore, Edmonton, Toronto, and nationwide.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openBooking()}
            className="inline-flex shrink-0 items-center gap-2 border border-[#111110] bg-[#111110] px-7 py-3 text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6] transition-colors hover:bg-transparent hover:text-[#111110]"
          >
            Start Inquiry <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Services;
