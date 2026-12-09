/* Page behaviours ported from the old shared.js.
   Each init function takes the page's root element and returns a cleanup,
   so they can run inside a React effect and undo themselves on route change. */
import data from '../data/projects.json'
import { introDone } from './intro'

type Cleanup = () => void

export const liveProjectCount = data.projects.filter(p =>
  ['live', 'completed'].includes(p.status.toLowerCase())).length

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ── reveal on scroll ──────────────────────────────────────────────── */
export function initReveal(root: HTMLElement): Cleanup {
  let io: IntersectionObserver | null = null
  let dead = false
  // wait for the intro loader to lift, so the first reveals are actually seen
  introDone().then(() => {
    if (dead) return
    const obs = io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) }
      })
    }, { threshold: .1, rootMargin: '0px 0px -40px 0px' })
    root.querySelectorAll('.reveal, .fade-in').forEach(el => obs.observe(el))
  })
  return () => { dead = true; io?.disconnect() }
}

/* ── counters (data-count, data-count-source = live projects) ─────── */
export function initCounters(root: HTMLElement): Cleanup {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const el = e.target as HTMLElement
      if (!e.isIntersecting || el.dataset.done) return
      el.dataset.done = '1'
      io.unobserve(el)
      const target = el.dataset.countSource ? liveProjectCount : Number(el.dataset.count)
      const suf = el.dataset.suffix || ''
      const t0 = performance.now(), dur = 1400
      const tick = (now: number) => {
        const p = Math.min((now - t0) / dur, 1)
        el.textContent = Math.floor((1 - Math.pow(1 - p, 4)) * target) + suf
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
  }, { threshold: .5 })
  root.querySelectorAll<HTMLElement>('[data-count]').forEach(el => {
    if (el.dataset.countSource) el.textContent = liveProjectCount + (el.dataset.suffix || '')
    io.observe(el)
  })
  return () => io.disconnect()
}

/* ── skill / learning bars fill when seen ──────────────────────────── */
export function initBars(root: HTMLElement): Cleanup {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return
      e.target.querySelectorAll<HTMLElement>('[data-w]').forEach(b => { b.style.width = b.dataset.w + '%' })
      io.unobserve(e.target)
    })
  }, { threshold: .2 })
  root.querySelectorAll('.skills-animate, .learning-grid').forEach(el => io.observe(el))
  return () => io.disconnect()
}

/* ── circle-expand cards ───────────────────────────────────────────── */
export function initCxCards(root: HTMLElement): Cleanup {
  const offs: Cleanup[] = []
  root.querySelectorAll<HTMLElement>('.cx-card').forEach(card => {
    const size = () => {
      const blob = card.querySelector<HTMLElement>('.cx-blob')
      if (!blob) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--cx-scale', ((Math.hypot(r.width, r.height) * 2.1) / (blob.offsetWidth || 44)).toFixed(2))
    }
    size()
    card.addEventListener('pointerenter', size)
    offs.push(() => card.removeEventListener('pointerenter', size))
  })
  return () => offs.forEach(f => f())
}

/* ── tilt preview rows (home) ──────────────────────────────────────── */
export function initTiltRows(root: HTMLElement): Cleanup {
  const offs: Cleanup[] = []
  root.querySelectorAll<HTMLElement>('.tilt-row').forEach(row => {
    let lastX: number | null = null, raf = 0
    const move = (e: PointerEvent) => {
      const r = row.getBoundingClientRect()
      const x = Math.min(Math.max(e.clientX - r.left, r.width * .6), r.width * .8)
      const v = lastX === null ? 0 : e.clientX - lastX
      lastX = e.clientX
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        row.style.setProperty('--px', x + 'px')
        row.style.setProperty('--tilt', Math.max(-8, Math.min(8, v * .6)).toFixed(1) + 'deg')
      })
    }
    const leave = () => { lastX = null; row.style.setProperty('--tilt', '0deg') }
    row.addEventListener('pointermove', move)
    row.addEventListener('pointerleave', leave)
    offs.push(() => { row.removeEventListener('pointermove', move); row.removeEventListener('pointerleave', leave) })
  })
  return () => offs.forEach(f => f())
}

/* ── scroll-drawn journey line ─────────────────────────────────────────
   <div data-draw-track data-draw-nodes=".sel" data-draw-mode="v|h" data-draw-amp="24">
   An SVG path runs through every node and draws itself as you scroll. */
const NS = 'http://www.w3.org/2000/svg'
type Track = {
  root: HTMLElement; svg: SVGSVGElement; base: SVGPathElement; line: SVGPathElement; measure: SVGPathElement
  head: SVGCircleElement; sel: string; mode: string; nodes: HTMLElement[]; ok: boolean; vert: boolean
  len: number; stops: number[]
  range?: [number, number]; rangeAt?: number; lastP?: number
}

function svgEl<K extends keyof SVGElementTagNameMap>(name: K, attrs: Record<string, string | number>) {
  const n = document.createElementNS(NS, name)
  for (const k in attrs) n.setAttribute(k, String(attrs[k]))
  return n
}

function buildTrack(t: Track) {
  const box = t.root.getBoundingClientRect()
  const nodes = [...t.root.querySelectorAll<HTMLElement>(t.sel)].filter(n => n.offsetParent !== null)
  t.svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`)
  t.svg.setAttribute('width', String(box.width))
  t.svg.setAttribute('height', String(box.height))
  t.nodes = nodes
  if (nodes.length < 2) { t.ok = false; t.svg.style.display = 'none'; return }
  t.ok = true; t.svg.style.display = ''
  const pts = nodes.map(n => {
    const r = n.getBoundingClientRect()
    return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 }
  })
  const dx = Math.abs(pts[pts.length - 1].x - pts[0].x), dy = Math.abs(pts[pts.length - 1].y - pts[0].y)
  t.vert = t.mode !== 'h' || dy > dx
  const amp = parseFloat(t.root.dataset.drawAmp || '24') * (window.innerWidth < 900 ? .45 : 1)
  let d = `M ${pts[0].x} ${pts[0].y}`
  const stops = [0]
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], s = i % 2 ? 1 : -1
    if (!t.vert) {
      const mx = (b.x - a.x) / 2
      d += ` C ${a.x + mx} ${a.y - amp * s}, ${b.x - mx} ${b.y + amp * s}, ${b.x} ${b.y}`
    } else {
      const my = (b.y - a.y) / 2
      d += ` C ${a.x + amp * s} ${a.y + my}, ${b.x - amp * s} ${b.y - my}, ${b.x} ${b.y}`
    }
    t.measure.setAttribute('d', d)
    stops.push(t.measure.getTotalLength())
  }
  t.base.setAttribute('d', d)
  t.line.setAttribute('d', d)
  t.len = stops[stops.length - 1]
  t.stops = stops
  t.line.style.strokeDasharray = String(t.len)
  t.range = undefined; t.lastP = undefined
  updateTrack(t)
}

function trackRange(t: Track) {
  const vh = window.innerHeight, y = window.scrollY
  const top = t.root.getBoundingClientRect().top + y
  const n = t.nodes
  let start: number, end: number
  if (t.vert) {
    start = n[0].getBoundingClientRect().top + y - vh * .65
    end = n[n.length - 1].getBoundingClientRect().top + y - vh * .65
  } else {
    start = top - vh * .85
    end = top + t.root.offsetHeight * .5 - vh * .45
  }
  // sections near the end of the page can't scroll that far — finish at max scroll
  const max = Math.max(0, document.documentElement.scrollHeight - vh)
  if (end > max) end = max
  if (start > end - 160) start = end - 160
  return [start, end]
}

function updateTrack(t: Track) {
  if (!t.ok) return
  // layout reads are costly on every scroll frame: re-measure the range at most once a second
  const now = performance.now()
  if (!t.range || now - (t.rangeAt ?? 0) > 1000) { t.range = trackRange(t) as [number, number]; t.rangeAt = now }
  const [start, end] = t.range
  let p = calm() ? 1 : (window.scrollY - start) / Math.max(1, end - start)
  p = Math.min(1, Math.max(0, p))
  if (t.lastP !== undefined && Math.abs(p - t.lastP) < 0.0005) return
  t.lastP = p
  const drawn = t.len * p
  t.line.style.strokeDashoffset = String(t.len - drawn)
  const pt = t.line.getPointAtLength(Math.max(0.01, drawn))
  t.head.setAttribute('cx', String(pt.x))
  t.head.setAttribute('cy', String(pt.y))
  t.head.style.opacity = p > 0 && p < 1 ? '1' : '0'
  t.nodes.forEach((n, i) => n.classList.toggle('reached', drawn >= t.stops[i] - 2))
  t.root.style.setProperty('--draw', p.toFixed(3))
}

export function initScrollDraw(scope: HTMLElement): Cleanup {
  const tracks: Track[] = []
  const offs: Cleanup[] = []
  scope.querySelectorAll<HTMLElement>('[data-draw-track]').forEach(root => {
    if (getComputedStyle(root).position === 'static') root.style.position = 'relative'
    const svg = svgEl('svg', { class: 'draw-svg', 'aria-hidden': 'true', focusable: 'false' })
    const base = svgEl('path', { class: 'draw-base' })
    const line = svgEl('path', { class: 'draw-line' })
    const measure = svgEl('path', { fill: 'none', stroke: 'none' })
    const head = svgEl('circle', { class: 'draw-head', r: 6 })
    svg.append(base, line, measure, head)
    root.prepend(svg)
    const t: Track = {
      root, svg, base, line, measure, head, sel: root.dataset.drawNodes || '.draw-node',
      mode: root.dataset.drawMode || 'v', nodes: [], ok: false, vert: true, len: 0, stops: [],
    }
    tracks.push(t)
    buildTrack(t)
    let tb = 0
    const onEnd = (e: TransitionEvent) => {
      if (e.propertyName !== 'transform') return
      clearTimeout(tb); tb = window.setTimeout(() => buildTrack(t), 60)
    }
    root.addEventListener('transitionend', onEnd)
    offs.push(() => { root.removeEventListener('transitionend', onEnd); clearTimeout(tb); svg.remove() })
  })
  if (!tracks.length) return () => {}

  let ticking = false
  const onScroll = () => {
    if (ticking) return
    ticking = true
    requestAnimationFrame(() => { tracks.forEach(updateTrack); ticking = false })
  }
  let rz = 0
  const onResize = () => { clearTimeout(rz); rz = window.setTimeout(() => tracks.forEach(buildTrack), 150) }
  const rebuild = () => tracks.forEach(buildTrack)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
  window.addEventListener('load', rebuild)
  document.fonts?.ready.then(rebuild)
  // images above a track shift it as they load
  scope.querySelectorAll('img').forEach(i => { if (!i.complete) i.addEventListener('load', onResize, { once: true }) })
  return () => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onResize)
    window.removeEventListener('load', rebuild)
    clearTimeout(rz)
    offs.forEach(f => f())
  }
}


/* ── marquees: duplicate the items once for a seamless loop ─────────── */
export function initMarquees(root: HTMLElement): Cleanup {
  const clones: Element[] = []
  root.querySelectorAll('.marquee-track, .marq-track').forEach(track => {
    ;[...track.children].forEach(el => {
      const c = el.cloneNode(true) as Element
      c.setAttribute('aria-hidden', 'true')
      track.appendChild(c)
      clones.push(c)
    })
  })
  return () => clones.forEach(c => c.remove())
}

/* ── Karachi local time ─────────────────────────────────────────────── */
export function initLocalTime(root: HTMLElement): Cleanup {
  const els = root.querySelectorAll<HTMLElement>('#localTime, [data-local-time]')
  if (!els.length) return () => {}
  const fmt = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Karachi' })
  const tick = () => els.forEach(el => { el.textContent = fmt.format(new Date()) })
  tick()
  const id = window.setInterval(tick, 30000)
  return () => window.clearInterval(id)
}

/* ── copy-to-clipboard buttons (data-copy) with the .copy-toast ─────── */
export function initCopy(root: HTMLElement): Cleanup {
  const toast = root.querySelector<HTMLElement>('.copy-toast')
  let tt = 0
  const onClick = async (e: Event) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-copy]')
    if (!btn || !toast) return
    try {
      await navigator.clipboard.writeText(btn.dataset.copy!)
      toast.textContent = 'Email address copied ✓'
    } catch {
      toast.textContent = btn.dataset.copy!
    }
    toast.classList.add('show')
    clearTimeout(tt)
    tt = window.setTimeout(() => toast.classList.remove('show'), 2200)
  }
  root.addEventListener('click', onClick)
  return () => { root.removeEventListener('click', onClick); clearTimeout(tt) }
}

/* ── everything a normal page needs ────────────────────────────────── */
export function initPage(root: HTMLElement): Cleanup {
  const offs = [initReveal(root), initCounters(root), initBars(root), initCxCards(root), initScrollDraw(root), initTiltRows(root),
    initMarquees(root), initLocalTime(root), initCopy(root)]
  return () => offs.forEach(f => f())
}
