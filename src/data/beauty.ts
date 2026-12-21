import type { BeautyGuide } from "../lib/types";

// K-beauty shopping guides — current (2025–2026) bestsellers foreigners
// actually buy at Olive Young. Prices are street-price hints, not quotes.
export const beautyGuides: BeautyGuide[] = [
  {
    slug: "starter-skincare-routine",
    title: "The 5-step starter routine",
    category: "skincare",
    description:
      "If Olive Young overwhelms you, start with five things: a gentle cleanser, a hydrating toner, one essence, one serum for your main concern, and a moisturizer. Five products, one basket.",
    picks: [
      {
        name: "Pure Cleansing Oil",
        brand: "Ma:nyo",
        why: "An oil cleanser for the first step: it takes off sunscreen and makeup.",
        priceHintUSD: "$18",
      },
      {
        name: "Heartleaf 77% Soothing Toner",
        brand: "Anua",
        why: "A heartleaf toner, marketed as soothing.",
        priceHintUSD: "$16",
      },
      {
        name: "Advanced Snail 96 Mucin Power Essence",
        brand: "COSRX",
        why: "A snail-mucin essence, marketed for hydration.",
        priceHintUSD: "$17",
      },
      {
        name: "DIVE-IN Low Molecular Hyaluronic Acid Serum",
        brand: "Torriden",
        why: "A light hyaluronic-acid serum.",
        priceHintUSD: "$15",
      },
      {
        name: "Bean Essence",
        brand: "mixsoon",
        why: "A fermented bean essence for the essence step.",
        priceHintUSD: "$20",
      },
    ],
    whereToBuy:
      "Any large Olive Young, such as the Myeongdong Town flagship. Order on Olive Young Global if you would rather have it delivered at home.",
    oliveYoungTip:
      "Spend at least ₩15,000 in one payment and show your passport at checkout. Participating stores take the tax off at the register.",
    tips: [
      "Patch-test new actives in the evening, not the morning you climb Namsan.",
      "Travel sizes near the registers let you try a product before buying the full size.",
    ],
    themeColor: "mint",
  },
  {
    slug: "korean-sunscreens",
    title: "Sunscreens",
    category: "suncare",
    description:
      "Korean sunscreens are known for light textures and little white cast. Check the SPF and PA rating on the box before you choose.",
    picks: [
      {
        name: "Relief Sun: Rice + Probiotics SPF50+",
        brand: "Beauty of Joseon",
        why: "A serum-like sunscreen that is easy to reapply.",
        priceHintUSD: "$12",
      },
      {
        name: "Birch Juice Moisturizing Sun Cream SPF50+",
        brand: "Round Lab",
        why: "A dewy finish, marketed for sensitive skin.",
        priceHintUSD: "$14",
      },
      {
        name: "Hyalu-Cica Water-Fit Sun Serum SPF50+",
        brand: "SKIN1004",
        why: "A light 'sun serum' texture, marketed as leaving no white cast.",
        priceHintUSD: "$13",
      },
      {
        name: "Airyfit / Daily Sun stick options",
        brand: "AHC & others",
        why: "A stick format: easy to reapply over makeup with one hand.",
        priceHintUSD: "$10–15",
      },
    ],
    whereToBuy:
      "Olive Young suncare aisle. Multipacks and 2+1 bundles are common; check the shelf tags.",
    oliveYoungTip:
      "2+1 (buy two, get one) tags change often, so compare brands before taking the first one.",
    tips: [
      "Consider two: one for the trip and one for home.",
      "Sticks pass airport security in hand luggage; tubes over 100ml don't.",
    ],
    themeColor: "sunset",
  },
  {
    slug: "cushion-and-lip",
    title: "Cushions & lip tints — the K-drama face",
    category: "makeup",
    description:
      "The glow seen in K-dramas mostly comes down to two products: a cushion foundation and a blurring lip tint. The cushion compact is a Korean invention.",
    picks: [
      {
        name: "Mask Fit Red Cushion",
        brand: "TIRTIR",
        why: "A cushion foundation with a wide shade range.",
        priceHintUSD: "$25",
      },
      {
        name: "Kill Cover The New Founwear Cushion",
        brand: "CLIO",
        why: "A long-wear cushion.",
        priceHintUSD: "$28",
      },
      {
        name: "Juicy Lasting Tint",
        brand: "rom&nd",
        why: "A glossy lip tint.",
        priceHintUSD: "$9",
      },
      {
        name: "Ink Velvet",
        brand: "Peripera",
        why: "The matte counterpart, with muted 'MLBB' shades.",
        priceHintUSD: "$8",
      },
      {
        name: "Blending Eye Palette",
        brand: "dasique",
        why: "A small palette for soft gradient eye looks.",
        priceHintUSD: "$24",
      },
    ],
    whereToBuy:
      "Olive Young makeup section. Some brands also run their own stores in Myeongdong and Hongdae.",
    oliveYoungTip:
      "Testers are common in the makeup section. Swatch each shade before buying.",
    tips: [
      "Many cushion bundles include a refill; check the box before paying.",
      "Tint shades look different in Seoul's warm store lighting; swatch on your hand and check by the door in daylight.",
    ],
    themeColor: "coral",
  },
  {
    slug: "hair-and-body",
    title: "Hair & body",
    category: "hair-body",
    description:
      "Skincare gets the attention, but the hair and body aisle is worth a look for scalp care and scented body lines.",
    picks: [
      {
        name: "Honey & Macadamia Protein Hair Treatment",
        brand: "Kundal",
        why: "A low-priced hair treatment in a pump bottle.",
        priceHintUSD: "$10",
      },
      {
        name: "Scalp care line (Jayosaeng/자양윤모)",
        brand: "Ryo",
        why: "A herbal scalp shampoo, marketed for scalp care.",
        priceHintUSD: "$13",
      },
      {
        name: "Perfumed body wash & lotion",
        brand: "ILLIYOON / Derma:B",
        why: "Ceramide body care for dry winter skin.",
        priceHintUSD: "$8–12",
      },
      {
        name: "Perfume hand cream sets",
        brand: "Various (Kundal, TONYMOLY)",
        why: "A light, inexpensive item that works as a small gift.",
        priceHintUSD: "$5–8",
      },
    ],
    whereToBuy:
      "Hair and body is usually behind skincare at Olive Young. Large marts such as Lotte Mart and emart sell family sizes.",
    oliveYoungTip:
      "Hair and body products are heavy. Buy them on your last shopping run.",
    tips: [
      "Check ml sizes against your airline liquid rules if you fly carry-on only.",
    ],
    themeColor: "forest",
  },
  {
    slug: "k-beauty-for-men",
    title: "K-beauty for men",
    category: "men",
    description:
      "Men's lines sit in the same aisles as everything else at Olive Young. These are simple starting points.",
    picks: [
      {
        name: "Red Blemish Clear Soothing Cream",
        brand: "Dr.G",
        why: "A soothing pick for skin irritated by shaving.",
        priceHintUSD: "$22",
      },
      {
        name: "All-in-one lotions",
        brand: "BRO&TIPS / IOPE MEN",
        why: "All-in-one bottles for a one-step routine.",
        priceHintUSD: "$15–20",
      },
      {
        name: "Bee Venom / AC Collection cleansers",
        brand: "SOME BY MI / COSRX",
        why: "Low-fuss foaming cleansers for oily and combination skin.",
        priceHintUSD: "$10",
      },
      {
        name: "Sun stick (any from our suncare guide)",
        brand: "—",
        why: "A stick sunscreen: quick to apply, nothing on your hands.",
        priceHintUSD: "$12",
      },
    ],
    whereToBuy:
      "Olive Young mixes men's lines into the main aisles; the 'MEN' shelf near dental/grooming has the all-in-ones.",
    oliveYoungTip:
      "Products in the other sections are not gender-specific either.",
    tips: [
      "Start with sunscreen and moisturizer.",
    ],
    themeColor: "night",
  },
  {
    slug: "gifts-under-20",
    title: "Souvenir sets under $20",
    category: "gifts",
    description:
      "Small, flat or boxed items that travel well in cabin luggage and cost under about $20.",
    picks: [
      {
        name: "Bio Collagen Real Deep Mask (4-pack)",
        brand: "Biodance",
        why: "An overnight mask; an easy item to give.",
        priceHintUSD: "$19",
      },
      {
        name: "Sheet mask bundles (10-pack)",
        brand: "Mediheal / Abib",
        why: "Sheet masks sold singly, so you can build a mixed box.",
        priceHintUSD: "$10–15",
      },
      {
        name: "Lip Sleeping Mask (mini)",
        brand: "LANEIGE",
        why: "Well known abroad; compare the Korean price with what you pay at home.",
        priceHintUSD: "$16",
      },
      {
        name: "Hand cream + tint mini sets",
        brand: "rom&nd / TONYMOLY",
        why: "Pre-boxed gift sets that need no wrapping.",
        priceHintUSD: "$8–14",
      },
      {
        name: "Yuja / rice toner minis",
        brand: "Beauty of Joseon / I'm from",
        why: "Sets built around a Korean ingredient.",
        priceHintUSD: "$10",
      },
    ],
    whereToBuy:
      "Olive Young checkout areas and the Myeongdong flagship; Daiso (items priced ₩1,000–5,000) for budget masks.",
    oliveYoungTip:
      "Gift sets are most plentiful in December and during Olive Young's seasonal sales.",
    tips: [
      "Sheet masks are flat — line your suitcase bottom with them.",
      "Keep receipts. The instant tax refund applies when one payment is ₩15,000 or more.",
    ],
    themeColor: "plum",
  },
];
