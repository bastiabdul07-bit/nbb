# Nailed by B

Website for [@nailedbyb.gh](https://www.instagram.com/nailedbyb.gh/) - handmade soft-gel
press-on nails, made in Accra since 2021.

The site is a **catalogue that hands orders to WhatsApp**. There is no checkout and no
payment - the bag becomes a single pre-written WhatsApp message. That matches how the
business already sells.

## Ready-made vs custom

The distinction the whole site turns on, and the reason there are two data files.

| | Ready-made - `src/data/products.ts` | Custom - `src/data/inspiration.ts` |
| --- | --- | --- |
| What it is | Real stock, already painted | Examples of past commissions |
| Source | **Generated from Catlog** | Hand-curated from Instagram |
| Turnaround | Ships right away (~2 days delivery) | 4 days to paint |
| Price | Exact | Quoted per request |
| Action | Add to bag → order message | "Request this design" → WhatsApp |
| Where | `/shop`, "In stock, ships right away" on `/` | "Need inspiration?" rail on `/`, gallery |

Custom designs **cannot be added to the bag** - they aren't stock, so the bag and its order
message stay purely ready-made. Their CTA calls `formatCustomRequest()`, which opens WhatsApp
with the design named and any shape/name choices filled in. A richer custom ordering flow
can replace that later without touching the bag.

**Shape is never a category.** Any design can be made in any shape, so shape is an ordering
choice (`src/data/options.ts`), not a way to file the catalogue. Ready-made sets are single
physical objects, so their fixed shape/length/size show as *specs* on the product instead.

## The catalogue is generated

`src/data/products.ts` is a **generated file - do not edit it by hand.** Catlog is the source
of truth for products, prices, categories, descriptions and photos.

```bash
node scripts/fetch-catlog.mjs   # re-pull all products + images from Catlog
```

Add or change stock in Catlog, re-run the script, rebuild. It writes `src/data/products.ts`
and downloads every photo into `public/images/catalog/`.

The five categories are Nailed by B's own, straight from the store: **Ready-made Press-ons,
Nail Care, Application Kit, Jewellery, Gift Vouchers**.

> The script documents how the endpoint was found (the storefront calls
> `api.catlog.shop/items/public` with nestjs-paginate params). The one non-obvious part:
> `per_page` is required - without it the API returns `per_page: 0` and empty arrays while
> still reporting the correct total.

One Catlog listing is deliberately skipped: a GHS 1 "Custom Order Request" placeholder the
owner uses to take custom orders through Catlog's checkout. Here that job is done properly by
the WhatsApp custom-request flow.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export into out/
npx serve out    # preview the real build
```

Next.js 16 (App Router) · React 19 · Tailwind v4 · Motion · Lenis.
`output: 'export'` - the build is pure static files, deployable to Vercel, Netlify or
GitHub Pages with no server.

---

## ⚠ Before this goes live

Prices, products, categories, delivery zones, the refund policy, opening hours and the
sizing chart are all **real**, taken from Catlog. What's left:

| What | Where | Notes |
| --- | --- | --- |
| Live domain | `src/lib/config.ts` → `SITE_URL` | Currently a placeholder; canonical URLs, the sitemap and link previews depend on it |
| Delivery rates | `src/app/policy/page.tsx` | Catlog lists the five zones but publishes no prices - the site says "confirmed when you order". Add figures if you'd rather show them |
| Wholesale terms | `src/app/wholesale/page.tsx` | Still `PLACEHOLDER` - minimum order, pricing tiers, lead time |
| Apply / remove / care steps | `src/app/how-to/page.tsx` | Still `PLACEHOLDER` - the real wording is in the How To and Nail Care highlights |
| WhatsApp number | `src/lib/config.ts` | `+233 54 488 0712` - matches the number configured in Catlog, but worth one last check |

**Reviews are intentionally empty.** `src/data/reviews.ts` ships with no entries rather than
invented testimonials (Catlog has none configured either). Copy the real ones out of the
Reviews highlight and the reviews sections on `/` and `/reviews` appear automatically.

---

## How it's put together

### Ordering - `src/lib/whatsapp.ts`

Every WhatsApp link on the site is built here. Nothing else constructs a `wa.me` URL.

- `buildWhatsAppUrl(message)` - encodes against the number in `src/lib/config.ts`
- `formatOrderMessage(items, note)` - turns the bag into a readable order

The bag (`src/components/bag/BagProvider.tsx`) is a React context persisted to
`localStorage`. It is **not** a cart: it holds no payment state and its only job is composing
that message. The same design in two shapes counts as two lines.

### Content

Plain typed TS files in `src/data/` - `products`, `site`, `faq`, `reviews`. No CMS. Editing a
price means editing one number in one file; the shop, product pages, bag, WhatsApp message
and JSON-LD all follow.

### Images

Source photos came from the public Instagram profile via `scripts/fetch-ig.mjs`, which reads
the captured signed URLs in `scripts/ig-urls.json` and writes to `assets-raw/`. **Those URLs
have since expired** - the downloaded files are the artefact, not the list. The originals are
only 360–640px, so product shots are displayed as circular crops with soft shadows
(`.product-orb`) rather than large rectangles, which is also the reference design's treatment.

The logo is redrawn as inline SVG in `src/components/brand/Logo.tsx`, because the only
available source was a 150px avatar. It stays sharp at any size and the cap lifts on hover.

**If you can export the original photos off the phone, do** - quality improves everywhere and
the hero could then use proper background-removed cut-outs.

### Motion

Design reference: [Foodly by Achraf El Gassab](https://www.behance.net/gallery/109550375/foodly-food-web-page),
re-skinned to the brand's blues.

Shared primitives live in `src/components/motion/`:

- `MeshBackground` - the drifting blue gradient wash the whole site sits on
- `Reveal` / `RevealWords` - the one scroll-reveal and word-mask headline used everywhere
- `Cursor`, `MagneticButton` - desktop pointer effects
- `SmoothScroll` (Lenis), `ScrollProgress`, `Marquee`, `CountUp`
- `useReducedMotion` / `useFinePointer` - `useSyncExternalStore` wrappers around matchMedia

**Every animation checks `useReducedMotion()`** and collapses to a fade; `globals.css` has a
global `prefers-reduced-motion` backstop too. Pointer-only effects are additionally gated
behind `useFinePointer()`, so phones never run the cursor, tilt or pointer-parallax.

---

## Deploying

`npm run build` produces `out/`. Point any static host at it.

For GitHub Pages from this repo, publish `out/` - `trailingSlash: true` is already set so
directory-style URLs resolve without rewrite rules.

Set `SITE_URL` in `src/lib/config.ts` to the real domain first, or canonical URLs, the
sitemap and link previews will point at the placeholder.

## Not built (deliberately)

No payments, accounts, admin or order database. If on-site payment is ever wanted, Paystack
or Hubtel is the Ghana-appropriate route - but that means dropping `output: 'export'` for a
server runtime, which is a real architectural decision rather than a bolt-on.
