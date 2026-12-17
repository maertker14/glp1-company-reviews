// Writes one static HTML file per route (real 200s on GitHub Pages), plus 404.html and sitemap.xml.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { CHECKED_AT, SITE_URL, homeJsonLd, notFoundMeta, pages, render } from '../dist-ssr/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

function page(meta, file, { noindex = false } = {}) {
  let head = `<title>${escape(meta.title)}</title>
    <meta name="description" content="${escape(meta.description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="GLP-1 Company Reviews" />
    <meta property="og:title" content="${escape(meta.title)}" />
    <meta property="og:description" content="${escape(meta.description)}" />
    <meta property="og:image" content="${SITE_URL}/social-share.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="GLP-1 Company Reviews: compare GLP-1 care without the guesswork" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escape(meta.title)}" />
    <meta name="twitter:description" content="${escape(meta.description)}" />
    <meta name="twitter:image" content="${SITE_URL}/social-share.png" />`
  head += noindex
    ? `\n    <meta name="robots" content="noindex" />`
    : `\n    <link rel="canonical" href="${SITE_URL}${meta.path}" />\n    <meta property="og:url" content="${SITE_URL}${meta.path}" />`
  if (meta.path === '/') head += `\n    <script type="application/ld+json">${JSON.stringify(homeJsonLd).replaceAll('<', '\\u003c')}</script>`

  const html = template
    .replace(/<!--head-start-->[\s\S]*<!--head-end-->/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${meta.path}">${render(meta.path)}</div>`)
  return mkdir(dirname(file), { recursive: true }).then(() => writeFile(file, html))
}

for (const meta of pages) await page(meta, meta.path === '/' ? 'dist/index.html' : `dist${meta.path}.html`)
await page(notFoundMeta, 'dist/404.html', { noindex: true })

await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${CHECKED_AT}</lastmod></url>`).join('\n')}
</urlset>
`,
)
await rm('dist-ssr', { recursive: true, force: true })
console.log(`Prerendered ${pages.length} pages + 404.html + sitemap.xml`)
