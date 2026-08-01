'use client'

import { motion, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Reveal } from '../motion/Reveal'
import { Magnetic } from '../motion/MagneticButton'
import { buildWhatsAppUrl, ENQUIRY_MESSAGES } from '@/lib/whatsapp'
import { WhatsAppIcon } from '../icons'
import { WHATSAPP_DISPLAY } from '@/lib/config'
import { useReducedMotion } from '../motion/useReducedMotion'

/**
 * Replaces the reference design's "available on Android and iOS" section.
 *
 * The phone plays out the exact conversation a customer will have — which both
 * animates and explains the ordering model, so nobody has to wonder what
 * "order on WhatsApp" actually means.
 */
const SCRIPT = [
  { from: 'them' as const, text: "Hi Nailed by B! I'd like to order:" },
  { from: 'them' as const, text: '1. Midnight Chrome — Almond, Long, Size M — GHS 300\n2. Starstruck — Square, Medium, Size M — GHS 250\n\nTotal: GHS 550' },
  { from: 'us' as const, text: 'Hey love! Got it 💅🏾 Where are we delivering to?' },
  { from: 'us' as const, text: 'Ready in 4 days.' },
]

export function OrderOnWhatsApp() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-120px' })
  const reduced = useReducedMotion()
  const [typed, setTyped] = useState(0)

  useEffect(() => {
    if (!inView || reduced) return
    const timers = SCRIPT.map((_, i) =>
      window.setTimeout(() => setTyped(i + 1), 500 + i * 900)
    )
    return () => timers.forEach(window.clearTimeout)
  }, [inView, reduced])

  // Under reduced motion the whole conversation is simply present — derived,
  // so there's no state write just to skip an animation.
  const shown = reduced ? SCRIPT.length : typed

  return (
    <section className="relative mt-32 sm:mt-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600">
                No checkout, no card
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-ink sm:text-5xl">
                Your bag becomes
                <br />a WhatsApp message.
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft">
                Add the sets you want, tap send, and everything — designs, shapes, sizes and
                total — arrives already written out. Then we take it from there, the same way
                we always have.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <a
                    href={buildWhatsAppUrl(ENQUIRY_MESSAGES.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hide"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-7 py-4 font-display text-sm font-semibold text-white shadow-lg shadow-[#25D366]/25"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Message us now
                  </a>
                </Magnetic>
                <span className="text-sm text-ink-soft">{WHATSAPP_DISPLAY}</span>
              </div>
            </Reveal>
          </div>

          {/* Phone */}
          <Reveal delay={0.1}>
            <div ref={ref} className="relative mx-auto w-full max-w-[320px]">
              <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-blue-300/50 to-blue-600/25 blur-3xl" />

              <div className="relative aspect-[9/18.5] overflow-hidden rounded-[2.4rem] border-[7px] border-ink bg-[#ECE5DD] shadow-2xl">
                {/* Notch */}
                <div className="absolute left-1/2 top-0 z-10 h-5 w-28 -translate-x-1/2 rounded-b-2xl bg-ink" />

                <div className="flex items-center gap-2.5 bg-[#075E54] px-4 pb-2.5 pt-7 text-white">
                  <div className="grid h-8 w-8 place-items-center rounded-full bg-white/20 font-display text-[11px] font-bold">
                    B
                  </div>
                  <div className="leading-tight">
                    <p className="font-display text-xs font-semibold">Nailed by B</p>
                    <p className="text-[10px] text-white/70">online</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 p-3">
                  {SCRIPT.slice(0, shown).map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 12, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                      className={`max-w-[85%] whitespace-pre-line rounded-xl px-3 py-2 text-[11px] leading-snug shadow-sm ${
                        msg.from === 'them'
                          ? 'self-end rounded-br-sm bg-[#DCF8C6] text-ink'
                          : 'self-start rounded-bl-sm bg-white text-ink'
                      }`}
                    >
                      {msg.text}
                    </motion.div>
                  ))}

                  {shown > 0 && shown < SCRIPT.length && !reduced && (
                    <div className="self-start rounded-xl rounded-bl-sm bg-white px-3 py-2.5 shadow-sm">
                      <span className="flex gap-1">
                        {[0, 1, 2].map((d) => (
                          <motion.span
                            key={d}
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 1.2, repeat: Infinity, delay: d * 0.2 }}
                            className="h-1.5 w-1.5 rounded-full bg-ink-soft"
                          />
                        ))}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
