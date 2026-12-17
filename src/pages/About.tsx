import { Link } from 'react-router-dom'

export default function About() {
  return (
    <article>
      <header className="page-head">
        <div className="wrap">
          <p className="kicker">About</p>
          <h1>About</h1>
          <p className="hero-text">A consumer comparison and editorial research site about telehealth GLP-1 programs.</p>
        </div>
      </header>
      <div className="wrap prose narrow">
        <h2>What this site is</h2>
        <p>We organize publicly listed information so you can compare price structures, medication pathways, insurance support and care models. We are not a medical provider, a pharmacy or an insurer, and we do not prescribe.</p>
        <h2>What we do not collect</h2>
        <p>This version has no accounts, forms, quizzes or email signup, and we ask for no health information. The search and filter choices stay in your browser. Our hosting provider may keep standard server logs, and provider sites you visit have their own privacy practices.</p>
        <h2>Medication types</h2>
        <p>FDA-approved brand medications and compounded medications are different things. Compounded products are not FDA-approved.</p>
        <p><Link to="/methodology">Read how we review</Link></p>
      </div>
    </article>
  )
}
