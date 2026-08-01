/** Ghana cedis, rendered the same way everywhere. */
export function formatPrice(amount: number): string {
  return `GHS ${amount.toLocaleString('en-GH')}`
}
