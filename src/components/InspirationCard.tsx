'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import type { InspirationDesign } from '@/data/inspiration'
import { buildWhatsAppUrl, formatCustomRequest } from '@/lib/whatsapp'
import { SPRING } from '@/lib/motion'
import { WhatsAppIcon } from './icons'

/**
 * Card for a custom design — a sibling of ProductCard, and laid out the same way
 * so the two never look like different components on the same page. No price and
 * no add-to-bag: these are examples of work, not stock, so the action is a
 * pre-filled WhatsApp request naming the design.
 */
export function InspirationCard({ design }: { design: InspirationDesign }) {
  return (
    <motion.article
      whileHover="hover"
      initial="rest"
      animate="rest"
      variants={{ rest: {}, hover: {} }}
      className="group h-full"
    >
      <motion.div
        variants={{ rest: { y: 0 }, hover: { y: -8 } }}
        transition={SPRING}
        className="glass flex h-full flex-col overflow-hidden rounded-[1.75rem] p-2.5"
      >
        <div className="relative overflow-hidden rounded-[1.35rem] bg-white/50">
          <motion.div
            variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }}
            transition={SPRING}
            className="aspect-square"
          >
            <Image
              src={design.image}
              alt={design.name}
              width={520}
              height={520}
              sizes="(max-width: 640px) 76vw, 300px"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>

        <div className="flex flex-1 flex-col px-3 pb-2 pt-4">
          <h3 className="font-display text-base font-bold leading-snug text-ink">{design.name}</h3>

          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-soft">{design.blurb}</p>

          <a
            href={buildWhatsAppUrl(formatCustomRequest({ design: design.name }))}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hide"
            className="mt-auto inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 font-display text-xs font-semibold text-ink transition hover:bg-ink hover:text-white"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            Request this design
          </a>
        </div>
      </motion.div>
    </motion.article>
  )
}
