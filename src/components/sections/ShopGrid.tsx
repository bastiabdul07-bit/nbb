'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { CATEGORIES, PRODUCTS, type CategoryKey } from '@/data/products'
import { ProductCard } from '../ProductCard'
import { SPRING } from '@/lib/motion'
import { CATEGORY_ACCENT } from '@/lib/accents'

type Filter = CategoryKey | 'all'

/**
 * Filters by Nailed by B's own categories, taken straight from Catlog.
 *
 * Deliberately NOT filterable by shape: any design can be made in any shape, so
 * shape is an ordering choice, not a way to file the catalogue. Ready-made sets
 * show their fixed shape as a spec on the card instead.
 */
export function ShopGrid() {
  const [filter, setFilter] = useState<Filter>('all')

  const visible = useMemo(
    () => (filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)),
    [filter]
  )

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([['all', PRODUCTS.length]])
    for (const c of CATEGORIES) {
      map.set(c.key, PRODUCTS.filter((p) => p.category === c.key).length)
    }
    return map
  }, [])

  const tabs: { key: Filter; label: string; emoji?: string }[] = [
    { key: 'all', label: 'Everything' },
    ...CATEGORIES.map((c) => ({ key: c.key as Filter, label: c.label, emoji: c.emoji })),
  ]

  return (
    <>
      <div className="mx-auto mt-10 max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((t) => {
            const active = filter === t.key
            return (
              <button
                key={t.key}
                onClick={() => setFilter(t.key)}
                data-cursor="hide"
                aria-pressed={active}
                className="relative rounded-full px-4 py-2.5 font-display text-sm font-semibold transition-colors"
              >
                {active && (
                  <motion.span
                    layoutId="category-pill"
                    transition={SPRING}
                    // Each category carries its own hue into the selected pill.
                    className={`absolute inset-0 rounded-full ${
                      t.key === 'all' ? 'bg-ink' : CATEGORY_ACCENT[t.key].solid
                    }`}
                  />
                )}
                <span
                  className={`relative flex items-center gap-1.5 ${
                    active ? 'text-white' : t.key === 'all' ? 'text-ink-soft' : CATEGORY_ACCENT[t.key].text
                  }`}
                >
                  {t.emoji && <span aria-hidden>{t.emoji}</span>}
                  {t.label}
                  <span className={active ? 'text-white/60' : 'opacity-50'}>
                    {counts.get(t.key) ?? 0}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        <p className="mt-6 text-sm text-ink-soft">
          {visible.length} {visible.length === 1 ? 'item' : 'items'} · in stock, ships right away
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-7xl px-5 sm:px-8">
        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((product) => (
              <motion.div
                key={product.slug}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={SPRING}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  )
}
