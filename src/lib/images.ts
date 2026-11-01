import herobg from "@/assets/herobg.webp";
import about from "@/assets/about.webp";
import aboutsmall from "@/assets/aboutsmall.webp";
import editorial1 from "@/assets/editorial1.webp";
import editorial2 from "@/assets/editorial2.webp";
import footerbg from "@/assets/footerbg.webp";

import slide1 from "@/assets/slides/slide1.webp";
import slide2 from "@/assets/slides/slide2.webp";
import slide3 from "@/assets/slides/slide3.webp";
import slide4 from "@/assets/slides/slide4.webp";
import slide5 from "@/assets/slides/slide5.webp";
import slide6 from "@/assets/slides/slide6.webp";
import slide7 from "@/assets/slides/slide7.webp";
import slide8 from "@/assets/slides/slide8.webp";

import serviceBridal from "@/assets/services/bridal.webp";
import serviceTraditional from "@/assets/services/traditional.webp";
import serviceSpecial from "@/assets/services/special.webp";
import servicePhotoshoot from "@/assets/services/photoshoot.webp";
import serviceHair from "@/assets/services/hair.webp";
import serviceLash from "@/assets/services/lash.webp";
import serviceHena from "@/assets/services/hena.webp";
import serviceTraining from "@/assets/services/training.webp";

export const SERVICE_IMAGES = {
  bridal: serviceBridal,
  traditional: serviceTraditional,
  special: serviceSpecial,
  photoshoot: servicePhotoshoot,
  hair: serviceHair,
  lash: serviceLash,
  hena: serviceHena,
  training: serviceTraining,
} as const;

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
  slide6: slide6,
  slide7: slide7,
  slide8: slide8,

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
