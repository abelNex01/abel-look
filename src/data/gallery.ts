// Featured slide collection images (Curated signature looks)
import slide1 from "@/assets/slides/slide1.webp";
import slide2 from "@/assets/slides/slide2.webp";
import slide3 from "@/assets/slides/slide3.webp";
import slide4 from "@/assets/slides/slide4.webp";
import slide5 from "@/assets/slides/slide5.webp";
import slide6 from "@/assets/slides/slide6.webp";
import slide7 from "@/assets/slides/slide7.webp";
import slide8 from "@/assets/slides/slide8.webp";

// Studio gallery collection
import g01 from "@/assets/gallery/gallery-01.webp";
import g02 from "@/assets/gallery/gallery-02.webp";
import g03 from "@/assets/gallery/gallery-03.webp";
import g04 from "@/assets/gallery/gallery-04.webp";
import g05 from "@/assets/gallery/gallery-05.webp";
import g06 from "@/assets/gallery/gallery-06.webp";
import g07 from "@/assets/gallery/gallery-07.webp";
import g08 from "@/assets/gallery/gallery-08.webp";
import g09 from "@/assets/gallery/gallery-09.webp";
import g10 from "@/assets/gallery/gallery-10.webp";
import g11 from "@/assets/gallery/gallery-11.webp";
import g12 from "@/assets/gallery/gallery-12.webp";
import g13 from "@/assets/gallery/gallery-13.webp";
import g14 from "@/assets/gallery/gallery-14.webp";
import g15 from "@/assets/gallery/gallery-15.webp";
import g16 from "@/assets/gallery/gallery-16.webp";
import g17 from "@/assets/gallery/gallery-17.webp";

export type GalleryItem = {
  id: string;
  src: string;
  title: string;
};

// Beautifully balanced and harmonized sequence across bridal, cultural, editorial, and hair artistry
export const GALLERY_IMAGES: GalleryItem[] = [
  // Row 1 - Striking Signature Entrances
  { id: "look-01", src: slide1, title: "The Bridal Portrait" },
  { id: "look-02", src: g01, title: "Sculpted Bridal Radiance" },
  { id: "look-03", src: slide2, title: "Heritage Ceremony" },
  { id: "look-04", src: g04, title: "Habesha Ceremony Couture" },

  // Row 2 - Editorial Elegance & Hair Artistry
  { id: "look-05", src: slide3, title: "Editorial No. 04" },
  { id: "look-06", src: g08, title: "Soft Glamour Hair Styling" },
  { id: "look-07", src: slide4, title: "The First Look" },
  { id: "look-08", src: g06, title: "Editorial Shadow & Light" },

  // Row 3 - Ceremonial Adornment & Radiance
  { id: "look-09", src: slide7, title: "Habesha Couture" },
  { id: "look-10", src: g02, title: "Timeless Veil & Contours" },
  { id: "look-11", src: slide5, title: "A Study in Light & Hair" },
  { id: "look-12", src: g13, title: "Habesha Melse Splendor" },

  // Row 4 - Modern Waves & Precision
  { id: "look-13", src: slide6, title: "Sculpted Glow" },
  { id: "look-14", src: g09, title: "Bridal Hair Waves & Texture" },
  { id: "look-15", src: slide8, title: "Evening Luster" },
  { id: "look-16", src: g05, title: "Traditional Headwear Elegance" },

  // Row 5 - Sublime Intimacy & Details
  { id: "look-17", src: g03, title: "Luminous Wedding Morning" },
  { id: "look-18", src: g15, title: "High-Fashion Editorial Finish" },
  { id: "look-19", src: g10, title: "Modern Romantic Updo" },
  { id: "look-20", src: g07, title: "Haute Contour & Velvet Glow" },

  // Row 6 - Pure Refinement
  { id: "look-21", src: g11, title: "Refined Natural Glow" },
  { id: "look-22", src: g14, title: "Traditional Braids & Adornment" },
  { id: "look-23", src: g12, title: "Sublime Bridal Profile" },
  { id: "look-24", src: g16, title: "Lash & Eye Precision" },
  { id: "look-25", src: g17, title: "Effortless Atelier Elegance" },
];
