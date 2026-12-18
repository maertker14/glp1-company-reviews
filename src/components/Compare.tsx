import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CARE_FEATURE_LABELS, CHECKED_LABEL, VERIFY, pathwayLabel, providers, type CareFeature, type Provider } from '../data/providers'
import { EMPTY_FILTERS, filterProviders, type Filters } from '../data/filters'
import { Checked, SourceLinks } from './common'

const careSummary = (p: Provider) =>
  p.careFeatures.length ? p.careFeatures.map((f) => CARE_FEATURE_LABELS[f]).join(' · ') : VERIFY

function Select<K extends 'pathway' | 'insurance' | 'fee'>(props: {
  id: K
  label: string
  value: Filters[K]
  options: [Filters[K], string][]
  onChange: (value: Filters[K]) => void
}) {
  return (
    <div className="field">
      <label htmlFor={props.id}>{props.label}</label>
      <select id={props.id} value={props.value} onChange={(e) => props.onChange(e.target.value as Filters[K])}>
        {props.options.map(([value, text]) => (
          <option key={value} value={value}>{text}</option>
        ))}
      </select>
    </div>
  )
}

function ProviderCard({ p }: { p: Provider }) {
  return (
    <article className={p.recommended ? 'card card-recommended' : 'card'}>
      {p.recommended && <p className="badge">Our recommendation</p>}
      <h3>
        <Link to={`/providers/${p.slug}`}>{p.name}</Link>
      </h3>
      <p className="best-fit">
        <span className="label">Best fit for</span>
        {p.bestFit}
      </p>
      <dl>
        <div><dt>Price structure</dt><dd>{p.pricingSummary}</dd></div>
        <div><dt>Membership fee</dt><dd>{p.membership.summary}</dd></div>
        <div><dt>Medication pathway</dt><dd>{p.medicationPathways.summary}</dd></div>
        <div><dt>Insurance support</dt><dd>{p.insuranceSupport.summary}</dd></div>
        <div><dt>Clinician and support model</dt><dd>{p.careModel}</dd></div>
      </dl>
      <div className="card-foot">
        <Link className="button button-outline" to={`/providers/${p.slug}`}>
          View details<span className="sr-only"> for {p.name}</span>
        </Link>
        <Checked at={p.checkedAt} />
        <SourceLinks sources={p.sources} provider={p.name} />
      </div>
    </article>
  )
}

function ComparisonTable({ list }: { list: Provider[] }) {
  return (
    <div className="table-scroll" role="region" aria-labelledby="table-caption" tabIndex={0}>
      <table>
        <caption id="table-caption">
          Side-by-side comparison. {CHECKED_LABEL}. Prices are publicly listed and apply only if prescribed; offer terms apply.
        </caption>
        <thead>
          <tr>
            {['Provider', 'Price structure', 'Membership fee', 'Medication pathway', 'Insurance support', 'Care features', 'Sources'].map((h) => (
              <th key={h} scope="col">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {list.map((p) => (
            <tr key={p.slug}>
              <th scope="row">
                <Link to={`/providers/${p.slug}`}>{p.name}</Link>
              </th>
              <td>{p.pricingSummary}</td>
              <td>{p.membership.summary}</td>
              <td>
                <strong>{pathwayLabel(p.medicationPathways.types)}</strong>
                <br />
                {p.medicationPathways.summary}
              </td>
              <td>{p.insuranceSupport.summary}</td>
              <td>{careSummary(p)}</td>
              <td>
                <SourceLinks sources={p.sources} provider={p.name} />
                <Checked at={p.checkedAt} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function Compare() {
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS)
  const results = filterProviders(providers, filters)
  const set = <K extends keyof Filters>(key: K, value: Filters[K]) => setFilters((f) => ({ ...f, [key]: value }))
  const toggle = (feature: CareFeature) =>
    set('features', filters.features.includes(feature) ? filters.features.filter((f) => f !== feature) : [...filters.features, feature])

  return (
    <section id="compare" className="section" aria-labelledby="compare-title" tabIndex={-1}>
      <div className="wrap">
        <p className="kicker">The comparison</p>
        <h2 id="compare-title">{providers.length} providers, side by side</h2>
        <p className="lede">
          Listed in a fixed order, not ranked. We assign no scores. One profile is highlighted.
        </p>

        <form className="filters" role="search" aria-label="Filter providers" onSubmit={(e) => e.preventDefault()}>
          <div className="filter-row">
            <div className="field">
              <label htmlFor="query">Provider name</label>
              <input id="query" type="search" value={filters.query} placeholder="Search by name" autoComplete="off" onChange={(e) => set('query', e.target.value)} />
            </div>
            <Select id="pathway" label="Medication pathway" value={filters.pathway} onChange={(v) => set('pathway', v)}
              options={[['any', 'Any pathway'], ['compounded', 'Offers compounded'], ['branded', 'Offers FDA-approved brand'], ['both', 'Offers both']]} />
            <Select id="insurance" label="Insurance support" value={filters.insurance} onChange={(v) => set('insurance', v)}
              options={[['any', 'Any'], ['help', 'Insurance help listed'], ['cash', 'Cash-pay'], ['verify', VERIFY]]} />
            <Select id="fee" label="Membership fee" value={filters.fee} onChange={(v) => set('fee', v)}
              options={[['any', 'Any'], ['none', 'No membership fee'], ['charged', 'Membership or program fee']]} />
          </div>
          <fieldset>
            <legend>Care features (matches all selected)</legend>
            {(Object.keys(CARE_FEATURE_LABELS) as CareFeature[]).map((f) => (
              <label key={f} className="check">
                <input type="checkbox" checked={filters.features.includes(f)} onChange={() => toggle(f)} />
                {CARE_FEATURE_LABELS[f]}
              </label>
            ))}
          </fieldset>
          <div className="filter-status">
            <p role="status">Showing {results.length} of {providers.length} providers</p>
            <button type="button" className="text-button" onClick={() => setFilters(EMPTY_FILTERS)}>Reset filters</button>
          </div>
          <p className="note">Filters reflect only what we found in the listed sources. A missing feature may still be offered; verify with the provider.</p>
        </form>

        {results.length === 0 ? (
          <p className="empty">No providers match those filters. Try removing one or reset all filters.</p>
        ) : (
          <>
            <div className="cards">
              {results.map((p) => <ProviderCard key={p.slug} p={p} />)}
            </div>
            <h3 className="table-title">Comparison table</h3>
            <p className="note scroll-hint">Scroll sideways to see all columns. The provider name stays in view.</p>
            <ComparisonTable list={results} />
          </>
        )}
      </div>
    </section>
  )
}
