import { Product } from "@/context/CartContext";

export const products: Product[] = [
  {
    id: "luminous-silk-prep-elixir",
    name: "Luminous Silk Prep Elixir",
    tagline: "Hydrating, camera-tested glow foundation primer",
    price: 85,
    category: "Tonics",
    badge: "BEST SELLER",
    image:
      "https://images.openai.com/static-rsc-4/P2pDLdL58EzDcx9oJVZKptYs3qgn7yI5OUWZUTTqDbRG8OlZnFZeh0rpyZlD8TfpppZtyyEYTY8xfjdDg6G_X8CxW4ZneUB3jPoISrxi3MPXSQyV0wkSCod7d5b4yrQGGQRB3sbLWuNidnRRuyB4yNQHkobgAQohX_aUBJ2MPuM?purpose=inline",
    description:
      "Cotton seed oil, a Vitamin E rich oil, aside from its high anti-aging properties, helps block out environmental aggressors and protects the skin. Rosemary water normalizes lipid metabolism in the epidermis. Rose Flower Water stimulates skin-regeneration processes.",
    details: {
      functions:
        "Cotton seed oil, a Vitamin E rich oil, aside from its high anti-aging properties, helps block out environmental aggressors and protects the skin. Rosemary water normalizes lipid metabolism in the epidermis. Rose Flower Water stimulates skin-regeneration processes.",
      dosage: "Dispense 2–3 pumps into damp palms or sterile palette, warming slightly before pressing into the skin.",
      paymentAndDelivery:
        "Complimentary expedited shipping on orders over $100 CAD across Canada. Standard returns accepted within 30 days.",
      howToUse: "Apply to damp skin with sweeping massage movements, lathering gently or smoothing evenly before complexion makeup.",
      activeIngredients: [
        { label: "Purified water", note: "Sterile cellular matrix" },
        { label: "Mild detergent base", note: "Non-stripping botanical lipids" },
        { label: "Emollient component", note: "Cotton seed oil & squalane" },
        { label: "Rosemary water", note: "Purifying cellular antioxidant" },
        { label: "Rose flower water", note: "Natural toning astringent" },
      ],
      texture: "Medium-weight cream serum",
      aroma: "Clove buds, Nutmeg, Wild Honey",
      sizes: ["250 ml", "500 ml"],
    },
  },
  {
    id: "restorative-face-oil",
    name: "Restorative Face Oil",
    tagline: "Lipid repair botanical nectar for camera radiance",
    price: 89,
    category: "Skincare",
    badge: "BEST SELLER",
    image:
      "https://images.openai.com/static-rsc-4/6tgEbnT-A-ADBAUmYqHBPD4OcgAn25uk6YmsXYsRxU23ML_X6gXBlusuBmztnzwz-P2YFsQPhR3jzxBBv6X8A7l3Pz_3_w4zGC5ZjIaz0Ns1Zo1wfgXNVOrZEhWGS2BDUUvyPWAVvqnhjYffA0KA7SSDizbq5ZFVAn5R2aFujTg?purpose=inline",
    description:
      "A golden, nutrient-rich oil composed of cold-pressed marula, jojoba and rosehip botanicals that restores lipid barriers while imparting a natural editorial candlelit sheen.",
    details: {
      functions:
        "Repairs lipid barrier integrity, seals moisture post-cleansing, and cushions high-pigment bridal cosmetics from cracking in mountain air.",
      dosage: "3 to 4 drops gently warmed between fingers.",
      paymentAndDelivery: "Free shipping across Alberta & Canada over $100. Delivered in sustainable insulated glass packaging.",
      howToUse: "Press lightly onto high planes of the face, cheekbones, and collarbones prior to foundation.",
      activeIngredients: [
        { label: "Cold-Pressed Marula Oil", note: "Essential fatty acids" },
        { label: "Rosehip Fruit Extract", note: "Bio-active trans-retinoic acid" },
        { label: "Squalane", note: "Biocompatible hydration" },
      ],
      texture: "Silky dry oil",
      aroma: "Neroli, Cedar, Bergamot rind",
      sizes: ["30 ml", "50 ml"],
    },
  },
  {
    id: "atelier-botanical-hand-wash",
    name: "Atelier Botanical Hand Wash",
    tagline: "Sanitizing and nourishing essential wash",
    price: 69,
    category: "Bath & Body",
    badge: "ABEL'S MOST LOVED",
    image:
      "https://images.openai.com/static-rsc-4/V_vb6gwfpKU0rB_K5QgXiP6vU-nvlAgolEq2jWAQsGoRxul49q-g8AP7K4kf7iOaSNX5H0xECF3ecf0JPbXriHGP9_guUPFHr125tGqdQxnvjk_cNiD4s7xrTHQluEz65CNX-KcO-kMwPC0M4BDGsOFG-Qez5ulo1phF3BV5nyI?purpose=inline",
    description:
      "Formulated for frequent hygiene in professional studios. Infused with cedarwood, crushed thyme, and wild orange to thoroughly purify without drying hands.",
    details: {
      functions:
        "Gentle, sulfate-free lather designed for artists and brides during long morning preparations.",
      dosage: "Single pump onto wet hands.",
      paymentAndDelivery: "Ships within 24 hours from Calgary atelier.",
      howToUse: "Lather vigorously with warm water for 30 seconds before rinsing completely.",
      activeIngredients: [
        { label: "Plant-derived surfactants", note: "Coconut amino acids" },
        { label: "Aloe vera leaf juice", note: "Soothing hydration" },
        { label: "Thyme leaf oil", note: "Natural antimicrobial agent" },
      ],
      texture: "Gel elixir",
      aroma: "Crushed Thyme, Wild Orange, Cedar",
      sizes: ["500 ml"],
    },
  },
  {
    id: "instant-hydration-serum",
    name: "Instant Hydration Serum",
    tagline: "Triple-weight hyaluronic moisture infusion",
    price: 89,
    category: "Skincare",
    badge: "BEST SELLER",
    image:
      "https://images.openai.com/static-rsc-4/gUSyukczFW2WihuOLYO_Npu0zbmZIEVSshfGfJse48jYZD7SG4LyG7ul2O3aqbOK_26QZbo4D9Ft_VdQ64U0i5PRQShhrbV5lifVhyMH-Vy_LfFMUeJDX90z1RvwwFrhGxtek6sx_lzL3r3zdeXQiaUW39EHEI_cSxnrixHm_HE?purpose=inline",
    description:
      "Multi-molecular weight hyaluronic acid combined with marine minerals that quenches deeper layers of the epidermis, plumping fine lines instantly for the camera.",
    details: {
      functions:
        "Dramatically restores epidermal water volume, eliminating flaky texture around the nose and under-eye area.",
      dosage: "1 full dropper applied directly to freshly cleansed skin.",
      paymentAndDelivery: "Expedited shipping available across all Canadian provinces.",
      howToUse: "Smooth over clean face and neck; follow immediately with moisturizer or face oil to lock in hydration.",
      activeIngredients: [
        { label: "Multi-weight Hyaluronic Acid", note: "Superficial and deep hydration" },
        { label: "Niacinamide (Vitamin B3)", note: "Pore refining and tone evening" },
        { label: "Centella Asiatica", note: "Micro-circulation boost" },
      ],
      texture: "Weightless aqueous essence",
      aroma: "Fragrance-free, pristine freshness",
      sizes: ["30 ml", "60 ml"],
    },
  },
  {
    id: "nutrient-capsule",
    name: "Nutrient Capsule Treatment",
    tagline: "Concentrated micro-spheres of marine collagen & peptides",
    price: 69,
    category: "Superblends and Powders",
    image:
      "https://images.openai.com/static-rsc-4/JTyVwvAcoWorcBSnGQR3yrCQbH6Td4P15jQNUyJos8KM-tJ2hDY-1oLzAOVcVhuwh-XvtY2SYR6DKn50KQ1IdJr_MW3HxCIFANzTkH1iYGWbl3CHB6sO282p-4YvlaXafSP5P1ZfC8w5bu8EQKfCeKwcCdTM8QQolEaAXkWfTNk?purpose=inline",
    description:
      "Suspended single-dose pearls delivering potent peptides, bakuchiol, and vitamin C esters directly to the complexion right before high-glamour events.",
    details: {
      functions:
        "Firms, tightens and lifts skin contour while stimulating overnight cellular renewal.",
      dosage: "1 capsule per application evening before the ceremony.",
      paymentAndDelivery: "Packaged in UV-protected apothecary glass jar.",
      howToUse: "Twist tab gently to release the concentrated nectar. Pat into face, jawline and décolletage.",
      activeIngredients: [
        { label: "Marine Peptides", note: "Collagen synthesis support" },
        { label: "Lipophilic Vitamin C", note: "Luminous clarity" },
      ],
      texture: "Velvet gel-balm",
      aroma: "Subtle Damask Rose",
      sizes: ["60 capsules"],
    },
  },
  {
    id: "the-atelier-body-oil",
    name: "The Atelier Body Oil",
    tagline: "Silken body glow treatment for bridal portraits",
    price: 69,
    category: "Bath & Body",
    image:
      "https://images.openai.com/static-rsc-4/nDCNl1NsemZphKgqeSj0A4hOZbhvt4viccb9fQw_aN7Ka8fhkOyDFBFsly7AFEz_b-LujnEW17pBBmwBU-2LNWl2ZOa1EttlfZRUapKwH17ymNfduEwQruK8aaSKR5T_EQ-K2j9XXP456Kzc7PwDU8UvB2uFgrLEpvYSnj1-hmE?purpose=inline",
    description:
      "A fast-absorbing, non-sticky body oil designed specifically for open-back wedding gowns and studio flash photography, leaving limbs velvety soft.",
    details: {
      functions:
        "Leaves arms, shoulders and collarbones catch-light radiant without transferring onto wedding silks or fabrics.",
      dosage: "Generous pumps massaged onto clean shoulders, arms and décolleté.",
      paymentAndDelivery: "Safely sealed for domestic and international travel.",
      howToUse: "Massage into shoulders, arms and collarbones 15 minutes before stepping into your dress.",
      activeIngredients: [
        { label: "Sweet Almond Oil", note: "Suppleness & barrier support" },
        { label: "Camellia Seed Oil", note: "Fast penetration" },
      ],
      texture: "Lightweight satin oil",
      aroma: "White Jasmine, Sandalwood",
      sizes: ["100 ml", "200 ml"],
    },
  },
  {
    id: "restorative-hand-sanitiser",
    name: "Restorative Hand Sanitiser",
    tagline: "70% bio-cane alcohol with aloe & frankincense",
    price: 69,
    category: "Bath & Body",
    image:
      "https://images.openai.com/static-rsc-4/sGd7G6FhEk4CRulX9BQsm_ENKHqQs-OtD8wx6oiRx_ZCXi_H149pEIeqou_VeO3M04dwxdWmrKyNfM3DRWipoy63DCEbaRLa50OiOSa5lqwNiV4k76MLHv8VExZkzx3z34lG4Hoi8kXo9RS-QpZQLdX7IY94f6Re7aGkRF-Y7TU?purpose=inline",
    description:
      "An elevated rinse-free hand cleanser that purifies with 70% bio-ethanol while conditioning delicate hands with botanical squalane and frankincense.",
    details: {
      functions:
        "Hospital-grade sanitization that maintains delicate skin barriers during back-to-back wedding transformations.",
      dosage: "1 pump rubbed thoroughly across palms, fingers, and wrists until dry.",
      paymentAndDelivery: "Shipped in frosted glass bottle with precision lock pump.",
      howToUse: "Rub hands together thoroughly until fully evaporated.",
      activeIngredients: [
        { label: "Bio-Ethanol (70%)", note: "Antiseptic purification" },
        { label: "Glycerin & Squalane", note: "Prevents dehydration" },
      ],
      texture: "Evaporative fluid",
      aroma: "Frankincense, Bergamot, Cardamom",
      sizes: ["300 ml"],
    },
  },
  {
    id: "refill-deep-sleep-tonic",
    name: "Refill Deep Sleep Tonic",
    tagline: "Sustainable pouch refill for prep tonic bottles",
    price: 75,
    category: "Refills",
    badge: "BEST SELLER",
    image:
      "https://images.openai.com/static-rsc-4/LzuHPgIgla0BB1GyUO6j1e6NRj-YLgMFVmcb2PuhmOA-zxfD5C5LMnfPVo37PQBX98y49pQud8HnLV10cmfqUgUOiGtoaZMuaGJ5nvYQD5oZ_RZM6qIppKDLJY0xM2pmuNsEbThoXPDxnI1hLvHkKIMr6iUwIWlhOR_ZoJ3Lm1Q?purpose=inline",
    description:
      "Eco-conscious flexible pouch holding 500ml of our coveted nighttime cellular sleep tonic. Uses 80% less plastic than conventional bottles.",
    details: {
      functions:
        "Convenient spout designed for clean, spill-free refilling of your permanent studio bottles.",
      dosage: "Refill as needed.",
      paymentAndDelivery: "Recyclable postal envelopes with zero plastic padding.",
      howToUse: "Unscrew nozzle, pour directly into original glass bottle, re-cap tightly and store in cool area.",
      activeIngredients: [
        { label: "Chamomile & Lavender Hydrosol", note: "Cellular calm" },
        { label: "Magnesium PCA", note: "Overnight tissue recovery" },
      ],
      texture: "Liquid tonic",
      aroma: "English Lavender, Chamomile, Vetiver",
      sizes: ["500 ml refill"],
    },
  },
  {
    id: "overnight-renewal-cream",
    name: "Overnight Renewal Cream",
    tagline: "Rich restorative ceramide barrier mask",
    price: 79,
    category: "Skincare",
    image:
      "https://images.openai.com/static-rsc-4/_7Mv14JkW3zwZzpE7HPxKvRhg0eE6aIfQxL0z764e0S7CrzQBTfS-95QF-XqtqJYRxHIkfg69Qb10XMdIwmYwPE1QFdYGSw96cSGJzXLk8TSkM4X0xRNNbn87jReByShbQvINuvZcw1-bq_3vKfsiVMb2NhTiKStX2cOXLxVxu-dq4kW2PVwwbB-L0_RHfyF?purpose=inline",
    description:
      "A deeply replenishing velvet moisture cream packed with bio-identical ceramides, shea butter, and oat beta-glucan to soothe stressed skin overnight.",
    details: {
      functions:
        "Calms inflammation, reduces redness from bridal party stressors, and seals active serums overnight.",
      dosage: "Generous pea-sized portion warmed between fingertips.",
      paymentAndDelivery: "Double-walled amber glass jar ensuring antioxidant stability.",
      howToUse: "Gently press into face and neck before sleep as the final step of nighttime care.",
      activeIngredients: [
        { label: "Ceramide Complex (1, 3, 6-II)", note: "Skin barrier repair" },
        { label: "Oat Beta-Glucan", note: "Anti-redness & soothing" },
      ],
      texture: "Rich whipped butter cream",
      aroma: "Warm Vanilla, Sandalwood, Bitter Orange",
      sizes: ["50 ml", "100 ml"],
    },
  },
];
