/**
 * THE CATALOGUE - GENERATED FILE, DO NOT EDIT BY HAND.
 *
 * Regenerate with:  node scripts/fetch-catlog.mjs
 *
 * Source of truth is the Catlog storefront (nailed-by-b.catlog.shop): products,
 * prices, categories, descriptions and photos all come from there, so add or
 * change stock in Catlog and re-run the script.
 *
 * Everything here is READY-MADE - real stock that ships right away. The custom
 * sets shown under "Need inspiration?" are hand-curated separately in
 * src/data/inspiration.ts, because they are not purchasable stock.
 *
 * Last generated from 56 live products.
 */

export const CATEGORIES = [
  {
    "key": "ready-made-pressons",
    "label": "Ready-made Press-ons",
    "emoji": "💅"
  },
  {
    "key": "nail-care",
    "label": "Nail Care",
    "emoji": "🧴"
  },
  {
    "key": "application-kit",
    "label": "Application Kit",
    "emoji": "🧰"
  },
  {
    "key": "jewellery",
    "label": "Jewellery",
    "emoji": "✨"
  },
  {
    "key": "gift-vouchers",
    "label": "Gift Vouchers",
    "emoji": "🎁"
  }
] as const

export type CategoryKey = (typeof CATEGORIES)[number]['key']

export type ProductSpecs = {
  size?: string
  length?: string
  shape?: string
}

export type Product = {
  slug: string
  name: string
  priceGhs: number
  category: CategoryKey
  /** Local paths under public/. First image is the primary. */
  images: readonly string[]
  blurb: string
  description: string
  /**
   * Fixed attributes of this physical set, lifted from the Catlog description.
   * Ready-made sets are already made, so these describe it rather than offering
   * a choice - any design can be remade in another shape as a custom order.
   */
  specs: ProductSpecs
  available: boolean
  featured: boolean
}

export const PRODUCTS: readonly Product[] = [
  {
    "slug": "champagne-dreams",
    "name": "Champagne Dreams",
    "priceGhs": 155,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/champagne-dreams.jpg"
    ],
    "description": "Magnetic Champagne and gold 3d press on nails",
    "blurb": "Magnetic Champagne and gold 3d press on nails",
    "specs": {
      "size": "Medium",
      "length": "Medium",
      "shape": "Almondetto"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "cougar",
    "name": "Cougar",
    "priceGhs": 110,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/cougar.jpg"
    ],
    "description": "Brown cheetah print press on nails",
    "blurb": "Brown cheetah print press on nails",
    "specs": {
      "size": "Small",
      "length": "Medium",
      "shape": "Stiletto"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "pink-lemonade",
    "name": "Pink Lemonade",
    "priceGhs": 150,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/pink-lemonade.jpg"
    ],
    "description": "Pastel yellow and bright warm pink press on nails",
    "blurb": "Pastel yellow and bright warm pink press on nails",
    "specs": {
      "size": "Small",
      "length": "Medium",
      "shape": "Almond"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "summa",
    "name": "Summa'",
    "priceGhs": 140,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/summa.jpg"
    ],
    "description": "Mixed designed frenchtip press on nails",
    "blurb": "Mixed designed frenchtip press on nails",
    "specs": {
      "size": "Large",
      "length": "Short",
      "shape": "Square"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "classic-french-tip-duo-fingers-and-toes",
    "name": "Classic French tip Duo (fingers and toes)",
    "priceGhs": 180,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/classic-french-tip-duo-fingers-and-toes.jpg"
    ],
    "description": "Matching frenchtip press on nails",
    "blurb": "Matching frenchtip press on nails",
    "specs": {
      "size": "Medium"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "burgundy-magnetic-cateye",
    "name": "Burgundy Magnetic Cateye",
    "priceGhs": 100,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/burgundy-magnetic-cateye.jpg"
    ],
    "description": "Burgundy - red magnetic frenchtip press on nails",
    "blurb": "Burgundy - red magnetic frenchtip press on nails",
    "specs": {
      "size": "Small",
      "length": "Short",
      "shape": "Square"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "jadeite",
    "name": "Jadeite",
    "priceGhs": 130,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/jadeite.jpg"
    ],
    "description": "Jade green marble with gold press on nails",
    "blurb": "Jade green marble with gold press on nails",
    "specs": {
      "size": "Large",
      "length": "Short",
      "shape": "Almond"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "french-tip-toes",
    "name": "French tip Toes",
    "priceGhs": 90,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/french-tip-toes.jpg"
    ],
    "description": "French tip press on nails",
    "blurb": "French tip press on nails",
    "specs": {
      "size": "Medium",
      "length": "Extra Short",
      "shape": "Square"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "nude-pink",
    "name": "Nude-Pink",
    "priceGhs": 65,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/nude-pink.jpg"
    ],
    "description": "Nude press on nails",
    "blurb": "Nude press on nails",
    "specs": {
      "size": "Large",
      "length": "Medium",
      "shape": "Almond"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "classic-french-tips",
    "name": "Classic French tips",
    "priceGhs": 100,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/classic-french-tips.jpg"
    ],
    "description": "White French tip press on nails",
    "blurb": "White French tip press on nails",
    "specs": {
      "size": "Medium",
      "length": "Medium",
      "shape": "Almond"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "classic-french-tips-2",
    "name": "Classic French tips",
    "priceGhs": 100,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/classic-french-tips-2.jpg"
    ],
    "description": "White French tip press on nails",
    "blurb": "White French tip press on nails",
    "specs": {
      "size": "Medium",
      "length": "Medium",
      "shape": "Square"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "vine",
    "name": "Vine",
    "priceGhs": 125,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/vine.jpg"
    ],
    "description": "",
    "blurb": "Almond, short length press-ons.",
    "specs": {
      "size": "Small",
      "length": "Short",
      "shape": "Almond"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "glitter-red",
    "name": "Glitter Red",
    "priceGhs": 75,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/glitter-red.jpg"
    ],
    "description": "Press on nails",
    "blurb": "Press on nails",
    "specs": {
      "size": "Medium",
      "length": "Medium",
      "shape": "Almond"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "midnight-ombr",
    "name": "Midnight Ombré",
    "priceGhs": 100,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/midnight-ombr.jpg"
    ],
    "description": "Black ombré cateye press on nails",
    "blurb": "Black ombré cateye press on nails",
    "specs": {
      "size": "Medium",
      "length": "Short",
      "shape": "Coffin"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "hera",
    "name": "Hera",
    "priceGhs": 165,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/hera.jpg"
    ],
    "description": "Abstract Gold lines, 3d flowers and rhinestones on a warm pink base",
    "blurb": "Abstract Gold lines, 3d flowers and rhinestones on a warm pink base",
    "specs": {
      "size": "Large",
      "length": "Medium",
      "shape": "Almond"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "chic-french",
    "name": "Chic French",
    "priceGhs": 120,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/chic-french.jpg"
    ],
    "description": "Double Negative Frenchtip design with minimal rhinestones",
    "blurb": "Double Negative Frenchtip design with minimal rhinestones",
    "specs": {
      "size": "Large",
      "length": "Short",
      "shape": "Almond"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "under-the-mistletoe",
    "name": "Under the Mistletoe",
    "priceGhs": 135,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/under-the-mistletoe.jpg"
    ],
    "description": "Christmas inspired Jewelled mistletoe and Magnetic frenchtip press on nails",
    "blurb": "Christmas inspired Jewelled mistletoe and Magnetic frenchtip press on nails",
    "specs": {
      "size": "Medium",
      "length": "Medium",
      "shape": "Almond"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "cleo",
    "name": "Cleo",
    "priceGhs": 160,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/cleo.jpg"
    ],
    "description": "Tortoise Shell press on nails design paired with mixed Frenchtips and Gold detailing",
    "blurb": "Tortoise Shell press on nails design paired with mixed Frenchtips and Gold detailing",
    "specs": {
      "size": "Medium",
      "length": "Medium",
      "shape": "Square"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "boujj",
    "name": "Boujj",
    "priceGhs": 150,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/boujj.jpg"
    ],
    "description": "A mix of Zebra print, Florals, 3d and Gold details",
    "blurb": "A mix of Zebra print, Florals, 3d and Gold details",
    "specs": {
      "size": "Medium",
      "length": "Medium",
      "shape": "Stiletto"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "spring-fling",
    "name": "Spring Fling",
    "priceGhs": 185,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/spring-fling.jpg"
    ],
    "description": "Pastel Florals scattered along gold and green vines. Press on nails",
    "blurb": "Pastel Florals scattered along gold and green vines.",
    "specs": {
      "size": "Large",
      "length": "Medium",
      "shape": "Almond"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "vampy",
    "name": "Vampy",
    "priceGhs": 100,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/vampy.jpg"
    ],
    "description": "Black - Red cateye press on nails",
    "blurb": "Black - Red cateye press on nails",
    "specs": {
      "size": "Large",
      "length": "Medium",
      "shape": "Almondetto"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "unicorn-chrome",
    "name": "Unicorn Chrome",
    "priceGhs": 100,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/unicorn-chrome.jpg"
    ],
    "description": "Short Square Shape Unicorn Chrome, shifts mainly between pink and green Press on nails",
    "blurb": "Short Square Shape Unicorn Chrome, shifts mainly between pink and green Press on nails",
    "specs": {
      "size": "Medium"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "3d-pink-cateye",
    "name": "3d Pink Cateye",
    "priceGhs": 115,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/3d-pink-cateye.jpg"
    ],
    "description": "Short Coffin Shape Nude Pink cateye nails with 3d swirls",
    "blurb": "Short Coffin Shape Nude Pink cateye nails with 3d swirls",
    "specs": {
      "size": "Medium"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "belle",
    "name": "Belle",
    "priceGhs": 90,
    "category": "ready-made-pressons",
    "images": [
      "/images/catalog/belle.jpg"
    ],
    "description": "Long Stiletto Shape Glitter Nude press on nails with a Gold Rose Charm",
    "blurb": "Long Stiletto Shape Glitter Nude press on nails with a Gold Rose Charm",
    "specs": {
      "size": "Medium"
    },
    "available": true,
    "featured": false
  },
  {
    "slug": "the-nail-care-bundle",
    "name": "The Nail Care Bundle",
    "priceGhs": 175,
    "category": "nail-care",
    "images": [
      "/images/catalog/the-nail-care-bundle.jpg",
      "/images/catalog/the-nail-care-bundle-2.jpg"
    ],
    "description": "Keep your nails and hands looking healthy and moisturised with The Nail Care Bundle 𝙉𝙤𝙪𝙧𝙞𝙨𝙝𝙞𝙣𝙜 𝘾𝙪𝙩𝙞𝙘𝙡𝙚 𝙊𝙞𝙡: Moisturizes, strengthens protects and repairs nails and skin. 30ml and 10ml mini 🩵𝙇𝙪𝙨𝙘𝙞𝙤𝙪𝙨 𝙃𝙖𝙣𝙙 𝙎𝙘𝙧𝙪𝙗: Exfoliates, cleanses and smoothens your skin, soothes your senses as a bonus😉 💙𝘿𝙞𝙨𝙨𝙤𝙡𝙫𝙚𝙧: Quickly and easily dissolves glue. Also helps break down gel and acrylic, and remove nail polish 🩵𝙎𝙤𝙖𝙠-𝙤𝙛𝙛 𝙏𝙪𝙗: Use to remove your press-on nails, as well as to soak-off acrylics and gels 💙𝙍𝙚𝙢𝙤𝙫𝙖𝙡 𝙆𝙞𝙩: Comes with a file, buffer, cuticle sticks, and cotton pads to remove your pressons and maintain your natural nails",
    "blurb": "Keep your nails and hands looking healthy and moisturised with The Nail Care Bundle 𝙉𝙤𝙪𝙧𝙞𝙨𝙝𝙞𝙣𝙜 𝘾𝙪𝙩𝙞𝙘𝙡…",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "nourishing-cuticle-oil-10ml",
    "name": "Nourishing Cuticle Oil 10ml",
    "priceGhs": 25,
    "category": "nail-care",
    "images": [
      "/images/catalog/nourishing-cuticle-oil-10ml.jpg"
    ],
    "description": "Moisturizes, strengthens protects and repairs nails and skin",
    "blurb": "Moisturizes, strengthens protects and repairs nails and skin",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "nourishing-cuticle-oil-30ml",
    "name": "Nourishing Cuticle Oil 30ml",
    "priceGhs": 45,
    "category": "nail-care",
    "images": [
      "/images/catalog/nourishing-cuticle-oil-30ml.jpg",
      "/images/catalog/nourishing-cuticle-oil-30ml-2.jpg"
    ],
    "description": "Moisturizes, strengthens protects and repairs nails and skin",
    "blurb": "Moisturizes, strengthens protects and repairs nails and skin",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "nail-glue",
    "name": "Nail Glue",
    "priceGhs": 6,
    "category": "application-kit",
    "images": [
      "/images/catalog/nail-glue.jpg"
    ],
    "description": "Nail Glue. Up to 2 weeks of wear",
    "blurb": "Nail Glue.",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "sticky-nail-tabs",
    "name": "Sticky Nail Tabs",
    "priceGhs": 5,
    "category": "application-kit",
    "images": [
      "/images/catalog/sticky-nail-tabs.jpg"
    ],
    "description": "Temporary stickers not easy nail application and removal. 1 to 2 days of wear",
    "blurb": "Temporary stickers not easy nail application and removal.",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "mini-nail-file",
    "name": "Mini Nail File",
    "priceGhs": 2,
    "category": "application-kit",
    "images": [
      "/images/catalog/mini-nail-file.jpg"
    ],
    "description": "Nail prep for application",
    "blurb": "Nail prep for application",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "cuticle-stick",
    "name": "Cuticle Stick",
    "priceGhs": 2,
    "category": "application-kit",
    "images": [
      "/images/catalog/cuticle-stick.jpg"
    ],
    "description": "To push back and remove dry cuticles",
    "blurb": "To push back and remove dry cuticles",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "alcohol-wipe",
    "name": "Alcohol Wipe",
    "priceGhs": 2,
    "category": "application-kit",
    "images": [
      "/images/catalog/alcohol-wipe.jpg"
    ],
    "description": "To dehydrate and prep your nail beds for application",
    "blurb": "To dehydrate and prep your nail beds for application",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "pinkees-red-glue",
    "name": "Pinkees Red Glue",
    "priceGhs": 12,
    "category": "application-kit",
    "images": [
      "/images/catalog/pinkees-red-glue.jpg"
    ],
    "description": "Professional Nail Glue. Up to 3 weeks of wear",
    "blurb": "Professional Nail Glue.",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "makartt-nail-glue",
    "name": "Makartt Nail Glue",
    "priceGhs": 14,
    "category": "application-kit",
    "images": [
      "/images/catalog/makartt-nail-glue.jpg"
    ],
    "description": "Makartt Professional Nail Glue. Medium Viscosity. Lasts 2-3 weeks",
    "blurb": "Makartt Professional Nail Glue.",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "moon-sun-ring",
    "name": "Moon Sun Ring",
    "priceGhs": 30,
    "category": "jewellery",
    "images": [
      "/images/catalog/moon-sun-ring.jpg"
    ],
    "description": "Stainless steel, Gold Plated",
    "blurb": "Stainless steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "star-chain-ring",
    "name": "Star Chain Ring",
    "priceGhs": 35,
    "category": "jewellery",
    "images": [
      "/images/catalog/star-chain-ring.jpg"
    ],
    "description": "Stainless steel, Gold Plated",
    "blurb": "Stainless steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "turquoise-mood-ring",
    "name": "Turquoise Mood Ring",
    "priceGhs": 35,
    "category": "jewellery",
    "images": [
      "/images/catalog/turquoise-mood-ring.jpg"
    ],
    "description": "Stainless steel, Gold Plated",
    "blurb": "Stainless steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "moon-fridget-ring",
    "name": "Moon Fridget Ring",
    "priceGhs": 40,
    "category": "jewellery",
    "images": [
      "/images/catalog/moon-fridget-ring.jpg"
    ],
    "description": "Stainless steel, Gold Plated",
    "blurb": "Stainless steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "star-dip-ring",
    "name": "Star Dip Ring",
    "priceGhs": 25,
    "category": "jewellery",
    "images": [
      "/images/catalog/star-dip-ring.jpg"
    ],
    "description": "Stainless steel, Gold Plated",
    "blurb": "Stainless steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "afro-ring",
    "name": "Afro Ring",
    "priceGhs": 25,
    "category": "jewellery",
    "images": [
      "/images/catalog/afro-ring.jpg"
    ],
    "description": "Stainless Steel, Gold Plated",
    "blurb": "Stainless Steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "gye-nyame-ring",
    "name": "Gye Nyame Ring",
    "priceGhs": 30,
    "category": "jewellery",
    "images": [
      "/images/catalog/gye-nyame-ring.jpg"
    ],
    "description": "Stainless Steel, Gold Plated",
    "blurb": "Stainless Steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "africa-ring",
    "name": "Africa Ring",
    "priceGhs": 30,
    "category": "jewellery",
    "images": [
      "/images/catalog/africa-ring.jpg"
    ],
    "description": "Stainless Steel, Gold Plated",
    "blurb": "Stainless Steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "studded-faceted-band",
    "name": "Studded Faceted Band",
    "priceGhs": 40,
    "category": "jewellery",
    "images": [
      "/images/catalog/studded-faceted-band.jpg"
    ],
    "description": "Stainless Steel, Gold Plated",
    "blurb": "Stainless Steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "tiara-ring",
    "name": "Tiara Ring",
    "priceGhs": 30,
    "category": "jewellery",
    "images": [
      "/images/catalog/tiara-ring.jpg"
    ],
    "description": "Stainless Steel, Gold Plated",
    "blurb": "Stainless Steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "studded-link-ring",
    "name": "Studded Link Ring",
    "priceGhs": 30,
    "category": "jewellery",
    "images": [
      "/images/catalog/studded-link-ring.jpg"
    ],
    "description": "Stainless Steel, Gold Plated",
    "blurb": "Stainless Steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "round-face-ring",
    "name": "Round Face Ring",
    "priceGhs": 35,
    "category": "jewellery",
    "images": [
      "/images/catalog/round-face-ring.jpg"
    ],
    "description": "Stainless Steel, Gold Plated",
    "blurb": "Stainless Steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "cross-ring",
    "name": "Cross Ring",
    "priceGhs": 25,
    "category": "jewellery",
    "images": [
      "/images/catalog/cross-ring.jpg"
    ],
    "description": "Stainless Steel, Gold Plated",
    "blurb": "Stainless Steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "block-face-ring",
    "name": "Block Face Ring",
    "priceGhs": 40,
    "category": "jewellery",
    "images": [
      "/images/catalog/block-face-ring.jpg"
    ],
    "description": "Stainless Steel, Gold Plated",
    "blurb": "Stainless Steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "impression-ring",
    "name": "Impression Ring",
    "priceGhs": 35,
    "category": "jewellery",
    "images": [
      "/images/catalog/impression-ring.jpg"
    ],
    "description": "Stainless Steel, Gold Plated",
    "blurb": "Stainless Steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "heart-chain-ring",
    "name": "Heart Chain Ring",
    "priceGhs": 30,
    "category": "jewellery",
    "images": [
      "/images/catalog/heart-chain-ring.jpg"
    ],
    "description": "Stainless Steel, Gold Plated",
    "blurb": "Stainless Steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "single-heart-ring",
    "name": "Single Heart Ring",
    "priceGhs": 30,
    "category": "jewellery",
    "images": [
      "/images/catalog/single-heart-ring.jpg"
    ],
    "description": "Stainless Steel, Gold Plated",
    "blurb": "Stainless Steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "x-ring",
    "name": "\"X\" Ring",
    "priceGhs": 30,
    "category": "jewellery",
    "images": [
      "/images/catalog/x-ring.jpg"
    ],
    "description": "Stainless Steel, Gold Plated",
    "blurb": "Stainless Steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "double-band-ring",
    "name": "Double Band Ring",
    "priceGhs": 30,
    "category": "jewellery",
    "images": [
      "/images/catalog/double-band-ring.jpg"
    ],
    "description": "Stainless Steel, Gold Plated",
    "blurb": "Stainless Steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "twisted-band",
    "name": "Twisted Band",
    "priceGhs": 35,
    "category": "jewellery",
    "images": [
      "/images/catalog/twisted-band.jpg"
    ],
    "description": "Stainless Steel, Gold Plated",
    "blurb": "Stainless Steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "single-wave-ring",
    "name": "Single Wave Ring",
    "priceGhs": 30,
    "category": "jewellery",
    "images": [
      "/images/catalog/single-wave-ring.jpg"
    ],
    "description": "Stainless Steel, Gold Plated",
    "blurb": "Stainless Steel, Gold Plated",
    "specs": {},
    "available": true,
    "featured": false
  },
  {
    "slug": "festive-gift-voucher",
    "name": "Festive Gift Voucher",
    "priceGhs": 150,
    "category": "gift-vouchers",
    "images": [
      "/images/catalog/festive-gift-voucher.jpg",
      "/images/catalog/festive-gift-voucher-2.jpg",
      "/images/catalog/festive-gift-voucher-3.jpg"
    ],
    "description": "Sleigh the holidays, one set at a time! ✨. Give the gift of a perfect manicure without the salon wait! Our festive gift vouchers are perfect for anyone who loves to stay polished💅🏽 ** These are currently available as Virtual Gift Vouchers",
    "blurb": "Sleigh the holidays, one set at a time!",
    "specs": {},
    "available": true,
    "featured": false
  }
]

export function categoryLabel(key: CategoryKey): string {
  return CATEGORIES.find((c) => c.key === key)?.label ?? key
}

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug)
}

export function productsIn(key: CategoryKey): readonly Product[] {
  return PRODUCTS.filter((p) => p.category === key)
}

/** Primary image, with a safe fallback so a missing photo can't break a page. */
export function primaryImage(product: Product): string {
  return product.images[0] ?? '/images/catalog/placeholder.jpg'
}
