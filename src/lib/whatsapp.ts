import { WHATSAPP_NUMBER } from './config'
import { formatPrice } from './format'
import type { Length, Shape, Size } from '@/data/options'

export type BagItem = {
  key: string
  slug: string
  name: string
  priceGhs: number
  image: string
  qty: number
}

/**
 * The ONE place a wa.me URL is built. Everything that opens WhatsApp goes through here.
 */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

/**
 * Turns the bag into a message the owner can read and act on without asking
 * follow-up questions. The trailing blanks are deliberate: they prompt the
 * customer to fill in the two things we never collect on-site.
 *
 * Only ready-made stock reaches this - custom sets are quoted, not bought.
 */
export function formatOrderMessage(items: BagItem[], note?: string): string {
  if (items.length === 0) {
    return "Hi Nailed by B! I'd like to place an order."
  }

  const lines = items.map((item, i) => {
    const qty = item.qty > 1 ? ` ×${item.qty}` : ''
    return `${i + 1}. ${item.name}${qty} - ${formatPrice(item.priceGhs * item.qty)}`
  })

  const total = items.reduce((sum, item) => sum + item.priceGhs * item.qty, 0)

  return [
    "Hi Nailed by B! I'd like to order:",
    '',
    ...lines,
    '',
    `Total: ${formatPrice(total)}`,
    ...(note ? ['', `Note: ${note}`] : []),
    '',
    'Name:',
    'Delivery area:',
  ].join('\n')
}

/** Single-product shortcut used by the "Order just this" button. */
export function formatSingleItemMessage(item: BagItem): string {
  return formatOrderMessage([item])
}

/**
 * Custom sets aren't bought off the shelf - they're requested, quoted and painted.
 * Until the custom ordering flow is built, "Request this design" opens WhatsApp
 * with the design named and the customer's choices carried across.
 */
export function formatCustomRequest(opts: {
  design?: string
  shape?: Shape
  length?: Length
  size?: Size
  customName?: string
  idea?: string
  neededBy?: string
  /**
   * How many reference photos the customer picked. They can't be attached to a
   * wa.me link, so the message tells the owner to expect them in the chat.
   */
  referenceCount?: number
}): string {
  const opener = opts.design
    ? `Hi Nailed by B! I'd like to request the "${opts.design}" design as a custom set.`
    : `Hi Nailed by B! I'd like to order a custom set.`

  const details = [
    opts.shape && `Shape: ${opts.shape}`,
    opts.length && `Length: ${opts.length}`,
    opts.size && `Size: ${opts.size}`,
    opts.customName && `Name on order package: ${opts.customName}`,
    opts.neededBy && `Needed by: ${opts.neededBy}`,
  ].filter(Boolean)

  return [
    opener,
    ...(opts.idea ? ['', `What I'm after: ${opts.idea}`] : []),
    ...(details.length ? ['', ...details] : []),
    ...(opts.referenceCount
      ? [
          '',
          `Sending ${opts.referenceCount} reference photo${opts.referenceCount > 1 ? 's' : ''} right after this.`,
        ]
      : []),
    '',
    'Could you let me know the price and turnaround?',
  ].join('\n')
}

/** Wholesale and general enquiries get their own tagged openers. */
export const ENQUIRY_MESSAGES = {
  general: 'Hi Nailed by B! I have a question about your press-ons.',
  wholesale: "Hi Nailed by B! I'm interested in wholesale / reseller pricing.",
  sizing: 'Hi Nailed by B! I need help working out my nail sizes.',
  custom: "Hi Nailed by B! I'd like to talk about a custom set.",
} as const
