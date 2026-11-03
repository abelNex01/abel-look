import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { usePreloader } from "@/context/PreloaderContext";
import { getLenis } from "@/components/SmoothScroll";
import logoSvg from "@/assets/logo.svg";

export function LoadingScreen() {
  const { preloaderDone, setPreloaderDone, isMoving, setIsMoving } = usePreloader();
  const [phase, setPhase] = useState<"initial" | "center" | "moving" | "done">("initial");

  // Default dimensions based on screen width
  const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
  const isLg = typeof window !== "undefined" && window.innerWidth >= 1024;
  const initialLogoSize = isMobile ? 120 : 160;

  const [initialSize] = useState<{ width: number; height: number }>({
    width: initialLogoSize,
    height: initialLogoSize,
  });

  const [centerCoords, setCenterCoords] = useState<{ x: number; y: number }>({
    x: typeof window !== "undefined" ? window.innerWidth / 2 : 0,
    y: typeof window !== "undefined" ? window.innerHeight / 2 : 0,
  });

  const [targetCoords, setTargetCoords] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  }>({
    x: typeof window !== "undefined" ? window.innerWidth / 2 : 0,
    y: isLg ? 44 : 36,
    width: isLg ? 64 : 48,
    height: isLg ? 64 : 48,
  });

  const getTargetPosition = () => {
    const el = document.getElementById("navbar-logo");
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        return {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          width: rect.width,
          height: rect.height,
        };
      }
    }
    const lg = window.innerWidth >= 1024;
    return {
      x: window.innerWidth / 2,
      y: lg ? 44 : 36,
      width: lg ? 64 : 48,
      height: lg ? 64 : 48,
    };
  };

  useEffect(() => {
    // If user prefers reduced motion, skip intro sequence
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPreloaderDone(true);
      return;
    }

    // Scroll to top instantly and lock scrolling
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();

    // Prevent touchmove/wheel during intro
    const preventScroll = (e: Event) => {
      e.preventDefault();
    };
    window.addEventListener("wheel", preventScroll, { passive: false, capture: true });
    window.addEventListener("touchmove", preventScroll, { passive: false, capture: true });

    // Update center and target coordinates on mount
    setCenterCoords({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    });
    setTargetCoords(getTargetPosition());

    // Step 1: Reveal logo in center
    const revealTimer = setTimeout(() => {
      setPhase("center");
    }, 80);

    // Step 2: Measure target navbar logo & start moving
    const moveTimer = setTimeout(() => {
      setTargetCoords(getTargetPosition());
      setPhase("moving");
      setIsMoving(true);
    }, 1100);

    // Step 3: Complete transition, unlock scroll, hand off to real navbar logo
    const doneTimer = setTimeout(() => {
      setPhase("done");
      setPreloaderDone(true);
      document.body.style.overflow = originalOverflow;
      getLenis()?.start();
      window.removeEventListener("wheel", preventScroll, true);
      window.removeEventListener("touchmove", preventScroll, true);
    }, 2180);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(moveTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = originalOverflow;
      getLenis()?.start();
      window.removeEventListener("wheel", preventScroll, true);
      window.removeEventListener("touchmove", preventScroll, true);
    };
  }, [setPreloaderDone, setIsMoving]);

  if (preloaderDone || phase === "done") return null;

  const isMovingPhase = phase === "moving";
  const isCenterOrMoving = phase === "center" || phase === "moving";

  return (
    <div
      id="preloader-outer"
      className="fixed inset-0 z-[100] pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Preloader background curtain - slides up like Spyker Cars */}
      <motion.div
        id="preloader-wrapper"
        className="absolute inset-0 bg-[#FAF9F6] shadow-[0_25px_60px_rgba(0,0,0,0.15)] pointer-events-auto"
        initial={{ y: "0%" }}
        animate={{ y: isMovingPhase ? "-100%" : "0%" }}
        transition={{
          duration: 1.05,
          ease: [0.76, 0, 0.24, 1],
        }}
      />

      {/* Moving and resizing logo */}
      <motion.div
        className="fixed z-[101] flex items-center justify-center pointer-events-none"
        initial={{
          x: "-50%",
          y: "-50%",
          left: centerCoords.x,
          top: centerCoords.y,
          width: initialSize.width,
          height: initialSize.height,
          opacity: 0,
          scale: 0.9,
        }}
        animate={
          isMovingPhase
            ? {
              x: "-50%",
              y: "-50%",
              left: targetCoords.x,
              top: targetCoords.y,
              width: targetCoords.width,
              height: targetCoords.height,
              opacity: 1,
              scale: 1,
            }
            : isCenterOrMoving
              ? {
                x: "-50%",
                y: "-50%",
                left: centerCoords.x,
                top: centerCoords.y,
                width: initialSize.width,
                height: initialSize.height,
                opacity: 1,
                scale: 1,
              }
              : {
                x: "-50%",
                y: "-50%",
                left: centerCoords.x,
                top: centerCoords.y,
                width: initialSize.width,
                height: initialSize.height,
                opacity: 0,
                scale: 0.9,
              }
        }
        transition={
          isMovingPhase
            ? {
              left: { duration: 1.05, ease: [0.76, 0, 0.24, 1] },
              top: { duration: 1.05, ease: [0.76, 0, 0.24, 1] },
              width: { duration: 1.05, ease: [0.76, 0, 0.24, 1] },
              height: { duration: 1.05, ease: [0.76, 0, 0.24, 1] },
              opacity: { duration: 0.3 },
              scale: { duration: 1.05, ease: [0.76, 0, 0.24, 1] },
            }
            : {
              opacity: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
            }
        }
      >
        <img
          src={logoSvg}
          alt="Abel Look"
          className="h-full w-full object-contain pointer-events-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
        />
      </motion.div>
    </div>
  );
}
