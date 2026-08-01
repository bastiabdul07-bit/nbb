'use client'

import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { Reveal } from './motion/Reveal'
import { Magnetic } from './motion/MagneticButton'
import { WhatsAppIcon } from './icons'

/** Reusable closing call-to-action for the content pages. */
export function WhatsAppCta({
  title,
  body,
  message,
  label = 'Message us on WhatsApp',
}: {
  title: string
  body?: string
  message: string
  label?: string
}) {
  return (
    <section className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
      <Reveal>
        <div className="glass relative overflow-hidden rounded-[2rem] px-8 py-12 text-center sm:px-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-300/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-blue-600/20 blur-3xl" />

          <h2 className="relative font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            {title}
          </h2>
          {body && <p className="relative mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft">{body}</p>}

          <div className="relative mt-7">
            <Magnetic>
              <a
                href={buildWhatsAppUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hide"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-7 py-4 font-display text-sm font-semibold text-white shadow-lg shadow-[#25D366]/25"
              >
                <WhatsAppIcon className="h-5 w-5" />
                {label}
              </a>
            </Magnetic>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
