'use client'

import Link from 'next/link'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { SOCIALS, WHATSAPP_DISPLAY } from '@/lib/config'
import { SITE } from '@/data/site'
import { buildWhatsAppUrl, ENQUIRY_MESSAGES } from '@/lib/whatsapp'
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './icons'
import { LogoMark } from './brand/Logo'

const SHOP_LINKS = [
  { href: '/shop', label: 'All designs' },
  { href: '/shop?category=care', label: 'Nail care' },
  { href: '/wholesale', label: 'Wholesale' },
]

const HELP_LINKS = [
  { href: '/sizing', label: 'Find your size' },
  { href: '/how-to', label: 'Apply & remove' },
  { href: '/policy', label: 'Policy & delivery' },
  { href: '/reviews', label: 'Reviews' },
]

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  // The wordmark grows slightly as the footer comes into view.
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0.35, 1])

  const socials = [
    { href: SOCIALS.instagram, label: 'Instagram', Icon: InstagramIcon },
    { href: SOCIALS.tiktok, label: 'TikTok', Icon: TikTokIcon },
    { href: buildWhatsAppUrl(ENQUIRY_MESSAGES.general), label: 'WhatsApp', Icon: WhatsAppIcon },
  ]

  return (
    <footer ref={ref} className="relative mt-32 overflow-hidden">
      <div className="glass-dark mx-4 mb-4 rounded-[2rem] px-6 py-14 text-white sm:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/95">
                  <LogoMark className="h-8 w-8" />
                </span>
                <span className="font-display text-base font-bold uppercase tracking-[0.16em]">
                  Nailed by B
                </span>
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
                {SITE.subtitle}. Handmade in {SITE.location} since {SITE.since}.
              </p>

              <div className="mt-6 flex gap-2.5">
                {socials.map(({ href, label, Icon }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ y: -4, scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                    data-cursor="hide"
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            <FooterColumn title="Shop" links={SHOP_LINKS} />
            <FooterColumn title="Help" links={HELP_LINKS} />
          </div>

          <div className="mt-14 border-t border-white/10 pt-8">
            <a
              href={buildWhatsAppUrl(ENQUIRY_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-white/80 transition hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {WHATSAPP_DISPLAY}
            </a>
          </div>

          {/* Oversized wordmark, cropped by the container. */}
          <motion.div style={{ scale, opacity }} className="mt-10 origin-bottom select-none">
            <span className="block whitespace-nowrap text-center font-display text-[13vw] font-bold leading-[0.85] tracking-tight text-white/10">
              NAILED BY B
            </span>
          </motion.div>

          <p className="mt-6 text-center text-xs text-white/40">
            © {SITE.since}–{new Date().getFullYear()} Nailed by B. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white/50">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="group inline-flex items-center text-sm text-white/80 transition hover:text-white"
            >
              <span className="mr-0 h-px w-0 bg-white transition-all duration-300 group-hover:mr-2 group-hover:w-4" />
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
