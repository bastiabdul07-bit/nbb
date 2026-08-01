import { Reveal, RevealWords } from './motion/Reveal'

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = false,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  centered?: boolean
}) {
  return (
    <div className={`mx-auto max-w-7xl px-5 sm:px-8 ${centered ? 'text-center' : ''}`}>
      {eyebrow && (
        <Reveal>
          <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600">
            {eyebrow}
          </span>
        </Reveal>
      )}
      <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl">
        <RevealWords text={title} />
      </h2>
      {subtitle && (
        <Reveal delay={0.15}>
          <p className={`mt-4 text-base leading-relaxed text-ink-soft ${centered ? 'mx-auto max-w-xl' : 'max-w-xl'}`}>
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  )
}
