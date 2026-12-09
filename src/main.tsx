import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes'
import 'bootstrap-icons/font/bootstrap-icons.min.css'
import '@fontsource/anton/latin-400.css'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource/inter-tight/latin-300.css'
import '@fontsource/inter-tight/latin-400.css'
import '@fontsource/inter-tight/latin-500.css'
import '@fontsource/inter-tight/latin-600.css'
import '@fontsource/inter-tight/latin-700.css'
import './styles/index.css'
import { lowPower } from './lib/perf'

/* Clickjacking guard: GitHub Pages can't send X-Frame-Options / frame-ancestors,
   so refuse to show the site inside someone else's frame. */
if (window.top !== window.self) {
  document.documentElement.style.display = 'none'
  try { window.top!.location.href = window.self.location.href } catch { /* cross-origin top: stay hidden */ }
}

// slower machines get a lighter set of effects (see .lite in motion.css)
if (lowPower()) document.documentElement.classList.add('lite')

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>
)
// pages are prerendered to HTML at build time: hydrate them. In dev the root only holds the
// <!--app-html--> placeholder comment (not elements), so render from scratch there.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
