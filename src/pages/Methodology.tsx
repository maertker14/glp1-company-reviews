import { CHECKED_LABEL, VERIFY } from '../data/providers'

export default function Methodology() {
  return (
    <article>
      <header className="page-head">
        <div className="wrap">
          <p className="kicker">Methodology</p>
          <h1>How we review</h1>
          <p className="hero-text">What we read, when we checked it, and where our knowledge stops.</p>
        </div>
      </header>
      <div className="wrap prose narrow">
        <h2>Source hierarchy</h2>
        <ol>
          <li>The provider’s official pricing page.</li>
          <li>Other official provider pages, such as program pages, FAQs, policies and pricing explainers.</li>
        </ol>
        <p>If our sources do not support a field, we show “{VERIFY}” instead of guessing. “Best fit for” is our editorial summary of a program’s structure, not a medical recommendation.</p>
        <h2>Verification date</h2>
        <p>Current data: <strong>{CHECKED_LABEL}</strong>. Prices, offers and availability can change at any time. Confirm on the provider’s site before you buy.</p>
        <h2>No paid placement</h2>
        <p>No provider paid for inclusion or placement at launch.</p>
        <h2>No ranking score</h2>
        <p>We do not assign stars, scores, awards or numeric ranks. Page order is fixed and does not indicate quality, safety or effectiveness.</p>
        <h2>Correction policy</h2>
        <p>When we learn that something is wrong or out of date, we re-check the official source, correct the entry and update its check date. If a claim cannot be confirmed, we replace it with “{VERIFY}”.</p>
        <h2>What we do not verify</h2>
        <ul>
          <li>Clinical outcomes, safety or effectiveness of any program.</li>
          <li>Your individual eligibility for care or a prescription.</li>
          <li>Pharmacy fulfillment, product quality or shipping performance.</li>
          <li>Real-time availability by state, dose or supply.</li>
        </ul>
      </div>
    </article>
  )
}
