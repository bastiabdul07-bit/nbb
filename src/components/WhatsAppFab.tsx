'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'
import { buildWhatsAppUrl, ENQUIRY_MESSAGES } from '@/lib/whatsapp'
import { WhatsAppIcon } from './icons'
import { SPRING } from '@/lib/motion'

/**
 * Persistent WhatsApp button. Appears once past the hero so it doesn't fight
 * the hero's own CTAs, and expands to a label on hover.
 */
export function WhatsAppFab() {
  const [visible, setVisible] = useState(false)
  const [hover, setHover] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (v) => setVisible(v > 600))

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={buildWhatsAppUrl(ENQUIRY_MESSAGES.general)}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={SPRING}
          onHoverStart={() => setHover(true)}
          onHoverEnd={() => setHover(false)}
          whileTap={{ scale: 0.94 }}
          data-cursor="hide"
          className="fixed bottom-6 right-5 z-30 flex items-center gap-2.5 rounded-full bg-[#25D366] py-4 pl-4 pr-4 text-white shadow-xl shadow-[#25D366]/30 sm:bottom-8 sm:right-8"
          aria-label="Message Nailed by B on WhatsApp"
        >
          {/* Soft pulse to draw the eye without being a blinking badge. */}
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-20 [animation-duration:2.5s]" />
          <WhatsAppIcon className="h-6 w-6 shrink-0" />
          <AnimatePresence>
            {hover && (
              <motion.span
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 'auto', opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden whitespace-nowrap font-display text-sm font-semibold"
              >
                Chat with us
              </motion.span>
            )}
          </AnimatePresence>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
