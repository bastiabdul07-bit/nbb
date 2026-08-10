'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { useState } from 'react'
import { categoryLabel, primaryImage, type Product } from '@/data/products'
import { formatPrice } from '@/lib/format'
import { buildWhatsAppUrl, formatCustomRequest, formatSingleItemMessage } from '@/lib/whatsapp'
import { AddToBagButton } from './bag/AddToBagButton'
import { Magnetic } from './motion/MagneticButton'
import { Reveal } from './motion/Reveal'
import { WhatsAppIcon } from './icons'
import { CATEGORY_ACCENT } from '@/lib/accents'

export function ProductDetail({ product }: { product: Product }) {
  const [active, setActive] = useState(0)
  const images = product.images.length ? product.images : [primaryImage(product)]

  const bagItem = {
    slug: product.slug,
    name: product.name,
    priceGhs: product.priceGhs,
    image: primaryImage(product),
  }

  const specs = [
    product.specs.shape && { label: 'Shape', value: product.specs.shape },
    product.specs.length && { label: 'Length', value: product.specs.length },
    product.specs.size && { label: 'Size', value: product.specs.size },
  ].filter(Boolean) as { label: string; value: string }[]

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 sm:pt-16">
      <Reveal>
        <nav className="text-xs text-ink-soft">
          <Link href="/shop" className="transition hover:text-ink">
            Shop
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{product.name}</span>
        </nav>
      </Reveal>

      <div className="mt-8 grid gap-14 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative">
            <div className="absolute inset-[12%] rounded-full bg-gradient-to-br from-blue-300/60 to-blue-600/30 blur-3xl" />
            <motion.div
              key={active}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <Image
                src={images[active]}
                alt={`${product.name} — ${product.blurb}`}
                width={720}
                height={720}
                priority
                className="product-orb aspect-square w-full"
              />
            </motion.div>

            {images.length > 1 && (
              <div className="mt-8 flex justify-center gap-3">
                {images.map((src, i) => (
                  <button
                    key={src}
                    onClick={() => setActive(i)}
                    data-cursor="hide"
                    aria-label={`View image ${i + 1}`}
                    aria-pressed={i === active}
                    className={`overflow-hidden rounded-xl transition ${
                      i === active ? 'ring-2 ring-blue-600 ring-offset-2' : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image src={src} alt="" width={72} height={72} className="h-16 w-16 object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        <div>
          <Reveal delay={0.08}>
            <div className="flex flex-wrap items-center gap-2">
              {product.category !== 'ready-made-pressons' && (
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${
                    CATEGORY_ACCENT[product.category].pill
                  }`}
                >
                  {categoryLabel(product.category)}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                In stock
              </span>
            </div>

            <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl">
              {product.name}
            </h1>

            {product.description && (
              <p className="mt-4 text-base leading-relaxed text-ink-soft">{product.description}</p>
            )}

            <p className="mt-6 font-display text-3xl font-bold text-ink">
              {formatPrice(product.priceGhs)}
            </p>
          </Reveal>

          {specs.length > 0 && (
            <Reveal delay={0.16}>
              <dl className="mt-8 flex flex-wrap gap-2.5">
                {specs.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-ink/10 bg-white/60 px-4 py-2.5"
                  >
                    <dt className="font-display text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft/70">
                      {s.label}
                    </dt>
                    <dd className="mt-0.5 font-display text-sm font-semibold text-ink">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm text-ink-soft">
                This set is already made in the size above.{' '}
                <Link href="/sizing" className="text-blue-600 underline underline-offset-2">
                  Check your size
                </Link>{' '}
                — or ask for this design in any other shape as a custom set.
              </p>
            </Reveal>
          )}

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              {product.available ? (
                <>
                  <AddToBagButton item={bagItem} className="min-w-[170px]" />
                  <Magnetic strength={10}>
                    <a
                      href={buildWhatsAppUrl(formatSingleItemMessage({ ...bagItem, key: '', qty: 1 }))}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="hide"
                      className="glass inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 font-display text-sm font-semibold text-ink transition hover:bg-white/85"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                      Order just this
                    </a>
                  </Magnetic>
                </>
              ) : (
                <Magnetic>
                  <a
                    href={buildWhatsAppUrl(formatCustomRequest({ design: product.name }))}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hide"
                    className="inline-flex items-center gap-2.5 rounded-full bg-blue-600 px-7 py-4 font-display text-sm font-semibold text-white shadow-lg shadow-blue-600/25"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Sold out — ask for it as a custom set
                  </a>
                </Magnetic>
              )}
            </div>

            <ul className="mt-8 space-y-2 text-sm text-ink-soft">
              <li>· In stock — dispatched as soon as your order is confirmed</li>
              <li>· Free application kit included, your choice at checkout</li>
              <li>· Nothing is charged on this site; you confirm on WhatsApp</li>
            </ul>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
