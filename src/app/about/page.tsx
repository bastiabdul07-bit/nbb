import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHeading } from '@/components/PageHeading'
import { Reveal } from '@/components/motion/Reveal'
import { WhatsAppCta } from '@/components/WhatsAppCta'
import { SITE, WHY_US } from '@/data/site'
import { SOCIALS } from '@/lib/config'
import { InstagramIcon, TikTokIcon } from '@/components/icons'
import { ENQUIRY_MESSAGES } from '@/lib/whatsapp'

export const metadata: Metadata = {
  title: 'About',
  description:
    `Nailed by B has been hand-painting soft-gel press-on nails in Accra, Ghana since ${SITE.since}.`,
}

export default function AboutPage() {
  return (
    <>
      <PageHeading
        eyebrow="About"
        title="Made by hand, in Accra"
        subtitle={`${SITE.subtitle}. Hand-painting soft-gel press-ons since ${SITE.since}.`}
      />

      <div className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="absolute inset-[10%] rounded-full bg-gradient-to-br from-blue-300/60 to-blue-600/30 blur-3xl" />
              <Image
                src="/images/lifestyle/on-hand.jpg"
                alt="Nailed by B press-on nails worn on the hand"
                width={560}
                height={700}
                className="relative w-full rounded-[2rem] object-cover shadow-xl"
              />
            </div>
          </Reveal>

          <div className="space-y-5 text-base leading-relaxed text-ink-soft">
            <Reveal delay={0.08}>
              <p>
                Nailed by B started in {SITE.since} with a simple idea: salon-quality nail art
                shouldn&apos;t mean hours in a chair, and it shouldn&apos;t be thrown away after
                one wear.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <p>
                Every set is soft gel, painted by hand in {SITE.location} after you order — leopard
                print, chrome cat-eye, sculpted roses, hand-lettered names. Nothing is
                mass-produced, and nothing is made before someone asks for it.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                Soft gel is lighter and more flexible than acrylic, so a set sits flush and feels
                like your own nails. Looked after properly, it goes back in its case and comes out
                again — which is the point.
              </p>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="flex gap-3 pt-2">
                <a
                  href={SOCIALS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hide"
                  className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 font-display text-sm font-semibold text-ink transition hover:bg-white/85"
                >
                  <InstagramIcon className="h-4 w-4" />
                  Instagram
                </a>
                <a
                  href={SOCIALS.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hide"
                  className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 font-display text-sm font-semibold text-ink transition hover:bg-white/85"
                >
                  <TikTokIcon className="h-4 w-4" />
                  TikTok
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-24 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.07}>
              <div className="glass h-full rounded-[1.75rem] p-7">
                <h2 className="font-display text-base font-bold text-ink">{item.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <WhatsAppCta title="Say hello." message={ENQUIRY_MESSAGES.general} />
    </>
  )
}
