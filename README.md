# GLP-1 Company Reviews

Static React + TypeScript + Vite + React Router site for **glp1companyreviews.com**: a consumer comparison of telehealth GLP-1 programs. No backend, forms, accounts or analytics.

## Local setup

Requires Node 22.12 or newer.

```sh
npm install
npm run dev       # development server
npm run lint
npm run build     # type-check, build, prerender every route, write sitemap.xml
npm run preview   # serve dist/ the way GitHub Pages will, including 404.html
```

## Layout

| Path | Contents |
| --- | --- |
| `src/data/providers.ts` | All provider research and the check date |
| `src/data/site.ts` | Page titles and descriptions, JSON-LD |
| `src/pages`, `src/components` | UI |
| `scripts/prerender.mjs` | Static HTML per route, `404.html`, `sitemap.xml` |
| `public/` | `CNAME`, `robots.txt`, favicon, social share image |

Routing uses `BrowserRouter`. Each route is prerendered to its own `.html` file, so deep links return HTTP 200 on GitHub Pages; unknown URLs get `404.html`.

## Editorial update workflow

1. Open every source URL listed in `src/data/providers.ts`.
2. Update the fields. If a source does not support a value, use `VERIFY` ("Verify with provider").
3. Update `CHECKED_AT` and `CHECKED_LABEL`. Only do this after **every** provider has been re-checked.
4. Run `npm run lint && npm run build && npm run preview` and review the pages.

Page titles, sitemap and JSON-LD follow the data automatically. The home hero uses the provider count from `providers`. Set `recommended: true` on only one provider. Regenerate `public/social-share.png` if you edit `social-share.svg`.

## Source-check checklist

- [ ] Membership fee, including intro price and the price after it
- [ ] Medication price, and whether it is included or separate
- [ ] Commitment length, prepayment, cancellation and offer end date
- [ ] Compounded vs. FDA-approved, stated explicitly
- [ ] Insurance support and what it excludes
- [ ] State availability and support model
- [ ] Source links resolve (some providers block automated checks; open them in a browser)
- [ ] Qualifiers present: "from", "if prescribed", "may", "offer terms apply"
- [ ] No claims of superior safety or effectiveness; no star scores. Beema Health stays the editorial recommendation unless that pick changes.

## Deployment (GitHub Pages)

1. Create a public repository under your GitHub account and push this folder to `main`. Commit `package-lock.json`.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**. `.github/workflows/deploy.yml` lints, builds and deploys.
3. In **Settings → Pages → Custom domain**, enter `glp1companyreviews.com`. With Actions deployments this setting is what configures the domain; `public/CNAME` is kept for reference and portability.
4. After DNS resolves and the certificate is issued, enable **Enforce HTTPS**.

`base` is `/` in `vite.config.ts` because the site is served from a custom domain root. It will not render correctly at a `github.io/<repo>/` subpath.

## Custom-domain DNS

Verify the domain for the GitHub account first (**account Settings → Pages → Add a domain**) to prevent takeover. Then set:

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `<account>.github.io` |

Remove conflicting records and avoid wildcard records. Confirm current values against [GitHub's custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

## Google Search Console (after launch; not yet submitted)

1. Add a **Domain** property for `glp1companyreviews.com`.
2. Add the DNS TXT record Google provides, then verify.
3. Under **Sitemaps**, submit `https://glp1companyreviews.com/sitemap.xml`.
4. Use **URL Inspection** on the home page and request indexing.

## Review before Search Console submission

- [ ] Publish a corrections channel and link it from the methodology page.
- [ ] Re-check all prices, especially time-limited offers, before each future research-date update.
