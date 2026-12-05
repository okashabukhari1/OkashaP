/* Shared "intro finished" signal.
   The site loader marks it done as its curtain starts to lift; page effects such as the
   scroll reveal wait for it, so nothing animates unseen behind the loader. */
let done = false
const waiting: Array<() => void> = []

export const introDone = (): Promise<void> =>
  done ? Promise.resolve() : new Promise(resolve => { waiting.push(resolve) })

export function markIntroDone() {
  if (done) return
  done = true
  waiting.splice(0).forEach(fn => fn())
}

export const prefersCalm = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
