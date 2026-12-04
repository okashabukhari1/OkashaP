import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { LiquidNavbar, NimbusIcons, type LiquidNavItem } from './LiquidNavbar'

export const NAV: LiquidNavItem[] = [
  { label: 'Home', to: '/', icon: NimbusIcons.home, fx: 'glow' },
  { label: 'About', to: '/about', icon: NimbusIcons.user, fx: 'wave' },
  { label: 'Skills', to: '/skills', icon: NimbusIcons.bolt, fx: 'spin' },
  { label: 'Projects', to: '/projects', icon: NimbusIcons.grid, fx: 'pop' },
  { label: 'Contact', to: '/contact', icon: NimbusIcons.plane, fx: 'plane' },
]

const SOCIAL = [
  { label: 'GitHub', href: 'https://github.com/okashabukhari1', icon: 'bi-github' },
  { label: 'Instagram', href: 'https://www.instagram.com/okasha_bukhari1/', icon: 'bi-instagram' },
  { label: 'WhatsApp', href: 'https://wa.me/923272707981', icon: 'bi-whatsapp' },
]

/** index of the nav item for the current route ("/projects/foo" → Projects) */
function activeIndex(path: string) {
  const i = NAV.findIndex(n => n.to !== '/' && (path === n.to || path.startsWith(n.to + '/')))
  return i < 0 ? 0 : i
}

/** The same header on every page: logo, Liquid navbar and CV on desktop;
 *  logo and a menu button on phones, which opens a glass drawer from the right. */
export default function SiteHeader() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', key)
    document.documentElement.classList.add('menu-open')
    return () => {
      document.removeEventListener('keydown', key)
      document.documentElement.classList.remove('menu-open')
    }
  }, [open])

  return (
    <>
      <header className={'site-header' + (scrolled ? ' is-scrolled' : '')}>
        <Link to="/" className="sh-logo lg-glass lg-spring" title="Home">
          <span className="logo-mark" aria-hidden="true">O</span>
          <span className="sh-logo-text">Okasha Bukhari</span>
        </Link>

        <LiquidNavbar className="sh-nav" items={NAV} active={activeIndex(pathname)} tone="light" />

        <a href="/Okasha-CV.pdf" download className="sh-cv lg-glass lg-spring">
          <i className="bi bi-download" aria-hidden="true"></i> CV
        </a>

        <button
          type="button"
          className={'sh-menu lg-glass lg-spring' + (open ? ' is-open' : '')}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="site-drawer"
          onClick={() => setOpen(o => !o)}
        >
          <span className="sh-bars" aria-hidden="true"><span></span><span></span></span>
        </button>
      </header>

      <div className={'sh-scrim' + (open ? ' is-open' : '')} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside id="site-drawer" className={'sh-drawer lg-glass' + (open ? ' is-open' : '')} aria-label="Site menu" aria-hidden={!open} inert={!open}>
        <div className="sh-drawer-head">
          <span className="sh-drawer-kicker">Menu</span>
          <button type="button" className="sh-close lg-glass lg-spring" aria-label="Close navigation menu" onClick={() => setOpen(false)}>
            <i className="bi bi-x-lg" aria-hidden="true"></i>
          </button>
        </div>
        <nav className="sh-drawer-nav" aria-label="Mobile">
          {NAV.map((n, i) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className="sh-dlink lg-spring" style={{ '--i': i } as React.CSSProperties}>
              <span className="sh-dnum">{String(i + 1).padStart(2, '0')}</span>
              <span className="sh-dlabel">{n.label}</span>
              <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
            </NavLink>
          ))}
        </nav>
        <div className="sh-drawer-foot">
          <a href="/Okasha-CV.pdf" download className="sh-dcv lg-spring"><i className="bi bi-download" aria-hidden="true"></i> Download CV</a>
          <div className="sh-social">
            {SOCIAL.map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="lg-glass lg-spring" aria-label={s.label}>
                <i className={'bi ' + s.icon} aria-hidden="true"></i>
              </a>
            ))}
          </div>
        </div>
      </aside>
    </>
  )
}
