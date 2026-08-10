'use client'

import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import {
  LENGTHS,
  SHAPES,
  SIZES,
  lengthsFor,
  nearestLength,
  type Length,
  type Shape,
  type Size,
} from '@/data/options'
import { NailShapePreview, ShapeSelector } from './NailShapeMorph'
import { Magnetic } from './motion/MagneticButton'
import { WhatsAppIcon } from './icons'
import { buildWhatsAppUrl, formatCustomRequest } from '@/lib/whatsapp'
import { SPRING } from '@/lib/motion'
import { SITE } from '@/data/site'

const MAX_REFERENCES = 6

type Reference = { id: string; name: string; url: string }

/**
 * The custom brief.
 *
 * Reference photos are previewed locally and never uploaded - this site is a
 * static export with no backend, and a wa.me link cannot carry attachments
 * either. So the flow is honest about it: pick your references here, the
 * message tells B how many are coming, and you attach them in the chat that
 * opens. Nothing is silently dropped and no file leaves the device.
 */
export function CustomOrderForm() {
  const [refs, setRefs] = useState<Reference[]>([])
  const [shape, setShape] = useState<Shape>('Almond')
  const [length, setLength] = useState<Length>('Medium')
  const [size, setSize] = useState<Size>('M')
  const [idea, setIdea] = useState('')
  const [customName, setCustomName] = useState('')
  const [neededBy, setNeededBy] = useState('')
  const [sent, setSent] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)

  const allowedLengths = lengthsFor(shape)

  /**
   * Changing shape can invalidate the chosen length - Stiletto doesn't come
   * Short. Nudge to the closest available length rather than leaving an
   * impossible pair selected. Done here rather than in an effect so there's no
   * frame where the form shows a combination that can't be made.
   */
  function chooseShape(next: Shape) {
    setShape(next)
    setLength((current) => nearestLength(current, next))
  }

  // Object URLs are a leak if they outlive the component.
  useEffect(() => {
    return () => refs.forEach((r) => URL.revokeObjectURL(r.url))
    // Intentionally cleanup-only on unmount; per-file revocation happens in remove().
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function addFiles(list: FileList | null) {
    if (!list) return
    const room = MAX_REFERENCES - refs.length
    const picked = Array.from(list)
      .filter((f) => f.type.startsWith('image/'))
      .slice(0, room)

    setRefs((prev) => [
      ...prev,
      ...picked.map((f) => ({
        id: `${f.name}-${f.size}-${f.lastModified}`,
        name: f.name,
        url: URL.createObjectURL(f),
      })),
    ])
    // Allow re-picking the same file after removing it.
    if (fileInput.current) fileInput.current.value = ''
  }

  function remove(id: string) {
    setRefs((prev) => {
      const gone = prev.find((r) => r.id === id)
      if (gone) URL.revokeObjectURL(gone.url)
      return prev.filter((r) => r.id !== id)
    })
  }

  const message = formatCustomRequest({
    shape,
    length,
    size,
    idea: idea.trim() || undefined,
    customName: customName.trim() || undefined,
    neededBy: neededBy.trim() || undefined,
    referenceCount: refs.length || undefined,
  })

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start">
        {/* ── The brief ───────────────────────────────────────────────── */}
        <div className="glass rounded-[2rem] p-7 sm:p-10">
          <Field
            label="Your inspo"
            hint={`Up to ${MAX_REFERENCES} photos`}
            help="Screenshots, Pinterest saves, a photo of a set you loved. Anything works. You'll attach them in WhatsApp; nothing is uploaded from this page."
          >
            <div className="mt-3">
              <input
                ref={fileInput}
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => addFiles(e.target.files)}
                className="sr-only"
                id="reference-upload"
              />
              <label
                htmlFor="reference-upload"
                data-cursor="hide"
                className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-ink/15 bg-white/50 px-6 py-9 text-center transition hover:border-blue-600/50 hover:bg-white/80 ${
                  refs.length >= MAX_REFERENCES ? 'pointer-events-none opacity-40' : ''
                }`}
              >
                <svg viewBox="0 0 24 24" className="h-7 w-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M12 16V4M7 9l5-5 5 5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" strokeLinecap="round" />
                </svg>
                <span className="mt-2.5 font-display text-sm font-semibold text-ink">
                  {refs.length >= MAX_REFERENCES ? 'Maximum reached' : 'Choose your reference photos'}
                </span>
                <span className="mt-1 text-xs text-ink-soft">
                  {refs.length ? `${refs.length} of ${MAX_REFERENCES} selected` : 'PNG, JPG or HEIC'}
                </span>
              </label>

              <AnimatePresence>
                {refs.length > 0 && (
                  <motion.ul
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4"
                  >
                    <AnimatePresence initial={false}>
                      {refs.map((r) => (
                        <motion.li
                          key={r.id}
                          layout
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={SPRING}
                          className="group relative aspect-square overflow-hidden rounded-xl"
                        >
                          {/* Local blob URL, so next/image optimisation is irrelevant here. */}
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={r.url} alt={r.name} className="h-full w-full object-cover" />
                          <button
                            onClick={() => remove(r.id)}
                            aria-label={`Remove ${r.name}`}
                            data-cursor="hide"
                            className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-ink/70 text-white opacity-0 transition group-hover:opacity-100 focus:opacity-100"
                          >
                            <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4">
                              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                            </svg>
                          </button>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </Field>

          <Field label="Additional descriptions" hint="Optional" className="mt-9">
            <textarea
              value={idea}
              onChange={(e) => setIdea(e.target.value.slice(0, 400))}
              rows={3}
              placeholder="Chrome finish, navy and gold, a couple of accent nails with crystals…"
              className="mt-2 w-full resize-none rounded-2xl border border-ink/12 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-600/15"
            />
          </Field>

          <Field label="Shape" className="mt-9">
            <div className="mt-2">
              <ShapeSelector shapes={SHAPES} value={shape} onChange={chooseShape} layoutId="custom-shape" />
            </div>
          </Field>

          <Field
            label="Length"
            hint={allowedLengths.length < LENGTHS.length ? `${shape}: ${allowedLengths.join(', ')}` : undefined}
            className="mt-7"
          >
            <div className="mt-2">
              <Segmented
                options={LENGTHS}
                value={length}
                onChange={setLength}
                layoutId="custom-length"
                unavailable={(l) => !allowedLengths.includes(l)}
              />
            </div>
          </Field>

          <Field
            label="Size"
            hint={
              <Link href="/sizing" className="text-blue-600 underline underline-offset-2">
                Find your size
              </Link>
            }
            className="mt-7"
          >
            <div className="mt-2">
              <Segmented options={SIZES} value={size} onChange={setSize} layoutId="custom-size" />
            </div>
          </Field>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <Field label="Name on order package" hint="Optional">
              <input
                value={customName}
                onChange={(e) => setCustomName(e.target.value.slice(0, 12))}
                maxLength={12}
                placeholder="Baaba"
                className="mt-2 w-full rounded-2xl border border-ink/12 bg-white px-4 py-3 font-display text-sm outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-600/15"
              />
            </Field>
            <Field label="Needed by" hint="Optional">
              <input
                value={neededBy}
                onChange={(e) => setNeededBy(e.target.value.slice(0, 40))}
                placeholder="e.g. Friday the 14th"
                className="mt-2 w-full rounded-2xl border border-ink/12 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-600/15"
              />
            </Field>
          </div>
        </div>

        {/* ── Preview + send ──────────────────────────────────────────── */}
        <div className="lg:sticky lg:top-28">
          <div className="glass rounded-[2rem] p-7 sm:p-9">
            <div className="flex items-center gap-5">
              <div className="relative shrink-0">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-300/50 to-blue-600/30 blur-2xl" />
                {/* 2:3 to match VIEW_BOX, or a long tip letterboxes. */}
                <NailShapePreview shape={shape} length={length} className="relative h-36 w-24 drop-shadow-xl" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-lg font-bold text-ink">Your set</p>
                <p className="mt-1 text-sm text-ink-soft">
                  {shape} · {length} · Size {size}
                </p>
                {customName.trim() && (
                  <p className="mt-1 text-sm text-blue-600">&ldquo;{customName.trim()}&rdquo;</p>
                )}
                <p className="mt-1 text-sm text-ink-soft">
                  {refs.length
                    ? `${refs.length} reference photo${refs.length > 1 ? 's' : ''}`
                    : 'No references yet'}
                </p>
              </div>
            </div>

            <div className="mt-7 rounded-2xl bg-ink/4 p-4">
              <p className="font-display text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                What gets sent
              </p>
              <pre className="mt-2 whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-ink-soft">
                {message}
              </pre>
            </div>

            <div className="mt-6">
              <Magnetic>
                <a
                  href={buildWhatsAppUrl(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSent(true)}
                  data-cursor="hide"
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 py-4 font-display text-sm font-semibold text-white shadow-lg shadow-[#25D366]/25"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Send my brief
                </a>
              </Magnetic>
            </div>

            <AnimatePresence>
              {sent && refs.length > 0 && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 rounded-2xl bg-blue-600/10 px-4 py-3 text-xs leading-relaxed text-blue-700"
                >
                  WhatsApp is open. Now attach your {refs.length} photo
                  {refs.length > 1 ? 's' : ''} in the chat. They&apos;re still on your device;
                  this page never uploaded them.
                </motion.p>
              )}
            </AnimatePresence>

            <p className="mt-4 text-center text-xs leading-relaxed text-ink-soft">
              Custom sets take {SITE.turnaroundDays} days to paint. We confirm the price
              before anything is made.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({
  label,
  hint,
  help,
  className,
  children,
}: {
  label: string
  hint?: React.ReactNode
  help?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-display text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">
          {label}
        </span>
        {hint && <span className="text-xs text-ink-soft/70">{hint}</span>}
      </div>
      {help && <p className="mt-1.5 text-xs leading-relaxed text-ink-soft/80">{help}</p>}
      {children}
    </div>
  )
}

function Segmented<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  unavailable,
}: {
  options: readonly T[]
  value: T
  onChange: (v: T) => void
  layoutId: string
  /** Rendered but not selectable - shown greyed so the full range stays visible. */
  unavailable?: (opt: T) => boolean
}) {
  return (
    <div className="inline-flex flex-wrap gap-1 rounded-full border border-ink/10 bg-white/60 p-1">
      {options.map((opt) => {
        const off = unavailable?.(opt) ?? false
        return (
          <button
            key={opt}
            onClick={() => !off && onChange(opt)}
            disabled={off}
            data-cursor="hide"
            aria-pressed={value === opt}
            className={`relative rounded-full px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
              off ? 'cursor-not-allowed opacity-35' : ''
            }`}
          >
            {value === opt && (
              <motion.span layoutId={layoutId} transition={SPRING} className="absolute inset-0 rounded-full bg-ink" />
            )}
            <span className={`relative ${value === opt ? 'text-white' : 'text-ink-soft'}`}>{opt}</span>
          </button>
        )
      })}
    </div>
  )
}
