import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page-head not-found">
      <div className="wrap">
        <p className="kicker">Error 404</p>
        <h1>Page not found</h1>
        <p className="hero-text">That address does not match anything on this site.</p>
        <Link className="button" to="/#compare">Back to the comparison</Link>
      </div>
    </div>
  )
}
