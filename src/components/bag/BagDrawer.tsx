'use client'

import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { useBag } from './BagProvider'
import { formatPrice } from '@/lib/format'
import { buildWhatsAppUrl, formatOrderMessage } from '@/lib/whatsapp'
import { SPRING, SPRING_SNAPPY } from '@/lib/motion'
import { CountUp } from '../motion/CountUp'
import { WhatsAppIcon } from '../icons'

export function BagDrawer() {
  const { items, isOpen, close, total, remove, setQty, clear } = useBag()
  const [note, setNote] = useState('')

  // Escape to close, and lock body scroll while open.
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [isOpen, close])

  const href = buildWhatsAppUrl(formatOrderMessage(items, note.trim() || undefined))

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-40 bg-ink/35 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-label="Your bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={SPRING}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-paper shadow-2xl"
          >
            <header className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <h2 className="font-display text-lg font-bold">Your bag</h2>
              <button
                onClick={close}
                data-cursor="hide"
                className="rounded-full p-2 text-ink-soft transition hover:bg-ink/5 hover:text-ink"
                aria-label="Close bag"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </header>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
                <p className="font-display text-base font-semibold">Your bag is empty</p>
                <p className="text-sm text-ink-soft">
                  Add the sets you like — they become one WhatsApp message when you&apos;re ready.
                </p>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.key}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
                        transition={SPRING}
                        className="glass flex gap-4 rounded-2xl p-3"
                      >
                        <Image
                          src={item.image}
                          alt=""
                          width={72}
                          height={72}
                          className="h-18 w-18 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-sm font-semibold">{item.name}</p>
                          <p className="mt-0.5 text-xs text-emerald-700">In stock</p>

                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center gap-1 rounded-full border border-ink/12 bg-white/70">
                              <button
                                onClick={() => setQty(item.key, item.qty - 1)}
                                className="px-2.5 py-1 text-ink-soft transition hover:text-ink"
                                aria-label={`Reduce quantity of ${item.name}`}
                              >
                                −
                              </button>
                              <span className="min-w-5 text-center text-sm tabular-nums">{item.qty}</span>
                              <button
                                onClick={() => setQty(item.key, item.qty + 1)}
                                className="px-2.5 py-1 text-ink-soft transition hover:text-ink"
                                aria-label={`Increase quantity of ${item.name}`}
                              >
                                +
                              </button>
                            </div>
                            <span className="font-display text-sm font-semibold">
                              {formatPrice(item.priceGhs * item.qty)}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => remove(item.key)}
                          className="self-start p-1 text-ink-soft/60 transition hover:text-ink"
                          aria-label={`Remove ${item.name}`}
                        >
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                          </svg>
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <footer className="space-y-4 border-t border-ink/10 bg-white/60 px-6 py-5">
                  <label className="block">
                    <span className="text-xs font-medium uppercase tracking-[0.12em] text-ink-soft">
                      Anything else? (optional)
                    </span>
                    <input
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="e.g. needed before the 14th"
                      className="mt-1.5 w-full rounded-xl border border-ink/12 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                    />
                  </label>

                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-ink-soft">Total</span>
                    <span className="font-display text-xl font-bold">
                      GHS <CountUp value={total} className="tabular-nums" />
                    </span>
                  </div>

                  <motion.a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={SPRING_SNAPPY}
                    data-cursor="hide"
                    className="flex w-full items-center justify-center gap-2.5 rounded-full bg-blue-600 px-6 py-3.5 font-display text-sm font-semibold text-white shadow-lg shadow-blue-600/25"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Send order on WhatsApp
                  </motion.a>

                  <p className="text-center text-xs text-ink-soft">
                    Opens WhatsApp with your order already written out. Nothing is charged here.
                  </p>

                  <button
                    onClick={clear}
                    className="w-full text-center text-xs text-ink-soft/70 underline underline-offset-2 transition hover:text-ink"
                  >
                    Empty bag
                  </button>
                </footer>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
