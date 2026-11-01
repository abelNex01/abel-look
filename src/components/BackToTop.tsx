import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollTop = window.scrollY || document.documentElement.scrollTop;
          const docHeight =
            document.documentElement.scrollHeight - document.documentElement.clientHeight;

          // Calculate scroll progress percentage (0 to 100)
          const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
          setScrollProgress(progress);

          // Show button after scrolling down 320px
          if (scrollTop > 320) {
            setVisible(true);
          } else {
            setVisible(false);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Circular progress calculations (radius 18px, circum ~113.1px)
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all duration-500 ease-editorial ${visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none"
        }`}
    >
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top of page"
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-paper/90 backdrop-blur-md border border-stone text-ink shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:border-ink hover:bg-ink hover:text-paper hover:shadow-[0_12px_36px_rgb(0,0,0,0.12)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
      >
        {/* Subtle circular SVG progress ring */}
        <svg
          className="absolute inset-0 -rotate-90 pointer-events-none p-0.5"
          width="100%"
          height="100%"
          viewBox="0 0 44 44"
          aria-hidden="true"
        >
          {/* Subtle track circle */}
          <circle
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="opacity-10"
          />
          {/* Active progress stroke */}
          <circle
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="text-ink group-hover:text-paper transition-all duration-150 ease-out"
          />
        </svg>

        {/* Minimalist arrow icon */}
        <ArrowUp
          strokeWidth={1.5}
          className="h-4 w-4 relative z-10 transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5"
        />
      </button>
    </div>
  );
}

