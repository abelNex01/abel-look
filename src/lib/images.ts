import herobg from "@/assets/herobg.png";
import about from "@/assets/about.jpg";
import aboutsmall from "@/assets/aboutsmall.jpg";
import editorial1 from "@/assets/editorial1.jpg";
import editorial2 from "@/assets/editorial2.jpg";
import footerbg from "@/assets/footerbg.jpg";

import slide1 from "@/assets/slides/slide1.jpg";
import slide2 from "@/assets/slides/slide2.jpg";
import slide3 from "@/assets/slides/slide3.jpg";
import slide4 from "@/assets/slides/slide4.jpg";
import slide5 from "@/assets/slides/slide5.jpg";

export const IMAGES = {
  // Hero & About & Editorial sections
  hero: herobg,
  about: about,
  aboutSmall: aboutsmall,
  editorial1: editorial1,
  editorial2: editorial2,
  footer: footerbg,

  // Slides (Season Looks)
  slide1: slide1,
  slide2: slide2,
  slide3: slide3,
  slide4: slide4,
  slide5: slide5,

  // Mapped keys for backwards compatibility or sections referencing these keys:
  bridePortrait: slide1,
  heritagePortrait: slide2,
  headwrap: slide3,
  coupleClose: footerbg,
  whiteShirt: slide5,
  bwBeauty: about,
  brideBack: aboutsmall,
  suitEditorial: editorial1,
  blackDress: editorial2,
  habeshaBride: slide2,
  bouquet: slide4,
} as const;

export type ImageKey = keyof typeof IMAGES;
