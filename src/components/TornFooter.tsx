import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { featured } from '../data/projects'
import '../styles/footer.css'

const EMAIL = 'okashabukhari295@gmail.com'

const COLUMNS = [
  { title: 'Pages', links: [['Home', '/'], ['About', '/about'], ['Skills', '/skills'], ['Projects', '/projects'], ['Contact', '/contact']] },
  // same projects, same order as the home page's Recent projects
  { title: 'Work', links: featured.map(f => [f.name, `/projects/${f.id}`]) },
  { title: 'Connect', links: [
    ['GitHub', 'https://github.com/okashabukhari1'],
    ['Instagram', 'https://www.instagram.com/okasha_bukhari1/'],
    ['WhatsApp', 'https://wa.me/923272707981'],
    ['Download CV', '/Okasha-CV.pdf'],
  ] },
]
const SOCIAL = [
  { label: 'GitHub', href: 'https://github.com/okashabukhari1', icon: 'bi-github' },
  { label: 'Instagram', href: 'https://www.instagram.com/okasha_bukhari1/', icon: 'bi-instagram' },
  { label: 'WhatsApp', href: 'https://wa.me/923272707981', icon: 'bi-whatsapp' },
  { label: 'Email', href: `mailto:${EMAIL}`, icon: 'bi-envelope' },
]

/** seeded random numbers, so the tear has the same shape on every visit */
function seeded(seed: number) {
  return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646 }
}
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t: number) => 1 - Math.pow(1 - t, 3)

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(id) }, [])
  const t = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit', timeZone: 'Asia/Karachi' }).format(now)
  return <time className="tf-clock" dateTime={now.toISOString()} suppressHydrationWarning>{t}</time>
}

function FLink({ to, children }: { to: string; children: string }) {
  if (to.startsWith('/') && !to.endsWith('.pdf')) return <Link to={to}>{children}</Link>
  const ext = /^https?:/.test(to)
  return <a href={to} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...(to.endsWith('.pdf') ? { download: true } : {})}>{children}</a>
}

/**
 * Torn poster footer: an ember sheet holds the links and tools; its bottom has been ripped
 * away from a glossy pushpin, showing the name printed on the paper underneath.
 * The tear opens as the footer scrolls into view.
 */
export default function TornFooter() {
  const footer = useRef<HTMLElement>(null)
  const sheet = useRef<HTMLDivElement>(null)
  const shadow = useRef<SVGPathElement>(null)
  const rim = useRef<SVGPathElement>(null)
  const rimSoft = useRef<SVGPathElement>(null)
  const flaps = useRef<SVGGElement>(null)
  const pin = useRef<SVGGElement>(null)
  const svgs = useRef<SVGSVGElement[]>([])
  const [copied, setCopied] = useState(false)
  const [mail, setMail] = useState('')

  useEffect(() => {
    const f = footer.current!, s = sheet.current!
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, zone = 0, noise: number[] = [], raf = 0, lastP = -1

    const measure = () => {
      W = f.clientWidth
      H = s.offsetHeight
      zone = parseFloat(getComputedStyle(s).paddingBottom) || 260
      const r = seeded(7)
      const n = Math.max(2, Math.ceil(W / 9) + 1)
      noise = Array.from({ length: n }, (_, i) => (r() - 0.5) * 9 + Math.sin(i * 0.45 + 1.3) * 3 + Math.sin(i * 0.13) * 5)
      if (W < 2 || H < 2) return
      svgs.current.forEach(v => { v.setAttribute('viewBox', `0 0 ${W} ${H}`); v.style.height = H + 'px' })
      lastP = -1
      draw()
    }

    const progress = () => {
      if (calm) return 1
      const r = f.getBoundingClientRect()
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      return atEnd ? 1 : ease(clamp((window.innerHeight - r.top - 80) / (r.height * 0.8)))
    }

    const draw = () => {
      raf = 0
      // nothing to draw until the footer has a real size (first render, hidden tab, fonts loading)
      if (W < 2 || H < 2 || noise.length < 2) return
      const p = progress()
      if (Math.abs(p - lastP) < 0.002) return
      lastP = p
      const step = W / (noise.length - 1)
      const pts: [number, number][] = noise.map((nz, i) => {
        const x = i * step
        const shape = Math.pow(Math.sin(Math.PI * clamp(x / W)), 0.55)
        const y = H - zone * (0.08 + 0.9 * p * shape) + nz * (0.35 + 0.65 * p)
        return [x, y]
      })
      // the sheet keeps everything above the torn edge
      s.style.clipPath = `polygon(0 0, ${W}px 0, ${pts.slice().reverse().map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ')})`
      const edge = 'M' + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L')
      shadow.current!.setAttribute('d', `M0,0 L${W},0 L${pts.slice().reverse().map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L')} Z`)
      rim.current!.setAttribute('d', edge)
      rimSoft.current!.setAttribute('d', edge)

      // curled flaps hanging off the tear
      const flapAt = (t: number, dir: number, size: number) => {
        const i = Math.round(t * (pts.length - 1))
        const a = pts[Math.max(0, i - 3)], b = pts[Math.min(pts.length - 1, i + 3)]
        const k = clamp((p - 0.25) / 0.75)
        const tip: [number, number] = [(a[0] + b[0]) / 2 + dir * size * 0.7 * k, Math.max(a[1], b[1]) + size * k]
        const curl: [number, number] = [tip[0] - dir * size * 0.35 * k, tip[1] - size * 0.25 * k]
        return { a, b, tip, curl, k }
      }
      const fl = [flapAt(0.27, 1, 30), flapAt(0.73, -1, 24), flapAt(0.9, 1, 16)]
      const g = flaps.current!
      g.innerHTML = fl.map(({ a, b, tip, curl, k }) => `
        <path d="M${a[0]},${a[1]} Q${curl[0]},${curl[1] + 6} ${tip[0]},${tip[1]} Q${(b[0] + tip[0]) / 2},${(b[1] + tip[1]) / 2 - 4} ${b[0]},${b[1]} Z"
          fill="rgba(70,25,5,.28)" transform="translate(3 5)" filter="url(#tf-blur)" opacity="${k}"/>
        <path d="M${a[0]},${a[1]} Q${curl[0]},${curl[1] + 6} ${tip[0]},${tip[1]} Q${(b[0] + tip[0]) / 2},${(b[1] + tip[1]) / 2 - 4} ${b[0]},${b[1]} Z"
          fill="url(#tf-back)" stroke="#6a3a26" stroke-width="1" opacity="${k}"/>`).join('')

      // the pushpin, and the scrap of poster still caught under it
      const ci = Math.round((pts.length - 1) / 2)
      const px = pts[ci][0], py = pts[ci][1] + 34
      const k = clamp((p - 0.55) / 0.45)
      pin.current!.setAttribute('transform', `translate(${px} ${py}) scale(${0.6 + 0.4 * ease(k)})`)
      pin.current!.style.opacity = String(k)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(draw) }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(f)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.fonts?.ready.then(measure)
    return () => { ro.disconnect(); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL) } catch { /* the address is shown anyway */ }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  const send = (e: FormEvent) => {
    e.preventDefault()
    const body = `Hi Okasha,\n\nI'd like to talk about a project. You can reach me at ${mail}.\n`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(body)}`
  }
  const year = new Date().getFullYear()
  const svgRef = (i: number) => (el: SVGSVGElement | null) => { if (el) svgs.current[i] = el }

  return (
    <footer className="tf" ref={footer}>
      {/* the paper underneath, with the name printed on it */}
      <div className="tf-under" aria-hidden="true">
        <span className="tf-print">Okasha</span>
        <span className="tf-under-note tf-under-l">Karachi · 24.86° N, 67.00° E</span>
        <span className="tf-under-note tf-under-r">Full stack developer · est. 2025</span>
      </div>

      {/* the sheet's shadow on the paper below */}
      <svg className="tf-layer tf-shadow" ref={svgRef(0)} aria-hidden="true" preserveAspectRatio="none">
        <path ref={shadow} />
      </svg>

      {/* the poster sheet */}
      <div className="tf-sheet" ref={sheet}>
        <div className="tf-top">
          <div className="tf-brand">
            <span className="tf-mono" aria-hidden="true">O</span>
            <div>
              <p className="tf-name">Okasha Bukhari</p>
              <p className="tf-tag">Websites that perform. Code that connects.</p>
            </div>
          </div>
          <button type="button" className="tf-top-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top <i className="bi bi-arrow-up" aria-hidden="true"></i>
          </button>
        </div>

        <div className="tf-grid">
          <div className="tf-tools">
            <p className="tf-avail"><span className="tf-dot" aria-hidden="true"></span> I reply within 24 hours</p>
            <p className="tf-time"><i className="bi bi-clock" aria-hidden="true"></i> Karachi <Clock /></p>

            <button type="button" className="tf-copy" onClick={copy} aria-live="polite">
              <span>{EMAIL}</span>
              <i className={'bi ' + (copied ? 'bi-check2' : 'bi-copy')} aria-hidden="true"></i>
              <span className="sr-only">{copied ? 'Email address copied' : 'Copy email address'}</span>
            </button>

            <form className="tf-form" onSubmit={send}>
              <label htmlFor="tf-mail">Start a project — leave your email and your mail app opens a note to me.</label>
              <div className="tf-field">
                <input id="tf-mail" type="email" required placeholder="you@example.com" value={mail} onChange={e => setMail(e.target.value)} autoComplete="email" />
                <button type="submit" aria-label="Write to Okasha"><i className="bi bi-send" aria-hidden="true"></i></button>
              </div>
            </form>
          </div>

          <nav className="tf-cols" aria-label="Footer">
            {COLUMNS.map(c => (
              <div key={c.title}>
                <p className="tf-col-title">{c.title}</p>
                <ul>{c.links.map(([l, to]) => <li key={l}><FLink to={to}>{l}</FLink></li>)}</ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="tf-bottom">
          <div className="tf-social">
            {SOCIAL.map(s => (
              <a key={s.label} href={s.href} aria-label={s.label} {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <i className={'bi ' + s.icon} aria-hidden="true"></i>
              </a>
            ))}
          </div>
          <p className="tf-copy-line">© {year} Okasha Bukhari. All rights reserved.</p>
        </div>
      </div>

      {/* torn edge: fibre rim, curled flaps, pushpin */}
      <svg className="tf-layer tf-over" ref={svgRef(1)} aria-hidden="true" preserveAspectRatio="none">
        <defs>
          <filter id="tf-fibre" x="-5%" y="-50%" width="110%" height="200%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9 0.25" numOctaves="2" seed="3" />
            <feDisplacementMap in="SourceGraphic" scale="4" />
          </filter>
          <filter id="tf-blur"><feGaussianBlur stdDeviation="3" /></filter>
          <linearGradient id="tf-back" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5a3020" />
            <stop offset=".6" stopColor="#3a1a0e" />
            <stop offset="1" stopColor="#24100a" />
          </linearGradient>
          <radialGradient id="tf-pin" cx=".35" cy=".3" r=".75">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".18" stopColor="#ff9a5a" />
            <stop offset=".6" stopColor="#d9480f" />
            <stop offset="1" stopColor="#7a2406" />
          </radialGradient>
        </defs>
        <path ref={rimSoft} className="tf-rim-soft" />
        <path ref={rim} className="tf-rim" filter="url(#tf-fibre)" />
        <g ref={flaps} />
        <g ref={pin} className="tf-pin">
          <path d="M-20,-14 L-6,-22 L9,-19 L22,-9 L17,6 L23,17 L4,21 L-12,15 L-22,4 Z" fill="#1a0905" stroke="#4a2416" strokeWidth="1.2" filter="url(#tf-fibre)" />
          <ellipse cx="6" cy="8" rx="13" ry="6" fill="rgba(60,20,0,.35)" filter="url(#tf-blur)" />
          <circle r="12" fill="url(#tf-pin)" />
          <ellipse cx="-4" cy="-5" rx="4.5" ry="2.6" fill="rgba(255,255,255,.85)" transform="rotate(-30 -4 -5)" />
        </g>
      </svg>
    </footer>
  )
}
