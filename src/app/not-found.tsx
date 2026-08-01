import Link from 'next/link'
import { LogoMark } from '@/components/brand/Logo'

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-xl place-items-center px-5 text-center">
      <div>
        <LogoMark className="mx-auto h-16 w-16" />
        <h1 className="mt-8 font-display text-4xl font-bold tracking-[-0.02em] text-ink">
          Nothing here
        </h1>
        <p className="mt-3 text-base text-ink-soft">
          That page doesn&apos;t exist — but the designs do.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex rounded-full bg-blue-600 px-7 py-4 font-display text-sm font-semibold text-white shadow-lg shadow-blue-600/25"
        >
          Browse the shop
        </Link>
      </div>
    </div>
  )
}
