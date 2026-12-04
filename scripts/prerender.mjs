/* After `vite build` (client) and `vite build --ssr` (renderer): write a real HTML file for
   every route, with its own <head> (title, description, canonical, social cards, JSON-LD)
   and the page content already in it. Also writes 404.html and sitemap.xml. */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const dist = join(root, 'dist')
const ssr = join(root, 'dist-ssr')
const { render, headHtml, metaFor, NOT_FOUND, ALL_PATHS, SITE } = await import(pathToFileURL(join(ssr, 'entry-server.js')).href)

const template = readFileSync(join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) throw new Error('template placeholders missing')
const page = (head, html) => template.replace('<!--app-head-->', head.trimStart()).replace('<!--app-html-->', html)
const write = (file, html) => { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, html) }

for (const path of ALL_PATHS) {
  const html = page(headHtml(metaFor(path)), render(path))
  if (path === '/') { write(join(dist, 'index.html'), html); continue }
  // GitHub Pages serves /about from about.html (no redirect, matches the canonical URL)
  write(join(dist, `${path.slice(1)}.html`), html)
  // /projects is also a folder (projects/<id>.html), so give it an index.html too
  if (path === '/projects') write(join(dist, 'projects', 'index.html'), html)
}
// unknown URLs: GitHub Pages serves 404.html; the app then routes it (legacy links, project pages)
write(join(dist, '404.html'), page(headHtml(NOT_FOUND), render('/404')))

const today = new Date().toISOString().slice(0, 10)
const prio = p => (p === '/' ? '1.0' : p === '/projects' ? '0.9' : p.startsWith('/projects/') ? '0.7' : '0.8')
writeFileSync(join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  ALL_PATHS.map(p => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod><priority>${prio(p)}</priority></url>`).join('\n') +
  `\n</urlset>\n`)

rmSync(ssr, { recursive: true, force: true })
console.log(`prerender: ${ALL_PATHS.length} pages + 404.html + sitemap.xml`)
