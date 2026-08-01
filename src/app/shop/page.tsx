import type { Metadata } from 'next'
import { PageHeading } from '@/components/PageHeading'
import { ShopGrid } from '@/components/sections/ShopGrid'

export const metadata: Metadata = {
  title: 'Shop press-on nails',
  description:
    'Ready-made soft-gel press-on nail sets that ship right away, plus custom designs painted to order. Handmade in Ghana by Nailed by B.',
}

export default function ShopPage() {
  return (
    <>
      <PageHeading
        eyebrow="The shop"
        title="In stock now"
        subtitle="Everything here is ready-made and ships right away — press-on sets, nail care, application kits, jewellery and gift vouchers. Want something painted just for you? Start from the custom designs instead."
      />
      <ShopGrid />
    </>
  )
}
