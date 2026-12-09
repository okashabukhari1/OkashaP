/** Rough check for machines that struggle with the heavier effects:
 *  few CPU cores, little memory, or the user asked to save data. */
export function lowPower(): boolean {
  if (typeof navigator === 'undefined') return false
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  if (nav.connection?.saveData) return true
  if (nav.deviceMemory !== undefined && nav.deviceMemory <= 4) return true
  return (nav.hardwareConcurrency || 8) <= 4
}

/** True while the page is being scrolled, and for a short moment after. */
let scrollingUntil = 0
if (typeof window !== 'undefined') {
  window.addEventListener('scroll', () => { scrollingUntil = performance.now() + 180 }, { passive: true })
}
export const isScrolling = () => performance.now() < scrollingUntil
