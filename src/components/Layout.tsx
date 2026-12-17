import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { CHECKED_LABEL } from '../data/providers'
import { SITE_NAME, SITE_URL, metaFor, notFoundMeta } from '../data/site'

function setTag(selector: string, attribute: string, value: string) {
  document.querySelector(selector)?.setAttribute(attribute, value)
}

/** Keeps head tags, scroll position and focus in step with client-side navigation. */
function useRouteEffects() {
  const { pathname, hash, key } = useLocation()
  const previousPath = useRef(pathname)

  useEffect(() => {
    const meta = metaFor(pathname)
    const url = `${SITE_URL}${meta.path}`
    document.title = meta.title
    setTag('meta[name="description"]', 'content', meta.description)
    setTag('meta[property="og:title"]', 'content', meta.title)
    setTag('meta[property="og:description"]', 'content', meta.description)
    setTag('meta[name="twitter:title"]', 'content', meta.title)
    setTag('meta[name="twitter:description"]', 'content', meta.description)
    if (meta !== notFoundMeta) {
      setTag('link[rel="canonical"]', 'href', url)
      setTag('meta[property="og:url"]', 'content', url)
    }
  }, [pathname])

  useEffect(() => {
    const changedPage = previousPath.current !== pathname
    previousPath.current = pathname
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      target?.scrollIntoView()
      target?.focus({ preventScroll: true })
    } else if (changedPage) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('main')?.focus({ preventScroll: true })
    }
  }, [pathname, hash, key])
}

export default function Layout() {
  useRouteEffects()
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-row">
          <Link to="/" className="brand">
            <img src="/favicon.svg" alt="" width="36" height="36" />
            <span>{SITE_NAME}</span>
          </Link>
          <nav aria-label="Primary">
            <Link to="/#compare">Compare</Link>
            <NavLink to="/methodology">How we review</NavLink>
            <NavLink to="/about">About</NavLink>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <p className="footer-brand">{SITE_NAME}</p>
              <p>Provider data: {CHECKED_LABEL}. Prices and availability can change.</p>
            </div>
            <nav aria-label="Footer">
              <Link to="/#compare">Compare</Link>
              <Link to="/methodology">How we review</Link>
              <Link to="/about">About</Link>
            </nav>
          </div>
          <div className="legal">
            <p>
              <strong>Medical disclaimer:</strong> This site is educational only and is not medical advice. It is not a medical
              provider. Talk with a licensed clinician about your own health. Every prescription is subject to clinical
              evaluation and no prescription is guaranteed. Compounded medications are not FDA-approved.
            </p>
            <p>
              <strong>Emergency:</strong> If you have a medical emergency, call <a href="tel:911">911</a> immediately.
            </p>
            <p>Brand and product names belong to their respective owners. No provider or platform endorses this site.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
