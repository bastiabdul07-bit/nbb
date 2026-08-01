/**
 * Pulls the live catalogue from the Catlog storefront and regenerates
 * src/data/products.ts plus public/images/catalog/.
 *
 *   node scripts/fetch-catlog.mjs
 *
 * Run this whenever stock changes in Catlog — it is the source of truth for
 * products, prices and categories. Anything hand-edited in products.ts will be
 * overwritten, so make product changes in Catlog, not here.
 *
 * How the endpoint was found: the storefront is a Next.js app that calls
 * api.catlog.shop/items/public with nestjs-paginate style params. The exact
 * shape below (`filter[store]`, `per_page`, `separateFeaturedItems`) mirrors
 * what the storefront bundle issues. `per_page` is required — without it the
 * API returns `per_page: 0` and empty arrays while still reporting the total.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = join(HERE, '..')
const IMG_DIR = join(ROOT, 'public', 'images', 'catalog')
const OUT_TS = join(ROOT, 'src', 'data', 'products.ts')

const STORE_ID = '691c9925da94300007017a57'
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36'

/** Catlog category id -> our slug + display name. Order here is display order. */
const CATEGORIES = [
  { id: '6942d9ffa991cf00079d622b', key: 'ready-made-pressons', label: 'Ready-made Press-ons', emoji: '💅' },
  { id: '691c9de2da94300007017c1d', key: 'nail-care', label: 'Nail Care', emoji: '🧴' },
  { id: '691c9d38da94300007017bef', key: 'application-kit', label: 'Application Kit', emoji: '🧰' },
  { id: '693f22c168d3900007cb3580', key: 'jewellery', label: 'Jewellery', emoji: '✨' },
  { id: '6942e612a991cf00079d6a5b', key: 'gift-vouchers', label: 'Gift Vouchers', emoji: '🎁' },
]

/**
 * A GHS 1 placeholder the owner uses on Catlog to take custom orders through
 * their checkout. We handle custom requests via WhatsApp instead, so it would
 * only show up as a confusing 1-cedi product.
 */
const SKIP_NAMES = new Set(['custom order request'])

const clean = (s) => (s ?? '').replace(/\s+/g, ' ').trim()

function slugify(name) {
  return clean(name)
    .toLowerCase()
    .replace(/['"’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Ready-made listings encode the physical set's fixed specs in the description,
 * e.g. "MEDIUM SIZE, Medium length, almondetto shape. Magnetic champagne ...".
 * Each set is one physical object, so these are facts about it, not choices.
 */
function parseDescription(raw) {
  let text = clean(raw)

  // Drop the boilerplate sizing footnote — the site has a whole /sizing page.
  text = text.replace(/\*?\s*If you are unsure of your sizes[^*]*\*?/gi, '').trim()

  const specs = {}
  // Length can be multi-word ("extra short"), so match lazily rather than \w+.
  const full = text.match(
    /^([A-Za-z ]+?)\s+SIZE\s*,\s*([A-Za-z ]+?)\s+length\s*,\s*([A-Za-z' ]+?)\s+shape\s*\.?\s*/i
  )
  const sizeOnly = text.match(/^([A-Za-z ]+?)\s+SIZE\s*,\s*/i)

  if (full) {
    specs.size = titleCase(full[1])
    specs.length = titleCase(full[2])
    specs.shape = titleCase(full[3])
    text = text.slice(full[0].length).trim()
  } else if (sizeOnly) {
    specs.size = titleCase(sizeOnly[1])
    text = text.slice(sizeOnly[0].length).trim()
  }

  text = text.replace(/^[.,\s]+/, '').replace(/\s*\.\s*$/, '').trim()
  return { specs, description: text }
}

const titleCase = (s) =>
  clean(s)
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase())

/**
 * First sentence, for cards. A few listings carry only specs and no prose, so
 * fall back to describing the set from its specs rather than echoing its name.
 */
function toBlurb(description, specs, name) {
  const first = clean(description).split(/(?<=[.!?])\s+/)[0] ?? ''
  const fromSpecs = [specs.shape, specs.length && `${specs.length.toLowerCase()} length`]
    .filter(Boolean)
    .join(', ')
  const text = first || (fromSpecs ? `${fromSpecs} press-ons.` : name)
  return text.length > 120 ? `${text.slice(0, 117).trimEnd()}…` : text
}

async function fetchCategory(cat) {
  const url =
    `https://api.catlog.shop/items/public?filter%5Bstore%5D=${STORE_ID}` +
    `&filter%5Bcategory%5D=${cat.id}&page=1&per_page=200&separateFeaturedItems=false`
  const res = await fetch(url, { headers: { 'user-agent': UA } })
  if (!res.ok) throw new Error(`${cat.label}: HTTP ${res.status}`)
  const payload = await res.json()
  const items = payload.data.items
  return Array.isArray(items)
    ? items
    : [...(items.featured_items ?? []), ...(items.other_items ?? [])]
}

async function download(url, dest) {
  const res = await fetch(url, { headers: { 'user-agent': UA } })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  if (!(buf[0] === 0xff && buf[1] === 0xd8) && !(buf[0] === 0x89 && buf[1] === 0x50)) {
    throw new Error('not an image')
  }
  await writeFile(dest, buf)
  return buf.length
}

// ─────────────────────────────────────────────────────────────────────────────

await mkdir(IMG_DIR, { recursive: true })

const products = []
const usedSlugs = new Set()
let imageCount = 0
let imageBytes = 0

for (const cat of CATEGORIES) {
  const items = await fetchCategory(cat)
  console.log(`\n${cat.label} — ${items.length} items`)

  for (const item of items) {
    if (SKIP_NAMES.has(clean(item.name).toLowerCase())) {
      console.log(`  skip  ${clean(item.name)} (handled as a WhatsApp custom request)`)
      continue
    }

    // Two listings share the name "Classic French tips"; suffix the duplicate.
    let slug = slugify(item.name)
    if (usedSlugs.has(slug)) {
      let n = 2
      while (usedSlugs.has(`${slug}-${n}`)) n++
      slug = `${slug}-${n}`
    }
    usedSlugs.add(slug)

    const { specs, description } = parseDescription(item.description)

    const images = []
    for (const [i, src] of (item.images ?? []).entries()) {
      const file = `${slug}${i ? `-${i + 1}` : ''}.jpg`
      try {
        imageBytes += await download(src, join(IMG_DIR, file))
        images.push(`/images/catalog/${file}`)
        imageCount++
      } catch (err) {
        console.log(`  IMG FAIL ${file}: ${err.message}`)
      }
    }

    products.push({
      slug,
      name: clean(item.name),
      priceGhs: item.price,
      category: cat.key,
      images,
      description,
      blurb: toBlurb(description, specs, clean(item.name)),
      specs,
      available: item.available !== false,
      featured: Boolean(item.is_featured),
    })

    console.log(`  ok    GHS ${String(item.price).padStart(4)}  ${clean(item.name)}`)
  }
}

const ts = `/**
 * THE CATALOGUE — GENERATED FILE, DO NOT EDIT BY HAND.
 *
 * Regenerate with:  node scripts/fetch-catlog.mjs
 *
 * Source of truth is the Catlog storefront (nailed-by-b.catlog.shop): products,
 * prices, categories, descriptions and photos all come from there, so add or
 * change stock in Catlog and re-run the script.
 *
 * Everything here is READY-MADE — real stock that ships right away. The custom
 * sets shown under "Need inspiration?" are hand-curated separately in
 * src/data/inspiration.ts, because they are not purchasable stock.
 *
 * Last generated from ${products.length} live products.
 */

export const CATEGORIES = ${JSON.stringify(
  CATEGORIES.map(({ key, label, emoji }) => ({ key, label, emoji })),
  null,
  2
)} as const

export type CategoryKey = (typeof CATEGORIES)[number]['key']

export type ProductSpecs = {
  size?: string
  length?: string
  shape?: string
}

export type Product = {
  slug: string
  name: string
  priceGhs: number
  category: CategoryKey
  /** Local paths under public/. First image is the primary. */
  images: readonly string[]
  blurb: string
  description: string
  /**
   * Fixed attributes of this physical set, lifted from the Catlog description.
   * Ready-made sets are already made, so these describe it rather than offering
   * a choice — any design can be remade in another shape as a custom order.
   */
  specs: ProductSpecs
  available: boolean
  featured: boolean
}

export const PRODUCTS: readonly Product[] = ${JSON.stringify(products, null, 2)}

export function categoryLabel(key: CategoryKey): string {
  return CATEGORIES.find((c) => c.key === key)?.label ?? key
}

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug)
}

export function productsIn(key: CategoryKey): readonly Product[] {
  return PRODUCTS.filter((p) => p.category === key)
}

/** Primary image, with a safe fallback so a missing photo can't break a page. */
export function primaryImage(product: Product): string {
  return product.images[0] ?? '/images/catalog/placeholder.jpg'
}
`

await writeFile(OUT_TS, ts)

console.log(`\n${products.length} products -> src/data/products.ts`)
console.log(`${imageCount} images (${(imageBytes / 1024 / 1024).toFixed(1)} MB) -> public/images/catalog/`)
