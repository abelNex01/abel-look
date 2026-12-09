import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { useContent } from "@/context/ContentContext";

export function Gallery() {
  const { gallery: GALLERY_IMAGES, extra } = useContent();
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  // Keyboard navigation for fullscreen lightbox modal
  useEffect(() => {
    if (activeImageIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveImageIndex(null);
      } else if (e.key === "ArrowLeft") {
        setActiveImageIndex((prev) =>
          prev !== null ? (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length : 0
        );
      } else if (e.key === "ArrowRight") {
        setActiveImageIndex((prev) =>
          prev !== null ? (prev + 1) % GALLERY_IMAGES.length : 0
        );
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImageIndex, GALLERY_IMAGES.length]);

  const activeImage =
    activeImageIndex !== null ? GALLERY_IMAGES[activeImageIndex] : null;

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-[#111110]">
      {/* Main Top Header: Title & Description */}
      <div className="w-full px-4 sm:px-6 lg:px-8 pt-16 pb-10 sm:pt-24 sm:pb-14 text-center">
        <Reveal>
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-ink/20" />
            <span className="text-[10px] uppercase tracking-[0.28em] text-ink/50 font-sans">
              {extra.galleryEyebrow}
            </span>
            <span className="h-px w-8 bg-ink/20" />
          </div>

          <h1
            className="mt-4 font-serif text-[clamp(2.8rem,6vw,5.5rem)] font-light leading-[0.9] tracking-[-0.03em] text-[#111110]"
            style={{ fontFamily: "Aquilaf, serif" }}
          >
            {extra.galleryHeading}
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-xs sm:text-sm leading-relaxed text-muted font-sans font-light">
            A visual retrospective of timeless bridal artistry, Habesha cultural ceremonies, editorial commissions, and bespoke hair styling created in Calgary and across Canada.
          </p>
        </Reveal>
      </div>

      {/* Full-width 4-column edge-to-edge responsive grid with micro-gap */}
      <div className="w-full px-1 sm:px-1.5 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5">
          {GALLERY_IMAGES.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveImageIndex(index)}
              className="group relative cursor-pointer overflow-hidden bg-sand aspect-[3/4]"
            >
              <img
                src={item.src}
                alt="Abel Look Artistry"
                loading={index < 4 ? "eager" : "lazy"}
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImageIndex(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 p-2 sm:p-6"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveImageIndex(null)}
              className="absolute top-5 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Close fullscreen view"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Prev Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageIndex((prev) =>
                  prev !== null
                    ? (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
                    : 0
                );
              }}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageIndex((prev) =>
                  prev !== null ? (prev + 1) % GALLERY_IMAGES.length : 0
                );
              }}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Fullscreen Image Display with pure image, zero text */}
            <div
              className="relative max-h-[96vh] max-w-[96vw] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                key={activeImage.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                src={activeImage.src}
                alt="Abel Look Artistry Fullscreen"
                className="max-h-[94vh] w-auto max-w-full object-contain select-none shadow-2xl"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Gallery;
