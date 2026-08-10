import { Reveal, RevealWords } from './motion/Reveal'

/** Standard top-of-page header for every route except the home page. */
export function PageHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string
  /**
   * A plain string reveals word by word. Pass a node instead when a page needs
   * to decorate part of the title, and handle its own reveal.
   */
  title: string | React.ReactNode
  subtitle?: string
}) {
  return (
    <header className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 sm:pt-16">
      {eyebrow && (
        <Reveal>
          <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600">
            {eyebrow}
          </span>
        </Reveal>
      )}
      <h1 className="mt-3 font-display text-5xl font-bold tracking-[-0.03em] text-ink sm:text-6xl">
        {typeof title === 'string' ? <RevealWords text={title} /> : title}
      </h1>
      {subtitle && (
        <Reveal delay={0.15}>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft">{subtitle}</p>
        </Reveal>
      )}
    </header>
  )
}
