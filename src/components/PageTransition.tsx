import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { projects } from '../data/projects'
import { prefersCalm } from '../lib/intro'

const NAMES: Record<string, string> = { '/': 'Home', '/about': 'About', '/skills': 'Skills', '/projects': 'Projects', '/contact': 'Contact' }

function labelFor(path: string) {
  const clean = path.replace(/\/+$/, '') || '/'
  if (NAMES[clean]) return NAMES[clean]
  const m = clean.match(/^\/projects\/([^/]+)$/)
  if (m) return projects.find(p => p.id === decodeURIComponent(m[1]))?.title ?? 'Project'
  return 'Loading'
}

const COVER_MS = 800
const REVEAL_MS = 950

/**
 * Curtain transition between pages. Internal link clicks are caught in the capture phase
 * (before React Router's own handler, which then skips the already-handled click): the
 * curtain rises with the destination's name, the route changes behind it, then it lifts off.
 */
export default function PageTransition() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [phase, setPhase] = useState<'idle' | 'cover' | 'reveal'>('idle')
  const [label, setLabel] = useState('')
  const current = useRef(pathname)
  const busy = useRef(false)
  // useNavigate() hands back a new function after every route change; keep the latest in a
  // ref so the click listener (and its pending timers) survive the navigation it starts
  const nav = useRef(navigate)
  current.current = pathname
  nav.current = navigate

  useEffect(() => {
    const timers: number[] = []
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a')
      if (!a || !a.href || a.hasAttribute('download') || (a.target && a.target !== '_self')) return
      const url = new URL(a.href, window.location.href)
      if (url.origin !== window.location.origin) return
      if (/\.[a-z0-9]{2,5}$/i.test(url.pathname)) return // files (pdf, images, xml…)
      if (url.pathname === current.current) return       // same page / #hash jumps
      if (prefersCalm()) return
      e.preventDefault()
      if (busy.current) return
      busy.current = true
      setLabel(labelFor(url.pathname))
      setPhase('cover')
      timers.push(window.setTimeout(() => {
        nav.current(url.pathname + url.search + url.hash)
        setPhase('reveal')
        timers.push(window.setTimeout(() => { setPhase('idle'); busy.current = false }, REVEAL_MS))
      }, COVER_MS))
    }
    document.addEventListener('click', onClick, true)
    return () => { document.removeEventListener('click', onClick, true); timers.forEach(clearTimeout) }
  }, [])

  return (
    <div className="page-curtain" data-phase={phase} aria-hidden="true" data-nosnippet>
      <div className="pt-layer pt-ember" />
      <div className="pt-layer pt-dark">
        <span className="pt-label"><span>{label}</span></span>
      </div>
    </div>
  )
}
