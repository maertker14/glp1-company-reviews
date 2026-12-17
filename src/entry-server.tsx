import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'

export { SITE_URL, pages, notFoundMeta, homeJsonLd } from './data/site'
export { CHECKED_AT } from './data/providers'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export const render = (path: string) => {
  const location = basename ? `${basename}${path === '/' ? '/' : path}` : path
  return renderToString(
    <StrictMode>
      <StaticRouter location={location} basename={basename || '/'}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
