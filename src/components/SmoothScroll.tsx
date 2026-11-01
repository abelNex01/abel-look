import { useEffect } from "react";
import Lenis from "lenis";

// Keep a module-level reference to the active Lenis instance so ScrollManager can access it
let globalLenisInstance: Lenis | null = null;

export function getLenis() {
  return globalLenisInstance;
}

export function scrollToTopInstant() {
  if (globalLenisInstance) {
    globalLenisInstance.scrollTo(0, { immediate: true });
  }
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export function SmoothScroll() {
  useEffect(() => {
    // Check if user prefers reduced motion or is on touch screen
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;

    const lenis = new Lenis({
      duration: isTouch ? 0.8 : 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
      syncTouch: false,
    });

    globalLenisInstance = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      globalLenisInstance = null;
    };
  }, []);

  return null;
}
