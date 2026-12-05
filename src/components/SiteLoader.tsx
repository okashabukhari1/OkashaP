import { useEffect, useRef } from 'react'
import { markIntroDone, prefersCalm } from '../lib/intro'

const NAME = ['O', 'K', 'A', 'S', 'H', 'A']
const ROLL = ['designing interfaces', 'engineering clean code', 'launching ideas']

/** Hard ceiling, counted from navigation start: the loader always starts leaving by then. */
const MAX_MS = 1500
/** Shortest time on screen, so the name animation can register even when everything is cached. */
const MIN_MS = 900

const settled = (img: HTMLImageElement) =>
  img.complete ? Promise.resolve() : new Promise<void>(r => {
    img.addEventListener('load', () => r(), { once: true })
    img.addEventListener('error', () => r(), { once: true })
  })

/**
 * Intro loading screen. It is part of the prerendered HTML, so it covers the page from the first
 * paint, while the page itself is already in the HTML for search engines and screen readers.
 *
 * The counter shows real progress: web fonts plus every non-lazy image on the page (the hero
 * portrait, for one). It never waits past MAX_MS after navigation start; past that it jumps to
 * 100% and lifts. Then:
 *   data-leave  → letters slide out, the panel lifts away
 *   data-reveal → the page's own entrance animations start (paused until then)
 *   data-done   → the loader is hidden for good
 * A repeat load in the same tab runs about 3× faster.
 */
export default function SiteLoader() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersCalm()) {
      el.dataset.leave = el.dataset.reveal = el.dataset.done = ''
      markIntroDone()
      return
    }

    let seen = false
    try { seen = sessionStorage.getItem('intro-seen') === '1'; sessionStorage.setItem('intro-seen', '1') } catch { /* private mode */ }
    const speed = seen ? 3 : 1
    const maxMs = MAX_MS / speed
    const minMs = MIN_MS / speed
    if (seen) el.getAnimations({ subtree: true }).forEach(a => { a.playbackRate = speed })

    // no scrolling while the curtain is down (without hiding the scrollbar, so nothing jumps)
    const block = (e: Event) => e.preventDefault()
    window.addEventListener('wheel', block, { passive: false })
    window.addEventListener('touchmove', block, { passive: false })
    const unblock = () => {
      window.removeEventListener('wheel', block)
      window.removeEventListener('touchmove', block)
    }

    // what "loaded" means
    const tasks: Promise<unknown>[] = [
      document.fonts ? document.fonts.ready : Promise.resolve(),
      ...[...document.images].filter(img => img.loading !== 'lazy').map(settled),
    ]
    let finished = 0
    tasks.forEach(t => t.then(() => { finished++ }, () => { finished++ }))

    let cancelled = false
    let raf = 0
    let shown = 0
    const timers: number[] = []
    const paint = (p: number) => {
      el.style.setProperty('--sl-n', String(Math.round(p * 100)))
      el.style.setProperty('--sl-p', p.toFixed(3))
    }
    const leave = () => {
      paint(1)
      el.dataset.leave = ''
      if (seen) requestAnimationFrame(() => el.getAnimations({ subtree: true }).forEach(a => { a.playbackRate = speed }))
      timers.push(window.setTimeout(() => { el.dataset.reveal = ''; unblock(); markIntroDone() }, 300 / speed))
      timers.push(window.setTimeout(() => { el.dataset.done = '' }, 1150 / speed))
    }
    const tick = () => {
      if (cancelled) return
      const elapsed = performance.now() // since navigation start, so slow script loading counts too
      const real = tasks.length ? finished / tasks.length : 1
      // the time floor alone reaches 100% at the cap; real progress can only get there sooner
      const floor = Math.min(1, elapsed / maxMs)
      const target = real >= 1 ? Math.max(floor, Math.min(1, elapsed / minMs)) : Math.max(floor, real * .92)
      shown += (target - shown) * .22
      if (elapsed >= maxMs || (target >= 1 && shown > .985)) { leave(); return }
      paint(shown)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => { cancelled = true; cancelAnimationFrame(raf); timers.forEach(clearTimeout); unblock() }
  }, [])

  return (
    <div className="site-loader" ref={ref} aria-hidden="true" data-nosnippet>
      <div className="sl-layer sl-ember" />
      <div className="sl-layer sl-panel">
        <div className="sl-top">
          <span>Okasha Bukhari</span>
          <span className="sl-top-mid">Full Stack Developer</span>
          <span>Portfolio ©2026</span>
        </div>

        <div className="sl-center">
          <div className="sl-name">
            {NAME.map((c, i) => <span key={i} style={{ '--i': i } as React.CSSProperties}>{c}</span>)}
            <span className="sl-dot" style={{ '--i': NAME.length } as React.CSSProperties}>.</span>
          </div>
          <div className="sl-roll">
            <div className="sl-roll-track">{ROLL.map(w => <span key={w}>{w}</span>)}</div>
          </div>
        </div>

        <div className="sl-foot">
          <span className="sl-role">Loading assets</span>
          <span className="sl-num"><span className="sl-count" /><span className="sl-pct">%</span></span>
        </div>
        <div className="sl-bar"><i /></div>
      </div>
    </div>
  )
}
