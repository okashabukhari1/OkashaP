/* Serves dist/ the way GitHub Pages does: /about → about.html, folders → index.html,
   anything else → 404.html (status 404). For checking the production build locally. */
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize, resolve } from 'node:path'

const dist = resolve(import.meta.dirname, '..', 'dist')
const port = Number(process.env.PORT) || 4180
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.pdf': 'application/pdf', '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json',
}
const isFile = async p => { try { return (await stat(p)).isFile() } catch { return false } }

createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  const safe = normalize(join(dist, path))
  if (!safe.startsWith(dist)) { res.writeHead(400).end(); return }
  for (const f of [safe, safe + '.html', join(safe, 'index.html')]) {
    if (await isFile(f)) {
      res.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' })
      res.end(await readFile(f)); return
    }
  }
  res.writeHead(404, { 'Content-Type': TYPES['.html'] }).end(await readFile(join(dist, '404.html')))
}).listen(port, '0.0.0.0', () => console.log(`dist on http://localhost:${port}`))
