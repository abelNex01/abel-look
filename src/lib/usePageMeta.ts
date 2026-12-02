import { useEffect } from "react";

const DEFAULT_TITLE =
  "Abel Look Beauty Salon | Luxury Bridal Makeup, Habesha Artistry & Hair · Calgary, Canada";
const DEFAULT_DESCRIPTION =
  "Abel Look Beauty Salon — Calgary luxury bridal makeup, Ethiopian & Eritrean Habesha Kemis wedding styling, editorial photoshoot artistry, and bridal beauty across Canada.";

/**
 * Updates document title and meta description per route for SPA SEO.
 */
export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Abel Look Beauty Salon` : DEFAULT_TITLE;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", description || DEFAULT_DESCRIPTION);
    }
    return () => {
      document.title = DEFAULT_TITLE;
      if (metaDesc) {
        metaDesc.setAttribute("content", DEFAULT_DESCRIPTION);
      }
    };
  }, [title, description]);
}
