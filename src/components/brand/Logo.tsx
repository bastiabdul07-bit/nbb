/**
 * The Nailed by B mark, rebuilt as vector.
 *
 * The only source available was a 150x150 Instagram avatar, which would be a
 * blurred mess at header size on a retina screen. The mark is simple enough to
 * redraw exactly: a black polish bottle with a tapered cap, "N / BY / B" stacked
 * in white on the body, over two soft blue blobs.
 *
 * Being vector also means the cap can lift on hover — see `animateCap`.
 */
export function LogoMark({
  className,
  animateCap = false,
}: {
  className?: string
  animateCap?: boolean
}) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Nailed by B">
      <title>Nailed by B</title>

      {/* The two blobs from the brand avatar. */}
      <ellipse cx="21" cy="19" rx="13" ry="11" fill="var(--color-blue-300)" opacity="0.9" />
      <ellipse cx="43" cy="45" rx="14" ry="12" fill="var(--color-blue-600)" opacity="0.9" />

      <g className={animateCap ? 'origin-[32px_14px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:rotate-[-6deg]' : undefined}>
        {/* Cap */}
        <rect x="27" y="6" width="10" height="13" rx="2" fill="var(--color-ink)" />
        {/* Neck */}
        <rect x="29.5" y="18" width="5" height="4" fill="var(--color-ink)" />
      </g>

      {/* Bottle body */}
      <rect x="20" y="21" width="24" height="34" rx="5" fill="var(--color-ink)" />

      <g fill="#ffffff" fontFamily="var(--font-display), sans-serif" textAnchor="middle">
        <text x="32" y="34" fontSize="11" fontWeight="700" letterSpacing="0.5">N</text>
        <text x="32" y="42" fontSize="5" fontWeight="500" letterSpacing="1">BY</text>
        <text x="32" y="51" fontSize="11" fontWeight="700" letterSpacing="0.5">B</text>
      </g>
    </svg>
  )
}

/** Mark plus wordmark, for the header and footer. */
export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={`group inline-flex items-center gap-2.5 ${className ?? ''}`}>
      <LogoMark className="h-9 w-9 shrink-0" animateCap />
      {!compact && (
        <span className="font-display text-[15px] font-bold uppercase leading-none tracking-[0.16em] text-ink">
          Nailed<span className="text-blue-600"> by </span>B
        </span>
      )}
    </span>
  )
}
