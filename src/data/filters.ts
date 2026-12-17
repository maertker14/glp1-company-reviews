import type { CareFeature, InsuranceCategory, Provider } from './providers'

export interface Filters {
  query: string
  pathway: 'any' | 'compounded' | 'branded' | 'both'
  insurance: 'any' | InsuranceCategory
  fee: 'any' | 'none' | 'charged'
  features: CareFeature[]
}

export const EMPTY_FILTERS: Filters = { query: '', pathway: 'any', insurance: 'any', fee: 'any', features: [] }

export function filterProviders(list: Provider[], f: Filters): Provider[] {
  const q = f.query.trim().toLowerCase()
  return list.filter((p) => {
    const types = p.medicationPathways.types
    if (q && !p.name.toLowerCase().includes(q)) return false
    if (f.pathway === 'both' && types.length < 2) return false
    if ((f.pathway === 'compounded' || f.pathway === 'branded') && !types.includes(f.pathway)) return false
    if (f.insurance !== 'any' && p.insuranceSupport.category !== f.insurance) return false
    if (f.fee !== 'any' && p.membership.charged !== (f.fee === 'charged')) return false
    return f.features.every((feature) => p.careFeatures.includes(feature))
  })
}
