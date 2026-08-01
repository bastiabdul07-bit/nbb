export type Review = {
  quote: string
  author: string
  /** Optional customer photo -- a "nailfie" from the highlights. */
  image?: string
}

/**
 * DELIBERATELY EMPTY.
 *
 * Nailed by B has real customer reviews in the "Reviews" and "Nailfies" Instagram
 * highlights. Those are the ones that should appear here -- so this file ships
 * empty rather than with invented testimonials, because fabricated reviews on a
 * live shop are both dishonest and, in most markets, illegal.
 *
 * To fill it: open the Reviews highlight, copy each testimonial out, and add an
 * entry below. The reviews section on the home page and /reviews appears
 * automatically as soon as this array has entries, and stays hidden while it's empty.
 *
 *   { quote: 'They lasted three weeks and I got compliments every day.', author: 'Ama, Accra' },
 */
export const REVIEWS: readonly Review[] = []
