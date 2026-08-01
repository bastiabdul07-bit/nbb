'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { EASE } from '@/lib/motion'

/** Expanding list, used for the FAQs and the policy page. */
export function Accordion({ items }: { items: { title: string; body: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="glass divide-y divide-ink/8 overflow-hidden rounded-[1.75rem]">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.title}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              data-cursor="hide"
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 px-7 py-5 text-left transition hover:bg-white/40"
            >
              <span className="font-display text-sm font-semibold text-ink sm:text-base">
                {item.title}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink/5 text-ink"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                </svg>
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="px-7 pb-6 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
