import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PRODUCTS, getProduct, primaryImage } from '@/data/products'
import { ProductDetail } from '@/components/ProductDetail'
import { SITE_URL } from '@/lib/config'

/** Every product is prerendered; anything else 404s (required by `output: 'export'`). */
export const dynamicParams = false

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }))
}

// Next 16: `params` is a Promise and must be awaited.
// See node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md
type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return {}

  return {
    title: product.name,
    description: product.blurb,
    openGraph: {
      title: `${product.name} · Nailed by B`,
      description: product.blurb,
      images: [{ url: primaryImage(product) }],
    },
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description || product.blurb,
    image: product.images.map((src) => `${SITE_URL}${src}`),
    brand: { '@type': 'Brand', name: 'Nailed by B' },
    offers: {
      '@type': 'Offer',
      price: product.priceGhs,
      priceCurrency: 'GHS',
      availability: product.available
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetail product={product} />
    </>
  )
}
