import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Fully static export -- no Node server needed. Deploys to Vercel, Netlify or
  // GitHub Pages straight from this repo. See node_modules/next/dist/docs/01-app/02-guides/static-exports.md
  output: 'export',

  // `output: 'export'` has no image optimisation server, so images are served as-is.
  images: { unoptimized: true },

  // Emit /shop/index.html rather than /shop.html so dumb static hosts resolve
  // directory-style URLs without extra rewrite rules.
  trailingSlash: true,
}

export default nextConfig
