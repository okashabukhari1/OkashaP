import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import SiteHeader from './components/SiteHeader'
import Cursor from './components/Cursor'
import TornFooter from './components/TornFooter'
import SeoManager from './seo/SeoManager'
import SiteLoader from './components/SiteLoader'
import PageTransition from './components/PageTransition'
import { initMagnetic } from './lib/magnetic'

/** Scroll to the top on a new page, or to the #hash when there is one. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) { el.scrollIntoView(); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  useEffect(() => initMagnetic(), [])
  return (
    <>
      <ScrollManager />
      <SeoManager />
      <Cursor />
      {/* the loader must stay before the page: its CSS pauses the entrances of what follows it */}
      <SiteLoader />
      <PageTransition />
      <div className="scroll-progress" aria-hidden="true" />
      <SiteHeader />
      <Outlet />
      <TornFooter />
    </>
  )
}
