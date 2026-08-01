'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { INSPIRATION } from '@/data/inspiration'
import { SectionHeading } from '../SectionHeading'
import { SOCIALS } from '@/lib/config'
import { InstagramIcon } from '../icons'

/**
 * Masonry-ish gallery with a shared-layout lightbox: clicking a tile zooms the
 * *same* element up via layoutId rather than cross-fading into a copy.
 */
export function Gallery() {
  // Custom work rather than catalogue stock — this section is the portfolio.
  const tiles = [
    ...INSPIRATION.map((d) => ({ src: d.image, alt: d.name })),
    { src: '/images/lifestyle/on-hand.jpg', alt: 'Press-ons worn on the hand' },
  ]
  const [active, setActive] = useState<number | null>(null)

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <section className="relative mt-32 sm:mt-40">
      <SectionHeading
        eyebrow="Nailfies"
        title="Straight from the feed"
        subtitle="Every set here was made and photographed by us."
        centered
      />

      <div className="mx-auto mt-14 max-w-7xl px-5 sm:px-8">
        <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
          {tiles.map((tile, i) => (
            <motion.button
              key={tile.src}
              layoutId={`tile-${tile.src}`}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.02 }}
              data-cursor="view"
              className="block w-full overflow-hidden rounded-2xl"
              aria-label={`View ${tile.alt}`}
            >
              <Image
                src={tile.src}
                alt={tile.alt}
                width={400}
                height={500}
                className="h-auto w-full object-cover"
              />
            </motion.button>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={SOCIALS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hide"
            className="glass inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 font-display text-sm font-semibold text-ink transition hover:bg-white/85"
          >
            <InstagramIcon className="h-4 w-4" />
            See more on Instagram
          </a>
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 grid place-items-center bg-ink/80 p-6 backdrop-blur-md"
          >
            <motion.div
              layoutId={`tile-${tiles[active].src}`}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.35}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.y) > 120) setActive(null)
              }}
              className="max-h-[85vh] overflow-hidden rounded-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={tiles[active].src}
                alt={tiles[active].alt}
                width={800}
                height={1000}
                className="max-h-[85vh] w-auto object-contain"
              />
            </motion.div>
            <p className="absolute bottom-8 text-xs text-white/60">
              Drag or press Esc to close
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
