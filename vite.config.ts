import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/* Content Security Policy for the built site. GitHub Pages can't send response headers,
   so it goes in a <meta> tag. Everything (scripts, styles, fonts, icons) is self-hosted,
   so only 'self' is allowed. Inline style *attributes* stay allowed because React and the
   prerendered HTML use them for layout values; inline <style>/<script> code is blocked.
   (frame-ancestors can't be set from a <meta>; main.tsx has a frame guard instead.)
   Only added to production builds: Vite's dev server needs inline scripts. */
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "style-src-attr 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "media-src 'self'",
  "manifest-src 'self'",
  "worker-src 'none'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  'upgrade-insecure-requests',
].join('; ')

function securityMeta(): Plugin {
  return {
    name: 'security-meta',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace('<meta charset="UTF-8">',
        `<meta charset="UTF-8">\n    <meta http-equiv="Content-Security-Policy" content="${CSP}">`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), securityMeta()],
  server: { port: 5173 },
  build: { sourcemap: false },
})
