import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE, ldJson, metaFor } from './meta'

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
  el.content = value
}

/** Keeps <head> in step with the current route on client-side navigation.
 *  (The first page load already has the right tags, written by the prerender.) */
export default function SeoManager() {
  const { pathname } = useLocation()
  useEffect(() => {
    const m = metaFor(pathname)
    const url = m.noindex ? SITE + '/' : SITE + m.path
    document.title = m.title
    setMeta('name', 'description', m.description)
    setMeta('name', 'robots', m.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1')
    setMeta('property', 'og:type', m.type)
    setMeta('property', 'og:title', m.title)
    setMeta('property', 'og:description', m.description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', m.image)
    setMeta('property', 'og:image:alt', m.imageAlt)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', m.title)
    setMeta('name', 'twitter:description', m.description)
    setMeta('name', 'twitter:image', m.image)
    let canon = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (m.noindex) canon?.remove()
    else {
      if (!canon) { canon = document.createElement('link'); canon.rel = 'canonical'; document.head.appendChild(canon) }
      canon.href = url
    }
    document.head.querySelectorAll('script[data-seo]').forEach(s => s.remove())
    m.jsonLd.forEach(d => {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      s.dataset.seo = ''
      s.textContent = ldJson(d)
      document.head.appendChild(s)
    })
  }, [pathname])
  return null
}
