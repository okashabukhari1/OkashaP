/* Build-time renderer: turns each route into static HTML so search engines and
   link previews get the full page and the right <head> without running JavaScript. */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import AppRoutes from './routes'
export { ALL_PATHS, NOT_FOUND, headHtml, metaFor, SITE } from './seo/meta'

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  )
}
