/**
 * "Need inspiration? Check these" - custom sets already made for other customers.
 *
 * These are NOT stock and are not for sale. They exist so someone who doesn't
 * know what they want has somewhere to start; the CTA is a WhatsApp request, not
 * a purchase. Purchasable stock lives in products.ts and comes from Catlog.
 *
 * Photographed from Instagram (@nailedbyb.gh) - the originals are only ~640px,
 * so they're shown as circular crops rather than large rectangles.
 *
 * Safe to hand-edit: unlike products.ts, nothing regenerates this file.
 */

export type InspirationDesign = {
  slug: string
  name: string
  image: string
  blurb: string
  description: string
  /** Whether the design can carry a hand-lettered name. */
  supportsCustomName: boolean
}

export const INSPIRATION: readonly InspirationDesign[] = [
  {
    slug: 'bow-and-bling',
    name: 'Bow & Bling',
    image: '/images/inspiration/bow-and-bling.jpg',
    blurb: 'Mocha base, black glitter french, hand-painted bows and crystals.',
    description:
      'A soft mocha base under a smoked black-and-gold glitter french, finished with hand-painted bows and set crystals. This is the one to personalise: we hand-letter any name across the accent nails.',
    supportsCustomName: true,
  },
  {
    slug: 'midnight-chrome',
    name: 'Midnight Chrome',
    image: '/images/inspiration/midnight-chrome.jpg',
    blurb: 'Violet cat-eye shimmer outlined in liquid gold chrome.',
    description:
      'A deep violet cat-eye that shifts as it catches the light, each nail traced in a liquid gold chrome outline against bare nude negative space.',
    supportsCustomName: false,
  },
  {
    slug: 'pink-filigree',
    name: 'Pink Filigree',
    image: '/images/inspiration/pink-filigree.jpg',
    blurb: 'Magenta chrome linework over blush, with pearl and crystal accents.',
    description:
      'Fine magenta chrome linework drawn freehand over a blush-to-nude gradient, with opal shimmer accents, silver crystals and a scattering of hand-placed stars.',
    supportsCustomName: false,
  },
  {
    slug: 'rose-lemonade',
    name: 'Rose Lemonade',
    image: '/images/inspiration/rose-lemonade.jpg',
    blurb: 'Butter-yellow french tips with 3D hand-sculpted roses.',
    description:
      'Butter-yellow french tips over a warm nude, with hand-sculpted pink roses and trailing green leaves on the accent nails.',
    supportsCustomName: false,
  },
  {
    slug: 'rainbow-swirl',
    name: 'Rainbow Swirl',
    image: '/images/inspiration/rainbow-swirl.jpg',
    blurb: 'Hand-painted rainbow swirls, no two nails the same.',
    description:
      'Ribbons of orange, pink, blue and green swirled freehand across a nude base, with every nail painted individually, so no two in the set repeat.',
    supportsCustomName: false,
  },
  {
    slug: 'starstruck',
    name: 'Starstruck',
    image: '/images/inspiration/starstruck.jpg',
    blurb: 'Turquoise and black french with polka dots and a lone star.',
    description:
      'A graphic double french in turquoise and glossy black, scattered with polka dots and one hand-cut star. Clean lines, retro attitude.',
    supportsCustomName: false,
  },
  {
    slug: 'wild-gold',
    name: 'Wild Gold',
    image: '/images/inspiration/wild-gold.jpg',
    blurb: 'Leopard print, gold orbs and sculpted white blooms.',
    description:
      'Hand-painted leopard print in smoke and gold, punctuated with domed gold orbs and sculpted white blooms. One of the most detailed sets we make.',
    supportsCustomName: false,
  },
  {
    slug: 'the-sampler',
    name: 'The Sampler',
    image: '/images/inspiration/the-sampler.jpg',
    blurb: 'Mix finishes across one set: gloss, stripe, tortoiseshell, gold rim.',
    description:
      'Not one design but several, worn together: glossy red, candy stripe, tortoiseshell, and bare nude rimmed in gold. Pick the finishes you want and we build the set around them.',
    supportsCustomName: false,
  },
]

export function getDesign(slug: string): InspirationDesign | undefined {
  return INSPIRATION.find((d) => d.slug === slug)
}
