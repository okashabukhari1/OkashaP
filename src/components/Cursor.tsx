import { useEffect, useRef } from 'react'

const HOT = 'a, button, [role="link"], [role="button"], summary, label, select, .pc-card, .tilt-row, .cx-card'
const TEXT = 'input, textarea, [contenteditable="true"]'

/** A small liquid-glass droplet that follows the pointer closely, with a sharp dot at the exact point.
 *  It swells over anything clickable, hands back the native caret over text fields,
 *  and only runs on devices with a real mouse. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const root = document.documentElement
    const r = ring.current!, d = dot.current!
    let x = 0, y = 0, rx = 0, ry = 0, raf = 0, last = 0, on = false, enabled = false
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const setState = (target: Element | null) => {
      const text = !!target?.closest?.(TEXT)
      r.classList.toggle('is-hot', !text && !!target?.closest?.(HOT))
      root.classList.toggle('cursor-text', text)
    }

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      // frame-rate independent follow: closes ~99% of the gap in ~0.18s
      const k = calm ? 1 : 1 - Math.exp(-dt * 26)
      rx += (x - rx) * k
      ry += (y - ry) * k
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      if (Math.abs(x - rx) > 0.1 || Math.abs(y - ry) > 0.1) raf = requestAnimationFrame(frame)
      else raf = 0
    }
    const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame) } }

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x = e.clientX; y = e.clientY
      if (!on) { on = true; rx = x; ry = y; root.classList.add('cursor-on') }
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`
      kick()
    }
    const over = (e: PointerEvent) => { if (e.pointerType === 'mouse') setState(e.target as Element) }
    // the page can scroll under a still mouse: re-check what is under it
    const scroll = () => { if (on) setState(document.elementFromPoint(x, y)) }
    const down = () => r.classList.add('is-down')
    const up = () => r.classList.remove('is-down')
    const out = (e: MouseEvent) => { if (!e.relatedTarget) { on = false; root.classList.remove('cursor-on') } }

    const enable = () => {
      if (enabled) return
      enabled = true
      root.classList.add('has-cursor')
      window.addEventListener('pointermove', move, { passive: true })
      document.addEventListener('pointerover', over, { passive: true })
      window.addEventListener('scroll', scroll, { passive: true })
      window.addEventListener('pointerdown', down)
      window.addEventListener('pointerup', up)
      document.addEventListener('mouseout', out)
    }
    const disable = () => {
      if (!enabled) return
      enabled = false
      on = false
      cancelAnimationFrame(raf); raf = 0
      root.classList.remove('has-cursor', 'cursor-on', 'cursor-text')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.removeEventListener('mouseout', out)
    }
    const sync = () => (mq.matches ? enable() : disable())
    sync()
    mq.addEventListener('change', sync)
    return () => { mq.removeEventListener('change', sync); disable() }
  }, [])

  return (
    <>
      <div className="lg-cursor" ref={ring} aria-hidden="true"><span /></div>
      <div className="lg-cursor-dot" ref={dot} aria-hidden="true" />
    </>
  )
}
