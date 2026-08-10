/**
 * Brand copy and trading details.
 *
 * Everything here now comes from the business's own sources — the Instagram
 * profile and the Catlog storefront (nailed-by-b.catlog.shop) — rather than
 * placeholders. Delivery zones, the refund policy, opening hours and the
 * delivery timeline are all as configured in Catlog.
 */

export const SITE = {
  name: 'Nailed by B',
  /** Verbatim from the Instagram bio. */
  tagline: 'Press on perfection! Nails you WANT to show off',
  /** Verbatim from the Catlog store description. */
  subtitle: 'Custom, handmade press-on nails, jewellery and nail care products',
  description:
    'Handmade soft-gel press-on nails, jewellery and nail care, made in Ghana. Ready-made sets ship right away; custom sets are painted to order.',
  /** From the Instagram bio — applies to custom, made-to-order sets. */
  turnaroundDays: 4,
  /** Catlog `extra_info.delivery_timeline`. */
  deliveryDays: 2,
  /**
   * Trading since 2017 — earlier than the Instagram and Catlog accounts, which
   * were both opened in 2021. Don't "correct" this back from those sources.
   */
  since: 2017,
  location: 'Accra, Ghana',
  address: 'Salem Estate, Malejor, Greater Accra',
  /** Catlog opening hours — the same every day. */
  hours: '8:00am – 8:00pm, daily',
  deliveryLocations: 'Nationwide and international',
} as const

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Ready-made or custom',
    body: 'Ready-made sets are painted already and ship right away. Custom sets are painted for you — pick a design to start from, or bring your nail dreams to life.',
  },
  {
    step: '02',
    title: 'Measure once',
    body: 'Use our chart to measure all ten nails in millimetres. Two minutes now and you never have to guess a size again.',
  },
  {
    step: '03',
    title: 'Send it on WhatsApp',
    body: 'Ready-made sets go in your bag and become one ready-written message. Custom sets open a request with the design and your choices already filled in.',
  },
  {
    step: '04',
    title: 'Wear it',
    body: 'Ready-made ships as soon as your order is confirmed, delivered in about 2 days. Custom takes 4 days to paint. A free application kit comes with every set.',
  },
] as const

/**
 * The delivery zones exactly as configured in Catlog. Rates are not published
 * there — they're confirmed when the order is placed.
 */
export const DELIVERY_ZONES = [
  'Legon, Madina, Adenta, Oyarifa, Amrahia, Oyibi & environs',
  'Dzorwulu, Mallam, Weija, Sowutoum, Dansoman, Circle, Ridge, Cantonments, Spintex & environs',
  'Teshie, Osu, Accra Central, La & environs',
  'Sakumono, Tema, Kasoa, Pokuase & environs',
  'Outside Greater Accra',
] as const

/** Free with every set — the customer picks one when ordering. */
export const APPLICATION_KITS = [
  'Free glue kit',
  'Free sticky tabs kit',
  'Both glue and sticky tabs (for multiple sets)',
  'No kit required',
] as const

/** Verbatim from Catlog `extra_info.refund_policy`. */
export const REFUND_POLICY =
  'We do not accept returns or refund requests. If you are in any way unsatisfied with your order, please send us a message.'

export const WHY_US = [
  { title: 'Handmade', body: 'Nothing is mass-produced. Every set is painted by hand in Accra.' },
  { title: 'Reusable', body: 'Cared for properly, a set comes back out of the box again and again.' },
  { title: 'Soft gel', body: 'Lighter and more flexible than acrylic, so they sit flush and feel like your own.' },
  { title: 'Made in Ghana', body: `Designed and hand-painted in Accra since ${SITE.since}.` },
] as const
