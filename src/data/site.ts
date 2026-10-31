import type { ImageKey } from "@/lib/images";

export const INSTAGRAM = "https://www.instagram.com/abel_look/";
export const INSTAGRAM_DM = "https://ig.me/m/abel_look";
export const INSTAGRAM_HANDLE = "@abel_look";

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Shop", href: "/shop" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
];

export const seasonLooks: {
  index: string;
  title: string;
  category: string;
  image: ImageKey;
  note: string;
  focal: string;
}[] = [
    {
      index: "01",
      title: "The Bridal Portrait",
      category: "Bridal",
      image: "slide1",
      note: "Classic glamour, softened.",
      focal: "50% 14%",
    },
    {
      index: "02",
      title: "Heritage Ceremony",
      category: "Habesha",
      image: "slide2",
      note: "Heritage, held lightly.",
      focal: "50% 26%",
    },
    {
      index: "03",
      title: "Editorial No. 04",
      category: "Editorial",
      image: "slide3",
      note: "A study in sculpted light.",
      focal: "50% 16%",
    },
    {
      index: "04",
      title: "The First Look",
      category: "Bridal",
      image: "slide4",
      note: "The moment before the room.",
      focal: "50% 30%",
    },
    {
      index: "05",
      title: "A Study in Light",
      category: "Hair",
      image: "slide5",
      note: "Texture, movement, ease.",
      focal: "50% 18%",
    },
  ];

export type ServiceItem = {
  id: string;
  number: string;
  name: string;
  category: "Main Makeup" | "Additional Beauty";
  subcategory: string;
  image: string;
  description: string;
  services: string[];
  price?: string;
  priceNote?: string;
  tag?: string;
};

export const atelierServices: ServiceItem[] = [
  // 1. Main Makeup Services
  {
    id: "bridal-makeup",
    number: "01",
    name: "Bridal Makeup",
    category: "Main Makeup",
    subcategory: "Bridal & Heritage",
    image:
      "https://images.openai.com/static-rsc-4/P2pDLdL58EzDcx9oJVZKptYs3qgn7yI5OUWZUTTqDbRG8OlZnFZeh0rpyZlD8TfpppZtyyEYTY8xfjdDg6G_X8CxW4ZneUB3jPoISrxi3MPXSQyV0wkSCod7d5b4yrQGGQRB3sbLWuNidnRRuyB4yNQHkobgAQohX_aUBJ2MPuM?purpose=inline",
    description:
      "Timeless, luminous bridal beauty tailored for your wedding morning. Composed for emotion, high-definition photography, and effortless longevity.",
    services: [
      "Traditional Ethiopian bridal makeup",
      "Modern bridal makeup",
      "Civil wedding makeup",
      "Engagement makeup",
      "Bridal party makeup",
      "Wedding-day touch-ups",
    ],
    price: "from $380",
    priceNote: "Wedding day · full kit & prep",
    tag: "Signature",
  },
  {
    id: "traditional-habesha",
    number: "02",
    name: "Traditional Habesha Makeup",
    category: "Main Makeup",
    subcategory: "Cultural & Ceremonial",
    image:
      "https://images.openai.com/static-rsc-4/PnwZQ1PCBxpa2JZzhnm66GClupcYfotLrOl1vDiBP0t8PZd-t60P3piYwd-8LJX76Q0Yjuh6V_CPY3-AmIatXmZ57sKMpaI03IGOCsUsSVlu5-5RbX0gUAJyPuubHQXiOGzemYbQ0eOxhllsyiAKKihBJHejbxvTvkZc4SvDKZA?purpose=inline",
    description:
      "Honouring rich Ethiopian & Eritrean heritage with reverence. Masterful makeup harmonized with traditional Kemis, jewellery, and celebration aesthetics.",
    services: [
      "Habesha Kemis makeup",
      "Cultural ceremony makeup (Melse / Kebero)",
      "Traditional engagement looks",
      "Timket and cultural celebration makeup",
      "Traditional hairstyle coordination & jewellery styling",
    ],
    price: "from $650",
    priceNote: "Wedding + Melse packages available",
    tag: "Heritage",
  },
  {
    id: "special-occasion",
    number: "03",
    name: "Special Occasion Makeup",
    category: "Main Makeup",
    subcategory: "Events & Evening",
    image:
      "https://images.openai.com/static-rsc-4/gUSyukczFW2WihuOLYO_Npu0zbmZIEVSshfGfJse48jYZD7SG4LyG7ul2O3aqbOK_26QZbo4D9Ft_VdQ64U0i5PRQShhrbV5lifVhyMH-Vy_LfFMUeJDX90z1RvwwFrhGxtek6sx_lzL3r3zdeXQiaUW39EHEI_cSxnrixHm_HE?purpose=inline",
    description:
      "Elevated, radiant artistry crafted for milestones, galas, and celebrations. Sculpted to highlight your natural bone structure and personal flair.",
    services: [
      "Birthday makeup",
      "Graduation makeup",
      "Party and event makeup",
      "Anniversary makeup",
      "Dinner and evening makeup",
    ],
    price: "from $160",
    priceNote: "In-studio or on-location",
    tag: "Glamour",
  },
  {
    id: "editorial-photoshoot",
    number: "04",
    name: "Photoshoot & Editorial Makeup",
    category: "Main Makeup",
    subcategory: "Creative & On Set",
    image:
      "https://images.openai.com/static-rsc-4/nDCNl1NsemZphKgqeSj0A4hOZbhvt4viccb9fQw_aN7Ka8fhkOyDFBFsly7AFEz_b-LujnEW17pBBmwBU-2LNWl2ZOa1EttlfZRUapKwH17ymNfduEwQruK8aaSKR5T_EQ-K2j9XXP456Kzc7PwDU8UvB2uFgrLEpvYSnj1-hmE?purpose=inline",
    description:
      "Camera-ready precision for campaigns, fashion editorials, and commercial productions. Flawless under studio strobes, continuous lighting, and natural sun.",
    services: [
      "Fashion photoshoot makeup",
      "Professional portrait makeup",
      "Model makeup",
      "Editorial and creative makeup",
      "Commercial and advertising makeup",
    ],
    price: "from $220",
    priceNote: "Hourly / Day rates available",
    tag: "Editorial",
  },

  // 2. Additional Beauty Services
  {
    id: "hair-styling",
    number: "05",
    name: "Hair Styling",
    category: "Additional Beauty",
    subcategory: "Bridal & Cultural Hair",
    image:
      "https://images.openai.com/static-rsc-4/sGd7G6FhEk4CRulX9BQsm_ENKHqQs-OtD8wx6oiRx_ZCXi_H149pEIeqou_VeO3M04dwxdWmrKyNfM3DRWipoy63DCEbaRLa50OiOSa5lqwNiV4k76MLHv8VExZkzx3z34lG4Hoi8kXo9RS-QpZQLdX7IY94f6Re7aGkRF-Y7TU?purpose=inline",
    description:
      "From sculptural Habesha braids and traditional crowns to Hollywood waves and sleek modern updos, finished with long-lasting hold and shine.",
    services: [
      "Bridal hairstyling",
      "Traditional Habesha hairstyles (Albaso / Sheruba)",
      "Braids and updos",
      "Curls and straightening",
      "Hair accessories and extensions placement",
    ],
    price: "from $150",
    priceNote: "Standalone or bundled with glam",
    tag: "Atelier Hair",
  },
  {
    id: "brow-lash",
    number: "06",
    name: "Brow & Lash Services",
    category: "Additional Beauty",
    subcategory: "Lash & Brow Bar",
    image:
      "https://images.openai.com/static-rsc-4/V_vb6gwfpKU0rB_K5QgXiP6vU-nvlAgolEq2jWAQsGoRxul49q-g8AP7K4kf7iOaSNX5H0xECF3ecf0JPbXriHGP9_guUPFHr125tGqdQxnvjk_cNiD4s7xrTHQluEz65CNX-KcO-kMwPC0M4BDGsOFG-Qez5ulo1phF3BV5nyI?purpose=inline",
    description:
      "Enhance your gaze with precision architectural brow shaping and luxurious lash enhancements designed to elevate everyday beauty and event looks.",
    services: [
      "Eyebrow shaping",
      "Eyebrow tinting",
      "Eyelash extensions",
      "False lash application",
      "Brow and lash lifting",
    ],
    price: "from $45",
    priceNote: "Studio appointments",
    tag: "Detailing",
  },
  {
    id: "henna-art",
    number: "07",
    name: "Henna Art",
    category: "Additional Beauty",
    subcategory: "Ceremonial Art",
    image:
      "https://images.openai.com/static-rsc-4/LzuHPgIgla0BB1GyUO6j1e6NRj-YLgMFVmcb2PuhmOA-zxfD5C5LMnfPVo37PQBX98y49pQud8HnLV10cmfqUgUOiGtoaZMuaGJ5nvYQD5oZ_RZM6qIppKDLJY0xM2pmuNsEbThoXPDxnI1hLvHkKIMr6iUwIWlhOR_ZoJ3Lm1Q?purpose=inline",
    description:
      "Intricate, organic henna body art crafted for weddings, bridal blessings, and joyful cultural ceremonies using premium, dark-staining natural henna.",
    services: [
      "Traditional bridal henna",
      "Engagement henna",
      "Cultural celebration henna",
      "Modern henna designs",
    ],
    price: "from $85",
    priceNote: "Custom placement & coverage",
    tag: "Ceremonial",
  },
  {
    id: "makeup-training",
    number: "08",
    name: "Makeup Training & Consultation",
    category: "Additional Beauty",
    subcategory: "Education & Masterclasses",
    image:
      "https://images.openai.com/static-rsc-4/iQ9E49nTF4btbsLfLQPs2MpaTxvwMYRBUa5x8U2EYObXsx-aAj_Gg8PzlIjho1cy1_-aEkJT5l8I3kShCQhFLO48-nT8jvJuKdWNNZE5Z8P-x2Qom2GC2CXnm0X7vSixOrZ-nVdywQNmtCHa6B0dgKzXA_CtMnUHFPfap8x1wGc?purpose=inline",
    description:
      "One-on-one private lessons and hands-on professional courses covering contouring, skin prep, shade matching, and technique mastery.",
    services: [
      "Personal makeup lessons",
      "Beginner makeup training",
      "Professional makeup courses",
      "Product recommendations",
      "Skincare and makeup consultations",
    ],
    price: "from $190",
    priceNote: "Hands-on instruction · kit audit",
    tag: "Masterclass",
  },
];

// Backwards compatibility alias for components that consume `packages`
export const packages = atelierServices.map((item) => ({
  id: item.id,
  number: item.number,
  name: item.name,
  price: item.price || "By inquiry",
  priceNote: item.priceNote || "Custom proposal",
  description: item.description,
  includes: item.services,
  image: item.image,
  focal: "50% 25%",
  tag: item.tag || "Atelier",
  category: item.subcategory,
  bookingValue: item.name,
}));

export const included = [

  "Premium lashes",
  "Skin prep & setting",
  "Calm, unhurried morning",
  "Travel consultation",
  "Touch-up plan",
];

export const houseAdditions = [
  { name: "Additional makeup artist", price: "from $95 / hr" },
  { name: "Early call time · before 7am", price: "+ $60" },
  { name: "Destination travel", price: "quoted by city" },
  { name: "Additional look", price: "from $80" },
  { name: "On-site touch-up artist", price: "from $45 / hr" },
  { name: "Private studio session", price: "from $150" },
];

export const reviews = [
  {
    quote:
      "Abel understood the assignment before I could even explain it. My skin looked like skin, my hair survived a mountain windstorm, and I still felt like myself in every photograph.",
    name: "Sofia R.",
    location: "Banff, AB · Canada",
    type: "Bride · September 2025",
  },
  {
    quote:
      "The morning was calm, organised and genuinely joyful. My mum, my sister and I were all ready early — which has never happened at a wedding in our family.",
    name: "Hanna T.",
    location: "Calgary, AB · Canada",
    type: "Bride · July 2025",
  },
  {
    quote:
      "He honoured every detail of our Habesha ceremony while keeping the makeup modern and fresh. I have never felt more myself in my own skin.",
    name: "Meron A.",
    location: "Toronto, ON · Canada",
    type: "Bride · June 2025",
  },
  {
    quote:
      "His attention to skin texture and subtle radiance is rare. Every single guest complimented how natural yet elevated the look stayed from morning until midnight.",
    name: "Elena M.",
    location: "Canmore, AB · Canada",
    type: "Bride · August 2025",
  },
  {
    quote:
      "Working with Abel for our editorial campaign in the Rockies was seamless. The precision, speed, and creative discipline on set are unmatched.",
    name: "Camille V.",
    location: "Vancouver, BC · Canada",
    type: "Creative Director · Editorial",
  },
  {
    quote:
      "The traditional Habesha headpiece placement was handled with such care and reverence. He created a timeless harmony between heritage and modern elegance.",
    name: "Saba G.",
    location: "Edmonton, AB · Canada",
    type: "Bride · October 2025",
  },
];

export const eventTypes = [
  {
    value: "Bridal Makeup",
    label: "Bridal Makeup",
    eyebrow: "Wedding day",
    description: "Traditional Ethiopian, modern, civil, engagement or bridal party.",
    icon: "gem",
  },
  {
    value: "Traditional Habesha",
    label: "Traditional Habesha",
    eyebrow: "Heritage",
    description: "Habesha Kemis, Melse, Timket & cultural ceremony makeup.",
    icon: "crown",
  },
  {
    value: "Special Occasion",
    label: "Special Occasion",
    eyebrow: "Celebrations",
    description: "Birthdays, graduations, anniversaries, dinners & galas.",
    icon: "sparkles",
  },
  {
    value: "Photoshoot & Editorial",
    label: "Photoshoot & Editorial",
    eyebrow: "On set",
    description: "Fashion, model, professional portraits & commercial productions.",
    icon: "camera",
  },
  {
    value: "Hair Styling",
    label: "Hair Styling",
    eyebrow: "Hair Atelier",
    description: "Bridal hair, traditional Habesha styles, braids & updos.",
    icon: "sparkles",
  },
  {
    value: "Brow, Lash & Henna",
    label: "Brow, Lash & Henna",
    eyebrow: "Specialized",
    description: "Lash extensions, lifting, brow shaping & bridal henna art.",
    icon: "gem",
  },
] as const;

export type FaqCategory =
  | "Bridal Bookings"
  | "Travel & On-Location"
  | "Habesha Traditional Styling"
  | "Touch-ups & Trials";

export type Faq = {
  category: FaqCategory;
  question: string;
  answer: string;
};

export const faqCategories: FaqCategory[] = [
  "Bridal Bookings",
  "Travel & On-Location",
  "Habesha Traditional Styling",
  "Touch-ups & Trials",
];

export const faqs: Faq[] = [
  {
    category: "Bridal Bookings",
    question: "How do I secure my date?",
    answer:
      "Begin with the inquiry form. If your date is available, we will send a tailored proposal and booking agreement. A 30% non-refundable retainer secures your date on the calendar; the remaining balance is due 14 days before the event.",
  },
  {
    category: "Bridal Bookings",
    question: "How far in advance should I book?",
    answer:
      "We recommend 6 to 12 months for peak wedding weekends and 3 to 4 months for weekday weddings or elopements. Editorial and special occasion bookings can often be accommodated with 2 to 4 weeks' notice.",
  },
  {
    category: "Bridal Bookings",
    question: "Do you offer bridal trials?",
    answer:
      "Yes. A 90-minute trial is the best way to refine your look and plan the morning. We recommend booking it 4 to 8 weeks before the wedding. The trial fee is credited toward your final bridal booking.",
  },
  {
    category: "Travel & On-Location",
    question: "Where are you based and do you travel?",
    answer:
      "Abel Look is based in Calgary, Alberta, Canada, and travels to client destinations across Canada including Banff, Canmore, Lake Louise, Edmonton, and Toronto. Travel beyond Calgary is quoted transparently in your custom proposal.",
  },
  {
    category: "Travel & On-Location",
    question: "Is there a travel fee?",
    answer:
      "Travel within Calgary, Canada is included in bridal packages. For locations across Alberta and throughout Canada, a tailored mileage, flight or accommodation quote is arranged based on call time.",
  },
  {
    category: "Travel & On-Location",
    question: "How early do you arrive on the day?",
    answer:
      "For a bridal booking, we arrive 30 to 45 minutes before the first service to set up and settle in. For larger parties, the timeline is built backwards from your first look or ceremony so everyone is ready with time to breathe.",
  },
  {
    category: "Habesha Traditional Styling",
    question: "What is included in the Habesha package?",
    answer:
      "The Habesha Ceremony Bespoke package includes hair and makeup for both the wedding day and Melse, traditional headwear and jewellery placement, and coordination with your family's schedule. Every detail is planned in advance.",
  },
  {
    category: "Habesha Traditional Styling",
    question: "Can you style the wider family?",
    answer:
      "Absolutely. Additional artists can be arranged so mothers, sisters and the bridal party are ready on time. Group rates are available and the schedule is planned around your ceremony, not the other way around.",
  },
  {
    category: "Habesha Traditional Styling",
    question: "Do you work with cultural headwear and jewellery?",
    answer:
      "Yes, and with great care. We ask you to bring your own pieces or share references in advance. Placement is planned during your trial so nothing is rushed or left to chance on the morning.",
  },
  {
    category: "Touch-ups & Trials",
    question: "What is in the touch-up kit?",
    answer:
      "Your kit includes blotting papers, translucent powder, your lip colour, lash glue, bobby pins, cotton swabs and a mini setting spray — everything you need for photographs, dinner and the last dance.",
  },
  {
    category: "Touch-ups & Trials",
    question: "Will my makeup last through tears and dancing?",
    answer:
      "Yes. Every look begins with skin prep matched to your skin type and finishes with waterproof formulas and multi-layer setting techniques designed for emotion, humidity and long celebrations.",
  },
  {
    category: "Touch-ups & Trials",
    question: "Can we add an on-site touch-up artist?",
    answer:
      "Yes. An on-site touch-up artist can stay through your portraits or reception. This is especially lovely for outdoor ceremonies, larger parties or destination days. It is quoted hourly.",
  },
];

export const searchItems = [
  {
    label: "Bridal glam & hair",
    category: "Package",
    href: "/pricing",
    keywords: "bride wedding bridal makeup hair package signature",
  },
  {
    label: "Habesha ceremony bespoke",
    category: "Package",
    href: "/pricing?service=habesha",
    keywords: "habesha ethiopian eritrean melse ceremony traditional heritage",
  },
  {
    label: "Bridal party editorial",
    category: "Package",
    href: "/pricing?service=bridal-party",
    keywords: "bridesmaids party group hair makeup",
  },
  {
    label: "Trial & consultation",
    category: "Package",
    href: "/pricing?service=trial",
    keywords: "trial preview consultation test",
  },
  {
    label: "Atelier services",
    category: "Services",
    href: "/services",
    keywords: "services hair makeup bridal habesha editorial booking",
  },
  {
    label: "Frequently asked questions",
    category: "FAQ",
    href: "/faq",
    keywords: "faq questions answers travel retainer trials",
  },
  {
    label: "About Abel",
    category: "Studio",
    href: "/#about",
    keywords: "about artist story heritage calgary since 2018",
  },
  {
    label: "This season's edit",
    category: "Lookbook",
    href: "/#bride",
    keywords: "lookbook editorial gallery season portfolio",
  },
];

export const bookingWhatsApp = "https://wa.me/?text=";
