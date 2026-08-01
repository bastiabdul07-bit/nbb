'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { useBag } from './BagProvider'
import { SPRING_SNAPPY } from '@/lib/motion'
import { CheckIcon } from '../icons'
import type { BagItem } from '@/lib/whatsapp'

type Props = {
  item: Omit<BagItem, 'key' | 'qty'>
  className?: string
  label?: string
  /** Compact circular `+` used on catalogue cards. */
  variant?: 'full' | 'icon'
}

/**
 * Adds to the bag and morphs into a tick for a moment as confirmation, so the
 * click is acknowledged without yanking the drawer open mid-browse.
 */
export function AddToBagButton({ item, className, label = 'Add to bag', variant = 'full' }: Props) {
  const { add } = useBag()
  const [done, setDone] = useState(false)

  function handle() {
    add(item)
    setDone(true)
    window.setTimeout(() => setDone(false), 1400)
  }

  if (variant === 'icon') {
    return (
      <motion.button
        onClick={handle}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.9 }}
        transition={SPRING_SNAPPY}
        data-cursor="hide"
        aria-label={`${label}: ${item.name}`}
        className={`grid h-10 w-10 place-items-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/30 ${className ?? ''}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {done ? (
            <motion.span key="done" initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}>
              <CheckIcon className="h-4 w-4" />
            </motion.span>
          ) : (
            <motion.span key="add" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="text-lg leading-none">
              +
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    )
  }

  return (
    <motion.button
      onClick={handle}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={SPRING_SNAPPY}
      data-cursor="hide"
      className={`relative overflow-hidden rounded-full bg-ink px-7 py-3.5 font-display text-sm font-semibold text-white ${className ?? ''}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.span
            key="done"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            className="flex items-center justify-center gap-2"
          >
            <CheckIcon className="h-4 w-4" /> Added
          </motion.span>
        ) : (
          <motion.span
            key="add"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            className="block"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}
