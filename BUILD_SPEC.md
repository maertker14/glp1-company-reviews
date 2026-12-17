# GLP-1 Company Reviews — build specification

Build a polished, production-ready static React/Vite website for **glp1companyreviews.com**. This is a consumer comparison and editorial research site, not a medical provider and not a lead-capture funnel.

## Product and editorial principles

- Brand: **GLP-1 Company Reviews**.
- Primary job: help U.S. consumers compare telehealth GLP-1 programs on pricing structure, medication type, insurance support, care model, and notable tradeoffs.
- Tone: calm, credible, concise, and consumer-first. Avoid hype, rankings that imply unsupported superiority, fake scores, fake awards, or fabricated reviews.
- All prices and availability can change. Put **Checked Dec. 16, 2026** beside company data and link to sources.
- Do not make personalized medical recommendations. Every prescription is subject to clinical evaluation; no prescription is guaranteed. Compounded products are not FDA-approved. Clearly distinguish compounded medication from FDA-approved branded medication.
- Do not collect health information, email addresses, accounts, or quiz answers in this launch version.

## Visual direction

Create a confident editorial/data-publication look, not a generic SaaS landing page. Use a deep evergreen/navy palette, warm off-white surfaces, and one vivid but restrained accent (coral or chartreuse). Strong typographic hierarchy, generous whitespace, subtle grid texture, and crisp comparison tables. Avoid beige monotony, glassmorphism, fake dashboards, decorative underlines, sparkles, and gradients that reduce legibility.

Responsive and accessible: body text >= 16px, labels >= 14px, keyboard-focus states, semantic headings, WCAG-aware contrast, reduced-motion support. Make mobile comparison usable (cards or horizontally scrollable table with sticky provider column).

## Required experience

1. Header with brand, Compare, How we review, About.
2. Hero: “Compare GLP-1 care without the guesswork.” Short explanation and a clear “Compare 5 providers” button.
3. “How to read the price” explainer distinguishing membership fee, medication fee, insurance copay, intro price, commitment/prepay, and compounded vs. brand.
4. Search and filter controls for provider name, medication pathway (compounded / FDA-approved brand / both), insurance support, membership fee, and care features.
5. Five provider cards plus an accessible comparison table. Cards should show a neutral “Best fit for” editorial summary, price structure, medications/pathway, insurance support, membership fee, clinician/support model, verified date, and source links. Do not assign star scores or numeric rankings.
6. Each provider should have a detail view implemented with React Router routes that work on GitHub Pages (use HashRouter or a robust SPA fallback). Include “What stands out,” “Watch for,” “Pricing details,” “Care model,” and official sources.
7. Methodology section: source hierarchy, verification date, no paid placement at launch, no ranking score, correction policy, and what the site does not verify (clinical outcomes, individual eligibility, pharmacy fulfillment, or real-time availability).
8. Medical disclaimer and emergency language in the footer: educational only; not medical advice; call 911 for an emergency.
9. SEO: unique title/description, Open Graph and Twitter tags, canonical https://glp1companyreviews.com/, JSON-LD for WebSite and ItemList (do not use self-serving Review/AggregateRating schema), sitemap.xml, robots.txt, favicon/site mark, social share SVG, and a clean 404.html fallback for GitHub Pages.
10. Add a static CNAME file containing `glp1companyreviews.com`.
11. Add GitHub Actions workflow for Vite deployment to GitHub Pages. Configure Vite base correctly for a custom domain. The repository will be public.
12. Include README with local setup, editorial update workflow, source-check checklist, deployment notes, custom-domain DNS targets for GitHub Pages, and Search Console instructions — but do not submit to Search Console.

## Provider research data (checked Dec. 16, 2026)

Use neutral summaries. Do not invent data; if a field is not supported below, display “Verify with provider.”

### Ro Body
- Official pricing: https://ro.co/weight-loss/pricing/
- Membership: $39 first month; ongoing $74/month on annual prepaid plan up to $149 monthly.
- Medication billed separately. FDA-approved options shown publicly include Wegovy pill from $149/month, Wegovy pen from $199/month, and Zepbound KwikPen from $299/month, if prescribed.
- Insurance concierge supports select branded medications; membership is not covered. Prepay/offer terms vary.
- Best-fit summary: consumers wanting FDA-approved brand pathways plus insurance-navigation support.

### WeightWatchers Clinic / Med+
- Official source: https://www.weightwatchers.com/us/weight-loss-medication/wegovy
- Med+ membership begins with a $25 first month offer on qualifying 6- or 12-month plans, then $74/month (12-month) or $84/month (6-month). Medication is separate.
- Insurance help is part of the care model; self-pay branded options may be available. Availability and promotional terms change.
- Best-fit summary: consumers who value a structured behavior-change program alongside clinical care.

### Noom Med
- Official: https://www.noom.com/med/
- Official pricing explainer: https://www.noom.com/blog/weight-management/noom-cost-2/
- GLP-1 Rx program shown at $129 initial 4-week supply then $279/month; Plus shown at $149 initial then $299/month. Telehealth for branded medication shown at $39 trial then $129/month, with medication separate. Some programs include medication; branded insurance pathways may not.
- Includes Noom app behavior-change tools and clinical support. Not available in every state.
- Best-fit summary: consumers prioritizing app-based behavior change and tracking alongside medication management.

### Hims & Hers Care+ Weight Loss
- Official: https://www.hims.com/weight-loss/pricing
- Care+ membership: $39 first month, then $149/month. Medication billed separately.
- Public starting medication prices include Wegovy pill from $149/month, Wegovy pen from $199/month, and Zepbound KwikPen from $299/month, if prescribed, with active Care+ required.
- Not available in all 50 states; prescriptions are not guaranteed.
- Best-fit summary: consumers wanting a highly digital experience and transparent separate membership/medication pricing.

### Mochi Health
- Official FAQ: https://joinmochi.com/policies/faqs
- With qualifying insurance: first month free, then $17/month billed annually ($199/year), plus plan cost sharing; visits billed in network where applicable.
- Without insurance: first month free, then $79/month or as low as $49/month on a 12-month plan; medication separate.
- Compounded semaglutide publicly starts at $60/month; FDA-approved GLP-1s may be as low as $25 with insurance or self-pay from $149/month. Prices vary by dose/state and are shown before purchase.
- Best-fit summary: consumers comparing insurance-based and self-pay pathways with provider and dietitian access.

## Data model and content rules

Store provider data in a single typed module so research updates are easy. Include `checkedAt`, official source URLs, `pricingSummary`, `membership`, `medicationPathways`, `insuranceSupport`, `careFeatures`, `bestFit`, and `watchFor`.

Use careful qualifiers everywhere: “from,” “if prescribed,” “may,” “publicly listed,” “offer terms apply,” and “verify current price.” Do not claim any provider is safer, more effective, or clinically superior.

## Verification

- npm install
- npm run build
- npm run lint if configured
- Ensure all routes work in production build, no broken internal links, and no console errors.
- Run a local preview for visual QA.
- Do not create the GitHub repository, push, change DNS, or submit Search Console during this Claude Code implementation step. Stop after local build and verification and report files created, checks run, and any caveats.
