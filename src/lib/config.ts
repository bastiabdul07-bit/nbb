/**
 * Single source of truth for contact details and social links.
 * Nothing else in the app should hardcode a phone number or profile URL.
 */

/**
 * WhatsApp number in international format, digits only, no `+`.
 *
 * Resolved from the Linktree short link (bit.ly/3pfnmCE -> wa.me/message/VMFX7MEWXQFAK1)
 * which belongs to the "Nailed by B" WhatsApp Business account.
 *
 * NOTE: the `wa.me/message/<code>` short link cannot carry a pre-filled `?text=`,
 * which the whole ordering flow depends on -- so we use the underlying number instead.
 * >>> Confirm this is the correct ordering line before launch. <<<
 */
export const WHATSAPP_NUMBER = '233544880712'

/** Human-readable form for display in the UI. */
export const WHATSAPP_DISPLAY = '+233 54 488 0712'

export const SOCIALS = {
  instagram: 'https://www.instagram.com/nailedbyb.gh/',
  tiktok: 'https://www.tiktok.com/@nailedbyb.gh',
  threads: 'https://www.threads.net/@nailedbyb.gh',
  linktree: 'https://linktr.ee/NailedbyB.gh',
} as const

/** Used for canonical URLs, OG tags and JSON-LD. Update once the domain is live. */
export const SITE_URL = 'https://nailedbyb.gh'
