/* Magnetic buttons: the button leans toward the pointer and springs back when it leaves.
   Uses the CSS `translate` property, so it never fights a button's own transform/hover lift. */
import { prefersCalm } from './intro'

const SELECTOR = '.btn-primary, .btn-ghost, .btn-white, .btn-line, [data-magnetic]'
const PULL_X = .28
const PULL_Y = .38

type State = { x: number; y: number; tx: number; ty: number; raf: number }

export function initMagnetic(): () => void {
  if (prefersCalm() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {}
  const states = new Map<HTMLElement, State>()

  const step = (el: HTMLElement, s: State) => {
    s.x += (s.tx - s.x) * .2
    s.y += (s.ty - s.y) * .2
    const settled = Math.abs(s.tx - s.x) < .05 && Math.abs(s.ty - s.y) < .05
    if (settled) { s.x = s.tx; s.y = s.ty }
    el.style.translate = s.x || s.y ? `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px` : ''
    if (settled) { s.raf = 0; if (!s.x && !s.y) states.delete(el); return }
    s.raf = requestAnimationFrame(() => step(el, s))
  }
  const aim = (el: HTMLElement, tx: number, ty: number) => {
    let s = states.get(el)
    if (!s) { s = { x: 0, y: 0, tx: 0, ty: 0, raf: 0 }; states.set(el, s) }
    s.tx = tx; s.ty = ty
    if (!s.raf) s.raf = requestAnimationFrame(() => step(el, s!))
  }

  const onMove = (e: PointerEvent) => {
    const el = (e.target as Element | null)?.closest?.<HTMLElement>(SELECTOR)
    states.forEach((_, other) => { if (other !== el) aim(other, 0, 0) })
    if (!el) return
    const r = el.getBoundingClientRect()
    aim(el, (e.clientX - (r.left + r.width / 2)) * PULL_X, (e.clientY - (r.top + r.height / 2)) * PULL_Y)
  }
  const onLeave = () => states.forEach((_, el) => aim(el, 0, 0))

  document.addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
  return () => {
    document.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('pointerleave', onLeave)
    states.forEach((s, el) => { cancelAnimationFrame(s.raf); el.style.translate = '' })
    states.clear()
  }
}
