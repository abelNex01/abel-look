import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { scrollToTopInstant } from "@/components/SmoothScroll";

const readHash = () => (typeof window === "undefined" ? "" : window.location.hash);

export function ScrollManager() {
  const [location] = useLocation();
  const [hash, setHash] = useState(readHash);

  // Disable browser's automatic scroll restoration on reload/history
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Always scroll to top immediately on hard reload / first load
    scrollToTopInstant();

    // Also handle beforeunload or reload events to ensure top position
    const handleLoad = () => {
      scrollToTopInstant();
    };

    window.addEventListener("load", handleLoad);
    return () => {
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  useEffect(() => {
    const syncHash = () => setHash(readHash());

    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    window.addEventListener("pushState", syncHash);
    window.addEventListener("replaceState", syncHash);

    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
      window.removeEventListener("pushState", syncHash);
      window.removeEventListener("replaceState", syncHash);
    };
  }, []);

  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 120);
      return () => window.clearTimeout(timer);
    }

    // Reset scroll to top on every route change immediately with Lenis & native DOM
    scrollToTopInstant();

    // Secondary safety frame to counter any async rendering height shifts
    const rafId = requestAnimationFrame(() => {
      scrollToTopInstant();
    });

    return () => cancelAnimationFrame(rafId);
  }, [location, hash]);

  return null;
}
