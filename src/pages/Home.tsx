import { Link } from 'react-router-dom'
import Compare from '../components/Compare'
import { CHECKED_LABEL, providers } from '../data/providers'
import { SITE_NAME } from '../data/site'

const terms = [
  ['Membership fee', 'A recurring charge for access to the program or platform. It often does not include medication.'],
  ['Medication fee', 'What the medicine itself costs. It can vary by drug, dose and state, and only applies if prescribed.'],
  ['Insurance copay', 'Your share under your health plan. Coverage may require prior authorization, and membership fees are often not covered.'],
  ['Intro price', 'A lower first payment or first month. Look for the regular price that follows.'],
  ['Commitment or prepay', 'A lower monthly figure may require several months, sometimes paid up front. Check the total and cancellation terms.'],
  ['Compounded vs. brand', 'Brand medications such as Wegovy and Zepbound are FDA-approved. Compounded medications are prepared by a pharmacy and are not FDA-approved. They are not the same as, or generic versions of, brand drugs.'],
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">Consumer research · United States</p>
            <h1>{SITE_NAME}</h1>
            <p className="hero-text">
              Telehealth programs price care very differently. We lay out fees, medication type, insurance help, care model and
              tradeoffs from public sources, so you know what to ask before you pay.
            </p>
            <Link className="button" to="/#compare">Compare {providers.length} providers</Link>
          </div>
          <dl className="hero-facts">
            <div><dt>Providers profiled</dt><dd>{providers.length}</dd></div>
            <div><dt>Scores or rankings</dt><dd>None</dd></div>
            <div><dt>Paid placements</dt><dd>None</dd></div>
            <div><dt>Source status</dt><dd>{CHECKED_LABEL}</dd></div>
          </dl>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="price-title">
        <div className="wrap">
          <p className="kicker">Before you compare</p>
          <h2 id="price-title">How to read the price</h2>
          <p className="lede">One headline number rarely tells you the total. Separate these six things.</p>
          <dl className="terms">
            {terms.map(([term, text]) => (
              <div key={term}><dt>{term}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <Compare />
    </>
  )
}
