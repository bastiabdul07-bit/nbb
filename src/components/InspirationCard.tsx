'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import type { InspirationDesign } from '@/data/inspiration'
import { buildWhatsAppUrl, formatCustomRequest } from '@/lib/whatsapp'
import { SPRING } from '@/lib/motion'
import { WhatsAppIcon } from './icons'

/**
 * Card for a custom design. Visually a sibling of ProductCard, but there is no
 * price and no add-to-bag: these are examples of work, not stock. The action is
 * a pre-filled WhatsApp request naming the design.
 */
export function InspirationCard({ design }: { design: InspirationDesign }) {
  return (
    <motion.article
      whileHover="hover"
      initial="rest"
      animate="rest"
      variants={{ rest: {}, hover: {} }}
      className="group relative w-full"
    >
      <motion.div
        variants={{ rest: { y: 0 }, hover: { y: -10 } }}
        transition={SPRING}
        className="glass relative flex h-full flex-col rounded-[1.75rem] px-6 pb-6 pt-20"
      >
        <div className="absolute -top-14 left-1/2 -translate-x-1/2">
          <motion.div
            variants={{ rest: { scale: 1, y: 0 }, hover: { scale: 1.08, y: -8 } }}
            transition={SPRING}
          >
            <Image
              src={design.image}
              alt={design.name}
              width={220}
              height={220}
              className="product-orb h-28 w-28 sm:h-32 sm:w-32"
            />
          </motion.div>
        </div>

        {/* No "custom" label — the whole section is custom work, so tagging each
            card with it just repeats the heading. */}
        <h3 className="font-display text-base font-bold leading-snug text-ink">
          {design.name}
        </h3>

        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-soft">
          {design.blurb}
        </p>

        <a
          href={buildWhatsAppUrl(formatCustomRequest({ design: design.name }))}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="hide"
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 font-display text-xs font-semibold text-ink transition hover:bg-ink hover:text-white"
        >
          <WhatsAppIcon className="h-3.5 w-3.5" />
          Request this design
        </a>
      </motion.div>
    </motion.article>
  )
}
