import type { Metadata } from 'next'
import { PageHeading } from '@/components/PageHeading'
import { CustomOrderForm } from '@/components/CustomOrderForm'
import { Inspiration } from '@/components/sections/Inspiration'
import { SITE } from '@/data/site'

export const metadata: Metadata = {
  title: 'Order a custom set',
  description:
    'Design your own press-on nails. Send your reference photos, shape, length and size to Nailed by B and we paint the set for you in 4 days.',
}

export default function CustomPage() {
  return (
    <>
      <PageHeading
        eyebrow="Custom"
        title="Bring your nail dreams to life"
        subtitle={`Send us the design you have in mind, whether that is a screenshot, a Pinterest save or just a description, and we paint it for you in ${SITE.turnaroundDays} days.`}
      />

      <div className="mt-14">
        <CustomOrderForm />
      </div>

      <Inspiration showCta={false} />
    </>
  )
}
