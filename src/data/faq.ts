/**
 * Answers drawn from the Instagram bio and the Catlog store configuration
 * (turnaround, delivery timeline, refund policy, free application kit).
 */

export type Faq = { q: string; a: string }

export const FAQS: readonly Faq[] = [
  {
    q: "What's the difference between ready-made and custom?",
    a: 'Ready-made sets are already painted and sitting on the shelf — they ship as soon as your order is confirmed, in the size and shape listed on the product. Custom sets are painted for you from scratch, in any shape, length and design you like, and take 4 days.',
  },
  {
    q: 'How long does an order take?',
    a: 'Ready-made sets ship right away, with delivery around 2 days. Custom sets take 4 days to paint, plus delivery. If you need something for a specific date, tell us when you order.',
  },
  {
    q: 'Are they really reusable?',
    a: 'Yes. Remove them gently, clean the underside, and store them back in their case. Cared for properly a set comes out of the box again and again — that is the whole point of soft gel over acrylic.',
  },
  {
    q: 'How do I know my size?',
    a: 'Put a strip of tape over the widest part of each bare nail, mark the sides, and measure between the marks in millimetres. Match the number to our size chart, eg. a 10mm pinky is a size 7. Do all ten fingers, and if you fall between sizes, size up.',
  },
  {
    q: 'Can I have a name or a fully custom design?',
    a: 'Yes. We hand-letter names across accent nails, and we can work from any reference you send. Browse the custom designs for a starting point, or describe what you want on WhatsApp and we will quote it.',
  },
  {
    q: 'Can I get a ready-made design in a different shape?',
    a: 'Yes — any design can be made in any shape or length. A ready-made set comes as listed, but we can repaint that design to your shape and size as a custom order.',
  },
  {
    q: 'What comes with my set?',
    a: 'A free application kit with every set — your choice of a glue kit, a sticky tabs kit, or both if you are ordering several sets. Tell us which you would like when you order.',
  },
  {
    q: 'Where do you deliver, and how much is it?',
    a: 'Nationwide and international. Greater Accra is split into zones — Legon/Madina/Adenta, Dzorwulu/Weija/Spintex, Teshie/Osu/Accra Central, and Sakumono/Tema/Kasoa — with separate rates outside Greater Accra. Rates are confirmed when you order.',
  },
  {
    q: 'Do you accept returns?',
    a: 'No — every set is handmade, and custom sets are made to your measurements, so returns and refunds are not accepted. If you are unhappy with your order in any way, message us and we will make it right.',
  },
  {
    q: 'Do you sell wholesale?',
    a: 'Yes — we supply resellers. Message us on WhatsApp for bulk pricing and minimum order quantities.',
  },
]
