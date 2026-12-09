import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import {
  atelierServices,
  seasonLooks as defaultSeasonLooks,
  reviews as defaultReviews,
  faqs as defaultFaqs,
  included as defaultIncluded,
  houseAdditions as defaultHouseAdditions,
  INSTAGRAM,
  INSTAGRAM_DM,
  INSTAGRAM_HANDLE,
  type ServiceItem,
  type Faq,
} from "@/data/site";
import { GALLERY_IMAGES, type GalleryItem } from "@/data/gallery";
import { IMAGES } from "@/lib/images";
import { STUDIO_KNOWLEDGE } from "@/lib/chatbotKnowledge";
import hero1 from "@/assets/herobg.webp";
import hero2 from "@/assets/hero2.webp";
import hero3 from "@/assets/hero3.webp";
import faqHeroDefault from "@/assets/faqhero.webp";

export interface HeroSlide {
  image: string;
  alt: string;
  focal: string;
  line1: string;
  italic: string;
}

export interface AboutContent {
  eyebrow: string;
  headingPrefix: string;
  headingItalic: string;
  headingSuffix: string;
  tags: string[];
  para1: string;
  para2: string;
  para3: string;
  para4: string;
  quote: string;
  founderName: string;
  founderRole: string;
  mainImage: string;
  smallImage: string;
}

export interface EditorialStripContent {
  eyebrow: string;
  headingPrefix: string;
  headingItalic: string;
  description: string;
  ctaLabel: string;
  image1: string;
  image2: string;
}

export interface ReviewItem {
  id?: string;
  name: string;
  type: string;
  location: string;
  quote: string;
}

export interface SeasonLookItem {
  id?: string;
  index: string;
  title: string;
  category: string;
  image: string;
  note: string;
  focal: string;
}

export interface PageSectionsExtra {
  heroEyebrow: string;
  seasonEyebrow: string;
  seasonHeading: string;
  seasonDescription: string;
  servicesEyebrow: string;
  servicesHeading: string;
  aiEyebrow: string;
  aiHeadingPrefix: string;
  aiHeadingItalic: string;
  aiPlaceholder: string;
  reviewsEyebrow: string;
  reviewsHeadingPrefix: string;
  reviewsHeadingItalic: string;
  reviewsSubtitle: string;
  contactEyebrow: string;
  contactHeadingPrefix: string;
  contactHeadingItalic: string;
  contactDescription: string;
  footerEyebrow: string;
  footerLine1: string;
  footerLine2: string;
  footerBgImage: string;
  galleryEyebrow: string;
  galleryHeading: string;
  pricingEyebrow: string;
  pricingBadge: string;
  faqTitle: string;
  faqHeroImage: string;
}

export interface GlobalSettings {
  instagram: string;
  instagramDm: string;
  instagramHandle: string;
  tiktok: string;
  email: string;
  phone: string;
  seoTitle: string;
  seoDescription: string;
  chatbotKnowledge: string;
}

export interface CmsContent {
  heroSlides: HeroSlide[];
  about: AboutContent;
  editorialStrip: EditorialStripContent;
  extra: PageSectionsExtra;
  seasonLooks: SeasonLookItem[];
  services: ServiceItem[];
  gallery: GalleryItem[];
  reviews: ReviewItem[];
  faqs: Faq[];
  included: string[];
  houseAdditions: { name: string; price: string }[];
  settings: GlobalSettings;
  isPreviewMode: boolean;
  isLoading: boolean;
  refreshContent: () => Promise<void>;
}

const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    image: hero1,
    alt: "A bride and groom in black tie, photographed on desert dunes",
    focal: "object-[54%_28%]",
    line1: "LOOKS YOU",
    italic: "REMEMBER",
  },
  {
    image: hero2,
    alt: "High-fashion bridal elegance and couture hair styling",
    focal: "object-[center_28%]",
    line1: "BEAUTY BEYOND",
    italic: "CONVENTION",
  },
  {
    image: hero3,
    alt: "Timeless wedding portrait with radiant bespoke artistry",
    focal: "object-[center_25%]",
    line1: "TIMELESS FOR",
    italic: "THE CAMERA",
  },
];

const DEFAULT_ABOUT: AboutContent = {
  eyebrow: "The artist",
  headingPrefix: "Where ",
  headingItalic: "radiance",
  headingSuffix: " meets heritage",
  tags: ["About the artist", "A decade of artistry", "Calgary, Canada", "Habesha heritage"],
  para1:
    "With over a decade of experience in the beauty industry, Abel is a passionate makeup artist and hairstylist dedicated to creating timeless, refined, and beautifully personalized looks.",
  para2:
    "Combining technical expertise with a strong eye for detail, Abel believes that true beauty lies in enhancing each client’s individual features and natural elegance. His approach is centered on understanding every client’s vision—providing a personalized experience and delivering results that reflect their unique style and personality.",
  para3:
    "Known for his creativity, professionalism, and attention to detail, Abel takes pride in creating beautiful transformations while ensuring every client feels confident, comfortable, and exceptional.",
  para4:
    "Whether preparing for a special occasion or simply looking to elevate your everyday look, Abel brings artistry, experience, and passion to every appointment.",
  quote: "We don’t create a mask. We turn the volume up on you",
  founderName: "Abel",
  founderRole: "Founder & lead artist · Calgary, Canada",
  mainImage: IMAGES.about,
  smallImage: IMAGES.aboutSmall,
};

const DEFAULT_EDITORIAL: EditorialStripContent = {
  eyebrow: "Reserve Your Date",
  headingPrefix: "Bridal ",
  headingItalic: "Booking",
  description:
    "Securing your wedding morning with Abel Look is an unhurried, bespoke experience. From trial consultations to final veil placement, we dedicate our full focus to you—ensuring you feel radiant, calm, and effortlessly timeless.",
  ctaLabel: "Reserve Your Date",
  image1: IMAGES.editorial1,
  image2: IMAGES.editorial2,
};

const DEFAULT_EXTRA: PageSectionsExtra = {
  heroEyebrow: "Est. 2018",
  seasonEyebrow: "Our Work",
  seasonHeading: "Portfolio Gallery",
  seasonDescription:
    "A curated collection of our makeup artistry, showcasing beautiful transformations, timeless bridal looks, and creative expressions that celebrate every individual's unique beauty.",
  servicesEyebrow: "Atelier Portfolio",
  servicesHeading: "Services and Artistry",
  aiEyebrow: "Atelier Concierge",
  aiHeadingPrefix: "Consult the ",
  aiHeadingItalic: "Atelier",
  aiPlaceholder: "Ask about skin prep, Habesha styling, or bridal timing…",
  reviewsEyebrow: "Kind words",
  reviewsHeadingPrefix: "Words from our ",
  reviewsHeadingItalic: "clients",
  reviewsSubtitle: "A few notes from the brides and creative directors who trusted us across Canada.",
  contactEyebrow: "Get in touch",
  contactHeadingPrefix: "Begin your ",
  contactHeadingItalic: "conversation",
  contactDescription:
    "Have a date in mind or a question about custom wedding packages? Send a quick note and our Calgary atelier will respond promptly.",
  footerEyebrow: "Ready to begin?",
  footerLine1: "Unveil your beauty",
  footerLine2: "Embrace your elegance",
  footerBgImage: IMAGES.footer,
  galleryEyebrow: "Atelier Portfolio",
  galleryHeading: "Artistry Gallery",
  pricingEyebrow: "Investment Guide",
  pricingBadge: "Booking 2026 / 2027",
  faqTitle: "FAQ",
  faqHeroImage: faqHeroDefault,
};

const DEFAULT_SETTINGS: GlobalSettings = {
  instagram: INSTAGRAM,
  instagramDm: INSTAGRAM_DM,
  instagramHandle: INSTAGRAM_HANDLE,
  tiktok: "https://www.tiktok.com/@abel_look",
  email: "Abellook2022@gmail.com",
  phone: "+1-403-605-6486",
  seoTitle: "Abel Look Beauty Salon | Luxury Bridal Makeup, Habesha Artistry & Hair · Calgary, Canada",
  seoDescription:
    "Abel Look Beauty Salon — Calgary luxury bridal makeup, Ethiopian & Eritrean Habesha Kemis wedding styling, editorial photoshoot artistry, and bridal beauty across Canada.",
  chatbotKnowledge: STUDIO_KNOWLEDGE,
};

/**
 * Ensures stale localhost (/src/assets/...) or old-build hashed (/assets/...) URLs
 * saved in the database safely fall back to the current build's bundled image.
 * Real external/Supabase Storage URLs (https://...) are always preserved.
 */
function resolveImageUrl(url: string | undefined, fallback: string): string {
  if (!url) return fallback;
  if (url.startsWith("https://") || url.startsWith("http://") || url.startsWith("data:")) {
    return url;
  }
  return fallback;
}

const ContentContext = createContext<CmsContent>({
  heroSlides: DEFAULT_HERO_SLIDES,
  about: DEFAULT_ABOUT,
  editorialStrip: DEFAULT_EDITORIAL,
  extra: DEFAULT_EXTRA,
  seasonLooks: defaultSeasonLooks.map((l) => ({
    ...l,
    image: IMAGES[l.image] || IMAGES.slide1,
  })),
  services: atelierServices,
  gallery: GALLERY_IMAGES,
  reviews: defaultReviews,
  faqs: defaultFaqs,
  included: defaultIncluded,
  houseAdditions: defaultHouseAdditions,
  settings: DEFAULT_SETTINGS,
  isPreviewMode: false,
  isLoading: false,
  refreshContent: async () => {},
});

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(DEFAULT_HERO_SLIDES);
  const [about, setAbout] = useState<AboutContent>(DEFAULT_ABOUT);
  const [editorialStrip, setEditorialStrip] = useState<EditorialStripContent>(DEFAULT_EDITORIAL);
  const [extra, setExtra] = useState<PageSectionsExtra>(DEFAULT_EXTRA);
  const [seasonLooks, setSeasonLooks] = useState<SeasonLookItem[]>(
    defaultSeasonLooks.map((l) => ({
      ...l,
      image: IMAGES[l.image] || IMAGES.slide1,
    }))
  );
  const [services, setServices] = useState<ServiceItem[]>(atelierServices);
  const [gallery, setGallery] = useState<GalleryItem[]>(GALLERY_IMAGES);
  const [reviews, setReviews] = useState<ReviewItem[]>(defaultReviews);
  const [faqs, setFaqs] = useState<Faq[]>(defaultFaqs);
  const [included, setIncluded] = useState<string[]>(defaultIncluded);
  const [houseAdditions, setHouseAdditions] = useState<{ name: string; price: string }[]>(defaultHouseAdditions);
  const [settings, setSettings] = useState<GlobalSettings>(DEFAULT_SETTINGS);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const refreshContent = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) return;
    setIsLoading(true);
    try {
      const params = new URLSearchParams(window.location.search);
      const wantsPreview = params.get("preview") === "true";
      const { data: sessionData } = await supabase.auth.getSession();
      const useDraft = wantsPreview && Boolean(sessionData.session);
      setIsPreviewMode(useDraft);

      const [sectionsRes, settingsRes, servicesRes, seasonRes, galleryRes, reviewsRes, faqsRes] =
        await Promise.all([
          supabase.from("page_sections").select("*"),
          supabase.from("site_settings").select("*"),
          supabase.from("services").select("*").order("sort_order", { ascending: true }),
          supabase.from("season_looks").select("*").order("sort_order", { ascending: true }),
          supabase.from("gallery_items").select("*").order("sort_order", { ascending: true }),
          supabase.from("reviews").select("*").order("sort_order", { ascending: true }),
          supabase.from("faqs").select("*").order("sort_order", { ascending: true }),
        ]);

      if (sectionsRes.data?.length) {
        for (const row of sectionsRes.data) {
          const payload = useDraft ? row.draft_content : row.published_content;
          if (!payload || Object.keys(payload).length === 0) continue;
          if (row.section_key === "hero_slides" && Array.isArray(payload.slides)) {
            setHeroSlides(
              payload.slides.map((s: HeroSlide, i: number) => ({
                ...s,
                image: resolveImageUrl(s.image, DEFAULT_HERO_SLIDES[i % DEFAULT_HERO_SLIDES.length].image),
              }))
            );
          } else if (row.section_key === "about") {
            setAbout((prev) => ({
              ...prev,
              ...payload,
              mainImage: resolveImageUrl(payload.mainImage, DEFAULT_ABOUT.mainImage),
              smallImage: resolveImageUrl(payload.smallImage, DEFAULT_ABOUT.smallImage),
            }));
          } else if (row.section_key === "editorial_strip") {
            setEditorialStrip((prev) => ({
              ...prev,
              ...payload,
              image1: resolveImageUrl(payload.image1, DEFAULT_EDITORIAL.image1),
              image2: resolveImageUrl(payload.image2, DEFAULT_EDITORIAL.image2),
            }));
          } else if (row.section_key === "extra") {
            setExtra((prev) => ({
              ...prev,
              ...payload,
              footerBgImage: resolveImageUrl(payload.footerBgImage, DEFAULT_EXTRA.footerBgImage),
              faqHeroImage: resolveImageUrl(payload.faqHeroImage, DEFAULT_EXTRA.faqHeroImage),
            }));
            if (Array.isArray(payload.included)) setIncluded(payload.included);
            if (Array.isArray(payload.houseAdditions)) setHouseAdditions(payload.houseAdditions);
          }
        }
      }

      if (settingsRes.data?.length) {
        const globalRow = settingsRes.data.find((r) => r.key === "global");
        if (globalRow) {
          const payload = useDraft ? globalRow.draft_value : globalRow.published_value;
          if (payload && Object.keys(payload).length > 0) {
            setSettings((prev) => ({ ...prev, ...payload }));
          }
        }
      }

      if (servicesRes.data?.length) {
        setServices(
          servicesRes.data.map((s, idx) => ({
            id: s.id,
            number: s.number,
            name: s.name,
            category: s.category,
            subcategory: s.subcategory,
            image: resolveImageUrl(s.image_url, atelierServices[idx % atelierServices.length]?.image || IMAGES.hero),
            description: s.description,
            services: Array.isArray(s.services_list) ? s.services_list : [],
            price: s.price || undefined,
            priceNote: s.price_note || undefined,
            tag: s.tag || undefined,
          }))
        );
      }

      if (seasonRes.data?.length) {
        setSeasonLooks(
          seasonRes.data.map((l, idx) => ({
            id: l.id,
            index: l.index_label,
            title: l.title,
            category: l.category,
            image: resolveImageUrl(
              l.image_url,
              IMAGES[defaultSeasonLooks[idx % defaultSeasonLooks.length]?.image || "slide1"]
            ),
            note: l.note,
            focal: l.focal_point,
          }))
        );
      }

      if (galleryRes.data?.length) {
        setGallery(
          galleryRes.data.map((g, idx) => ({
            id: g.id,
            src: resolveImageUrl(g.image_url, GALLERY_IMAGES[idx % GALLERY_IMAGES.length]?.src || IMAGES.slide1),
            title: g.title,
          }))
        );
      }

      if (reviewsRes.data?.length) {
        setReviews(
          reviewsRes.data.map((r) => ({
            id: r.id,
            name: r.author,
            type: r.role_or_event,
            location: r.location || "Calgary, AB",
            quote: r.quote,
          }))
        );
      }

      if (faqsRes.data?.length) {
        setFaqs(
          faqsRes.data.map((f) => ({
            category: f.category,
            question: f.question,
            answer: f.answer,
          }))
        );
      }
    } catch (err) {
      console.warn("CMS fetch fallback to static data:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshContent();
  }, [refreshContent]);

  return (
    <ContentContext.Provider
      value={{
        heroSlides,
        about,
        editorialStrip,
        extra,
        seasonLooks,
        services,
        gallery,
        reviews,
        faqs,
        included,
        houseAdditions,
        settings,
        isPreviewMode,
        isLoading,
        refreshContent,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  return useContext(ContentContext);
}
