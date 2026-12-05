import { useEffect, useRef } from 'react'
import { markIntroDone, prefersCalm } from '../lib/intro'

const NAME = ['O', 'K', 'A', 'S', 'H', 'A']
const ROLL = ['designing interfaces', 'engineering clean code', 'launching ideas']

/**
 * Intro loading screen. It is part of the prerendered HTML, so it covers the page from the
 * very first paint; the counter, letters and progress bar run in pure CSS. Once the counter
 * has finished (and fonts + the hero portrait are ready) the script lifts the curtain:
 *   data-leave  → letters slide out, the panel lifts away
 *   data-reveal → the page's own entrance animations start (they are paused until then)
 *   data-done   → the loader is hidden for good
 * A repeat load in the same tab plays it about 3× faster.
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
    if (seen) el.getAnimations({ subtree: true }).forEach(a => { a.playbackRate = speed })

    // no scrolling while the curtain is down (without hiding the scrollbar, so nothing jumps)
    const block = (e: Event) => e.preventDefault()
    window.addEventListener('wheel', block, { passive: false })
    window.addEventListener('touchmove', block, { passive: false })
    const unblock = () => {
      window.removeEventListener('wheel', block)
      window.removeEventListener('touchmove', block)
    }

    const count = el.querySelector('.sl-count')?.getAnimations()[0]
    const counted = count ? count.finished.then(() => {}, () => {}) : Promise.resolve()
    const img = document.querySelector<HTMLImageElement>('.hero-portrait')
    const imgReady = img && !img.complete
      ? new Promise<void>(r => { img.addEventListener('load', () => r(), { once: true }); img.addEventListener('error', () => r(), { once: true }) })
      : Promise.resolve()
    const fonts = document.fonts ? document.fonts.ready.then(() => {}) : Promise.resolve()
    const cap = new Promise<void>(r => window.setTimeout(r, 4000))

    let cancelled = false
    const timers: number[] = []
    Promise.race([Promise.all([counted, imgReady, fonts]), cap]).then(() => {
      if (cancelled) return
      el.dataset.leave = ''
      if (seen) requestAnimationFrame(() => el.getAnimations({ subtree: true }).forEach(a => { a.playbackRate = speed }))
      timers.push(window.setTimeout(() => { el.dataset.reveal = ''; unblock(); markIntroDone() }, 420 / speed))
      timers.push(window.setTimeout(() => { el.dataset.done = '' }, 1500 / speed))
    })
    return () => { cancelled = true; timers.forEach(clearTimeout); unblock() }
  }, [])

  return (
    <div className="site-loader" ref={ref} aria-hidden="true">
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
          <span className="sl-role">Karachi, Pakistan<br />Loading experience</span>
          <span className="sl-num"><span className="sl-count" /><span className="sl-pct">%</span></span>
        </div>
        <div className="sl-bar"><i /></div>
      </div>
    </div>
  )
}
