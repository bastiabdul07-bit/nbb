import type { MetadataRoute } from 'next'
import { PRODUCTS } from '@/data/products'
import { SITE_URL } from '@/lib/config'

const ROUTES = [
  '',
  '/shop',
  '/custom',
  '/sizing',
  '/how-to',
  '/policy',
  '/wholesale',
  '/reviews',
  '/about',
]

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...ROUTES.map((route) => ({
      url: `${SITE_URL}${route}`,
      changeFrequency: 'monthly' as const,
      priority: route === '' ? 1 : 0.8,
    })),
    ...PRODUCTS.map((p) => ({
      url: `${SITE_URL}/shop/${p.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
