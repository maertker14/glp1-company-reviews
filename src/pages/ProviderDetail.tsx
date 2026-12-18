import { Link, useParams } from 'react-router-dom'
import { Checked, SourceLinks } from '../components/common'
import { pathwayLabel, providers } from '../data/providers'
import NotFound from './NotFound'

export default function ProviderDetail() {
  const { slug } = useParams()
  const p = providers.find((item) => item.slug === slug)
  if (!p) return <NotFound />

  return (
    <article>
      <header className="page-head">
        <div className="wrap">
          <Link className="back" to="/#compare">← All providers</Link>
          <h1>{p.name}</h1>
          <p className="hero-text"><strong>Best fit for:</strong> {p.bestFit}</p>
          <Checked at={p.checkedAt} />
        </div>
      </header>
      <div className="wrap detail-grid">
        <div className="prose">
          <section aria-labelledby="stands-out">
            <h2 id="stands-out">What stands out</h2>
            <ul>{p.standsOut.map((s) => <li key={s}>{s}</li>)}</ul>
          </section>
          <section aria-labelledby="watch-for">
            <h2 id="watch-for">Watch for</h2>
            <ul>{p.watchFor.map((s) => <li key={s}>{s}</li>)}</ul>
          </section>
          <section aria-labelledby="pricing">
            <h2 id="pricing">Pricing details</h2>
            <ul>{p.pricingDetails.map((s) => <li key={s}>{s}</li>)}</ul>
            <p className="note">Publicly listed prices as of the check date. Offer terms apply. Verify current price before you pay.</p>
          </section>
          <section aria-labelledby="care">
            <h2 id="care">Care model</h2>
            <p>{p.careModel}</p>
            <p>Every prescription is subject to clinical evaluation; no prescription is guaranteed.</p>
          </section>
        </div>
        <aside className="summary" aria-label={`${p.name} at a glance`}>
          <h2>At a glance</h2>
          <dl>
            <div><dt>Membership fee</dt><dd>{p.membership.summary}</dd></div>
            <div><dt>Medication pathway</dt><dd><strong>{pathwayLabel(p.medicationPathways.types)}</strong><br />{p.medicationPathways.summary}</dd></div>
            <div><dt>Insurance support</dt><dd>{p.insuranceSupport.summary}</dd></div>
          </dl>
          <h2>Official sources</h2>
          <SourceLinks sources={p.sources} provider={p.name} />
          <Checked at={p.checkedAt} />
        </aside>
      </div>
    </article>
  )
}
