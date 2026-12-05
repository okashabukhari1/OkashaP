/* One place for every page's SEO: title, description, canonical URL, social cards and
   structured data. Used in the browser (SeoManager) and by the build-time prerender. */
import { asset, projects, type Project } from '../data/projects'

export const SITE = 'https://okashap.okashabukhari295.workers.dev'
export const NAME = 'Okasha Bukhari'
const DEFAULT_IMAGE = `${SITE}/Okasha.jpeg`
const PERSON_ID = `${SITE}/#person`
const WEBSITE_ID = `${SITE}/#website`

export type PageMeta = {
  path: string
  title: string
  description: string
  image: string
  imageAlt: string
  type: 'website' | 'profile' | 'article'
  noindex?: boolean
  jsonLd: Record<string, unknown>[]
}

const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: NAME,
  jobTitle: 'Full Stack Developer',
  description: 'Full stack developer from Karachi, Pakistan, studying at Aptech. Builds with PHP, Laravel, MySQL, React, HTML, CSS, JavaScript and Bootstrap.',
  url: `${SITE}/`,
  image: { '@type': 'ImageObject', url: DEFAULT_IMAGE },
  email: 'mailto:okashabukhari295@gmail.com',
  address: { '@type': 'PostalAddress', addressLocality: 'Karachi', addressRegion: 'Sindh', addressCountry: 'PK' },
  alumniOf: { '@type': 'EducationalOrganization', name: 'Aptech' },
  sameAs: ['https://github.com/okashabukhari1', 'https://www.instagram.com/okasha_bukhari1/'],
  knowsAbout: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Bootstrap', 'Tailwind CSS', 'PHP', 'Laravel', 'MySQL', 'Node.js', 'Responsive Web Design', 'Git'],
}
const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Okasha Bukhari — Portfolio',
  url: `${SITE}/`,
  inLanguage: 'en',
  author: { '@id': PERSON_ID },
}

const crumbs = (items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'] as [string, string], ...items].map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: SITE + path,
  })),
})
const webPage = (type: string, path: string, title: string, description: string, extra: Record<string, unknown> = {}) => ({
  '@type': type, '@id': `${SITE}${path}#webpage`, url: SITE + path, name: title, description,
  isPartOf: { '@id': WEBSITE_ID }, about: { '@id': PERSON_ID }, inLanguage: 'en', ...extra,
})
const graph = (...nodes: Record<string, unknown>[]) => [{ '@context': 'https://schema.org', '@graph': nodes }]

type Static = Omit<PageMeta, 'jsonLd' | 'image' | 'imageAlt' | 'type'> & { schema: string; crumb?: string; type?: PageMeta['type'] }
const PAGES: Record<string, Static> = {
  '/': {
    path: '/', schema: 'ProfilePage', type: 'profile',
    title: 'Okasha Bukhari — Full Stack Developer in Karachi, Pakistan',
    description: 'Okasha Bukhari is a full stack developer from Karachi, Pakistan, building fast, responsive websites with PHP, Laravel, React and JavaScript. Open for freelance and junior roles.',
  },
  '/about': {
    path: '/about', schema: 'AboutPage', crumb: 'About',
    title: 'About Okasha Bukhari — Full Stack Developer from Karachi',
    description: 'The story of Okasha Bukhari — a full stack developer from Karachi studying at Aptech since 2025: journey, services and the way he builds websites.',
  },
  '/skills': {
    path: '/skills', schema: 'WebPage', crumb: 'Skills',
    title: 'Skills — PHP, Laravel, React & JavaScript | Okasha Bukhari',
    description: "Okasha Bukhari's skills: HTML5, CSS3, JavaScript, React, Bootstrap, Tailwind CSS, PHP, Laravel and MySQL — and what he is learning next.",
  },
  '/projects': {
    path: '/projects', schema: 'CollectionPage', crumb: 'Projects',
    title: 'Projects & Case Studies | Okasha Bukhari, Web Developer',
    description: `${projects.length} web projects by Okasha Bukhari — ${projects.slice(0, 4).map(p => p.title).join(', ')} and more — built with React, Laravel, Tailwind CSS and JavaScript.`,
  },
  '/contact': {
    path: '/contact', schema: 'ContactPage', crumb: 'Contact',
    title: 'Contact Okasha Bukhari — Hire a Full Stack Developer',
    description: 'Get in touch with Okasha Bukhari, a full stack developer in Karachi, Pakistan — for freelance websites, junior roles and collaborations. Replies within 24 hours.',
  },
}

function staticMeta(s: Static): PageMeta {
  const extra = s.path === '/projects'
    ? { mainEntity: { '@type': 'ItemList', itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/projects/${p.id}`, name: p.title })) } }
    : s.path === '/' ? { mainEntity: { '@id': PERSON_ID } } : {}
  const nodes: Record<string, unknown>[] = [person, website, webPage(s.schema, s.path, s.title, s.description, extra)]
  if (s.crumb) nodes.push(crumbs([[s.crumb, s.path]]))
  return {
    path: s.path, title: s.title, description: s.description, type: s.type ?? 'website',
    image: DEFAULT_IMAGE, imageAlt: 'Okasha Bukhari — Full Stack Developer from Karachi, Pakistan',
    jsonLd: graph(...nodes),
  }
}

function projectMeta(p: Project): PageMeta {
  const path = `/projects/${p.id}`
  const title = `${p.title} — ${p.category} Project | Okasha Bukhari`
  const image = SITE + asset(p.heroImage || p.image)
  const work: Record<string, unknown> = {
    '@type': 'CreativeWork', '@id': `${SITE}${path}#work`, name: p.title, headline: p.title,
    description: p.fullDescription || p.shortDescription, image, url: SITE + path,
    creator: { '@id': PERSON_ID }, author: { '@id': PERSON_ID },
    keywords: (p.technologies || []).join(', '), genre: p.category,
    creativeWorkStatus: p.status,
  }
  if (p.liveUrl && p.liveUrl !== '#') work.sameAs = p.liveUrl
  return {
    path, title, description: p.shortDescription.length > 70 ? p.shortDescription
      : `${p.shortDescription} Designed and built by Okasha Bukhari with ${(p.technologies || []).join(', ')}.`,
    image, imageAlt: `${p.title} — ${p.category} project screenshot`, type: 'article',
    jsonLd: graph(person, website, webPage('WebPage', path, title, p.shortDescription, { mainEntity: { '@id': `${SITE}${path}#work` } }), work,
      crumbs([['Projects', '/projects'], [p.title, path]])),
  }
}

export const NOT_FOUND: PageMeta = {
  path: '/404', title: 'Page not found — Okasha Bukhari', description: 'This page does not exist. Visit the portfolio of Okasha Bukhari, full stack developer from Karachi.',
  image: DEFAULT_IMAGE, imageAlt: 'Okasha Bukhari', type: 'website', noindex: true, jsonLd: [],
}

/** metadata for a URL path ("/about/", "/projects/foo" …) */
export function metaFor(pathname: string): PageMeta {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (PAGES[path]) return staticMeta(PAGES[path])
  const m = path.match(/^\/projects\/([^/]+)$/)
  if (m) {
    const p = projects.find(x => x.id === decodeURIComponent(m[1]))
    if (p) return projectMeta(p)
  }
  return NOT_FOUND
}

/** every indexable path, for the prerender and the sitemap */
export const ALL_PATHS = [...Object.keys(PAGES), ...projects.map(p => `/projects/${p.id}`)]

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
/** JSON for an inline <script type="application/ld+json">, safe against "</script>" breakouts */
export const ldJson = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')

/** the <head> tags for a page, as HTML (used by the prerender) */
export function headHtml(m: PageMeta): string {
  const url = m.noindex ? SITE + '/' : SITE + m.path
  const tags = [
    // the hero portrait is the home page's largest paint: fetch it first
    m.path === '/' ? `<link rel="preload" as="image" href="/Okasha.webp" type="image/webp" fetchpriority="high">` : '',
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}">`,
    `<meta name="robots" content="${m.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}">`,
    m.noindex ? '' : `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="${m.type}">`,
    `<meta property="og:site_name" content="Okasha Bukhari — Portfolio">`,
    `<meta property="og:locale" content="en_US">`,
    `<meta property="og:title" content="${esc(m.title)}">`,
    `<meta property="og:description" content="${esc(m.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${esc(m.image)}">`,
    `<meta property="og:image:alt" content="${esc(m.imageAlt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(m.title)}">`,
    `<meta name="twitter:description" content="${esc(m.description)}">`,
    `<meta name="twitter:image" content="${esc(m.image)}">`,
    ...m.jsonLd.map(d => `<script type="application/ld+json" data-seo>${ldJson(d)}</script>`),
  ]
  return tags.filter(Boolean).map(t => '    ' + t).join('\n')
}
