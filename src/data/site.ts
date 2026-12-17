import { providers } from './providers'

export const SITE_URL = 'https://maertker14.github.io/glp1-company-reviews'
export const SITE_NAME = 'GLP-1 Company Reviews'

export interface PageMeta {
  path: string
  title: string
  description: string
}

export const pages: PageMeta[] = [
  {
    path: '/',
    title: 'GLP-1 Company Reviews: Compare Telehealth GLP-1 Programs',
    description:
      'Compare five U.S. telehealth GLP-1 programs on price structure, compounded vs. FDA-approved medication, insurance support, care model and tradeoffs.',
  },
  {
    path: '/methodology',
    title: `How We Review | ${SITE_NAME}`,
    description:
      'Our source hierarchy, verification date, correction policy and the things we do not verify.',
  },
  {
    path: '/about',
    title: `About | ${SITE_NAME}`,
    description: 'What this editorial project is, what it does not do and what it does not collect.',
  },
  ...providers.map((p) => ({
    path: `/providers/${p.slug}`,
    title: `${p.name}: Pricing and Care Model | ${SITE_NAME}`,
    description: `${p.name} GLP-1 program: publicly listed pricing, medication pathway, insurance support, care model and what to watch for.`,
  })),
]

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: `Page not found | ${SITE_NAME}`,
  description: 'That page does not exist.',
}

export const normalizePath = (path: string) => path.replace(/\.html$/, '').replace(/(.)\/+$/, '$1').replace(/^\/index$/, '/')

export const metaFor = (path: string) => pages.find((p) => p.path === normalizePath(path)) ?? notFoundMeta

export const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: SITE_NAME, description: pages[0].description, inLanguage: 'en-US' },
    {
      '@type': 'ItemList',
      name: 'Telehealth GLP-1 programs compared',
      itemListOrder: 'https://schema.org/ItemListUnordered',
      numberOfItems: providers.length,
      itemListElement: providers.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${SITE_URL}/providers/${p.slug}` })),
    },
  ],
}
