import type { CategoryKey } from '@/data/products'

/**
 * One accent hue per shop category, so the catalogue picks up colour that
 * actually means something instead of decorating at random.
 *
 * Class strings are written out in full rather than composed - Tailwind only
 * generates classes it can find as literal text in the source.
 */
export type Accent = {
  /** Text-only, for small labels. */
  text: string
  /** Tinted pill. */
  pill: string
  /** Solid dot or marker. */
  dot: string
  /** Selected/active pill background. */
  solid: string
}

export const CATEGORY_ACCENT: Record<CategoryKey, Accent> = {
  'ready-made-pressons': {
    text: 'text-blue-600',
    pill: 'bg-blue-600/10 text-blue-700',
    dot: 'bg-blue-600',
    solid: 'bg-blue-600',
  },
  'nail-care': {
    text: 'text-mint-700',
    pill: 'bg-mint-500/15 text-mint-700',
    dot: 'bg-mint-500',
    solid: 'bg-mint-700',
  },
  'application-kit': {
    text: 'text-peach-700',
    pill: 'bg-peach-400/20 text-peach-700',
    dot: 'bg-peach-600',
    solid: 'bg-peach-700',
  },
  jewellery: {
    text: 'text-lilac-700',
    pill: 'bg-lilac-500/15 text-lilac-700',
    dot: 'bg-lilac-500',
    solid: 'bg-lilac-700',
  },
  'gift-vouchers': {
    text: 'text-blush-700',
    pill: 'bg-blush-500/15 text-blush-700',
    dot: 'bg-blush-500',
    solid: 'bg-blush-700',
  },
}

/**
 * A fixed rotation for sequences that have no inherent category - the
 * "how it works" steps, for instance. Fixed rather than random so the order is
 * stable between renders and between pages.
 */
export const ACCENT_CYCLE: readonly Accent[] = [
  CATEGORY_ACCENT['ready-made-pressons'],
  CATEGORY_ACCENT['application-kit'],
  CATEGORY_ACCENT.jewellery,
  CATEGORY_ACCENT['nail-care'],
  CATEGORY_ACCENT['gift-vouchers'],
]

export function accentAt(i: number): Accent {
  return ACCENT_CYCLE[i % ACCENT_CYCLE.length]
}
