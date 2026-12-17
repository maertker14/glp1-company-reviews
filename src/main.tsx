import '@fontsource-variable/newsreader'
import '@fontsource-variable/public-sans'
import './styles.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { normalizePath } from './data/site'

const base = import.meta.env.BASE_URL.replace(/\/$/, '')
const routePath = () => {
  const path = location.pathname.startsWith(base) ? location.pathname.slice(base.length) || '/' : location.pathname
  return normalizePath(path)
}

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter basename={base || '/'}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Hydrate only when the prerendered markup belongs to this URL (404.html is served for many URLs).
const prerendered = root.dataset.path
const known = prerendered === '/404' ? routePath() === '/404' : prerendered === routePath()
if (prerendered && known) hydrateRoot(root, app)
else createRoot(root).render(app)
