/**
 * Single source of truth for provider research. To update, edit this file,
 * re-check every linked source, then change CHECKED_AT. See README.md.
 */
export const CHECKED_AT = '2026-12-16'
export const CHECKED_LABEL = 'Checked Dec. 16, 2026'
export const VERIFY = 'Verify with provider'

export type Pathway = 'compounded' | 'branded'
export type InsuranceCategory = 'help' | 'cash' | 'verify'
export type CareFeature = 'clinician' | 'dietitian' | 'behavior' | 'app' | 'included'

export const CARE_FEATURE_LABELS: Record<CareFeature, string> = {
  clinician: 'Clinician or provider support',
  dietitian: 'Dietitian access',
  behavior: 'Behavior-change program',
  app: 'App-based tracking',
  included: 'Medication included in some listed prices',
}

export interface Source {
  label: string
  url: string
}

export interface Provider {
  slug: string
  name: string
  checkedAt: string
  sources: Source[]
  bestFit: string
  /** Short price structure for cards and the table. */
  pricingSummary: string
  pricingDetails: string[]
  membership: { summary: string; charged: boolean }
  medicationPathways: { types: Pathway[]; summary: string }
  insuranceSupport: { category: InsuranceCategory; summary: string }
  careModel: string
  careFeatures: CareFeature[]
  standsOut: string[]
  watchFor: string[]
}

export const providers: Provider[] = [
  {
    slug: 'ro',
    name: 'Ro Body',
    checkedAt: CHECKED_AT,
    sources: [{ label: 'Ro weight-loss pricing', url: 'https://ro.co/weight-loss/pricing/' }],
    bestFit: 'Consumers wanting FDA-approved brand pathways plus insurance-navigation support.',
    pricingSummary:
      'Membership plus separate medication. Publicly listed: Wegovy pill from $149/month, Wegovy pen from $199/month, Zepbound KwikPen from $299/month, if prescribed.',
    pricingDetails: [
      'Membership: $39 first month.',
      'Ongoing membership: from $74/month on an annual prepaid plan, up to $149 on a monthly plan.',
      'Medication is billed separately.',
      'Wegovy pill from $149/month, Wegovy pen from $199/month and Zepbound KwikPen from $299/month, if prescribed.',
      'Prepay and offer terms vary. Verify current price.',
    ],
    membership: { summary: '$39 first month, then $74/month (annual prepay) to $149/month (monthly)', charged: true },
    medicationPathways: { types: ['branded'], summary: 'FDA-approved brand options, including Wegovy and Zepbound.' },
    insuranceSupport: {
      category: 'help',
      summary: 'Insurance concierge for select branded medications. Membership is not covered.',
    },
    careModel: `Telehealth membership with insurance concierge. Clinician and ongoing support details: ${VERIFY}.`,
    careFeatures: [],
    standsOut: ['FDA-approved brand options are publicly listed.', 'Insurance concierge supports select branded medications.'],
    watchFor: [
      'Membership and medication are separate charges.',
      'The lowest ongoing membership price requires annual prepayment.',
      'Insurance does not cover the membership fee.',
    ],
  },
  {
    slug: 'weightwatchers-clinic',
    name: 'WeightWatchers Clinic / Med+',
    checkedAt: CHECKED_AT,
    sources: [
      { label: 'WeightWatchers Wegovy page', url: 'https://www.weightwatchers.com/us/weight-loss-medication/wegovy' },
    ],
    bestFit: 'Consumers who value a structured behavior-change program alongside clinical care.',
    pricingSummary:
      'Med+ membership from $25 first month on qualifying 6- or 12-month plans, then $74 or $84/month. Medication is separate.',
    pricingDetails: [
      'First month: $25 offer on qualifying 6- or 12-month plans.',
      'Then $74/month on a 12-month plan, or $84/month on a 6-month plan.',
      'Medication is billed separately.',
      'Availability and promotional terms change. Verify current price.',
    ],
    membership: { summary: '$25 first month, then $74/month (12-month) or $84/month (6-month)', charged: true },
    medicationPathways: { types: ['branded'], summary: 'FDA-approved brand options; self-pay may be available.' },
    insuranceSupport: { category: 'help', summary: 'Insurance help is part of the care model.' },
    careModel: 'Clinical care combined with a structured behavior-change program.',
    careFeatures: ['clinician', 'behavior'],
    standsOut: ['Structured behavior-change program alongside clinical care.', 'Insurance help is part of the care model.'],
    watchFor: [
      'Introductory pricing requires a qualifying 6- or 12-month commitment.',
      'Medication cost is in addition to the membership.',
      'Availability and promotional terms may change.',
    ],
  },
  {
    slug: 'noom-med',
    name: 'Noom Med',
    checkedAt: CHECKED_AT,
    sources: [
      { label: 'Noom Med', url: 'https://www.noom.com/med/' },
      { label: 'Noom pricing explainer', url: 'https://www.noom.com/blog/weight-management/noom-cost-2/' },
    ],
    bestFit: 'Consumers prioritizing app-based behavior change and tracking alongside medication management.',
    pricingSummary:
      'GLP-1 Rx from $129 initial 4-week supply, then $279/month. Branded telehealth: $39 trial, then $129/month with medication separate.',
    pricingDetails: [
      'GLP-1 Rx: $129 initial 4-week supply, then $279/month.',
      'GLP-1 Rx Plus: $149 initial, then $299/month.',
      'Telehealth for branded medication: $39 trial, then $129/month. Medication is separate.',
      'Some programs include medication; branded insurance pathways may not.',
    ],
    membership: { summary: 'Program fee; branded telehealth $39 trial, then $129/month', charged: true },
    medicationPathways: {
      types: ['branded'],
      summary: `FDA-approved brand pathway via telehealth. Medication type in GLP-1 Rx programs: ${VERIFY}.`,
    },
    insuranceSupport: { category: 'verify', summary: VERIFY },
    careModel: 'Clinical support with Noom app behavior-change tools. Not available in every state.',
    careFeatures: ['clinician', 'behavior', 'app', 'included'],
    standsOut: ['Noom app behavior-change and tracking tools.', 'Some programs include medication in the price.'],
    watchFor: [
      'Ask whether the medication in a GLP-1 Rx program is compounded or FDA-approved. Compounded products are not FDA-approved.',
      'The monthly price rises after the initial supply or trial.',
      'Whether medication is included depends on the program.',
      'Not available in every state.',
    ],
  },
  {
    slug: 'hims-hers',
    name: 'Hims & Hers Care+ Weight Loss',
    checkedAt: CHECKED_AT,
    sources: [{ label: 'Hims weight-loss pricing', url: 'https://www.hims.com/weight-loss/pricing' }],
    bestFit: 'Consumers wanting a highly digital experience and transparent separate membership/medication pricing.',
    pricingSummary:
      'Care+ membership plus separate medication. Publicly listed: Wegovy pill from $149/month, Wegovy pen from $199/month, Zepbound KwikPen from $299/month, if prescribed.',
    pricingDetails: [
      'Care+ membership: $39 first month, then $149/month.',
      'Medication is billed separately.',
      'Wegovy pill from $149/month, Wegovy pen from $199/month and Zepbound KwikPen from $299/month, if prescribed.',
      'An active Care+ membership is required.',
    ],
    membership: { summary: '$39 first month, then $149/month', charged: true },
    medicationPathways: { types: ['branded'], summary: 'FDA-approved brand options, including Wegovy and Zepbound.' },
    insuranceSupport: { category: 'verify', summary: VERIFY },
    careModel: `Digital telehealth membership. Clinician and ongoing support details: ${VERIFY}.`,
    careFeatures: [],
    standsOut: ['Highly digital experience.', 'Membership and medication prices are listed separately.'],
    watchFor: [
      'Active Care+ membership is required in addition to medication cost.',
      'Not available in all 50 states.',
      'Prescriptions are not guaranteed.',
    ],
  },
  {
    slug: 'mochi-health',
    name: 'Mochi Health',
    checkedAt: CHECKED_AT,
    sources: [{ label: 'Mochi Health FAQ', url: 'https://joinmochi.com/policies/faqs' }],
    bestFit: 'Consumers comparing insurance-based and self-pay pathways with provider and dietitian access.',
    pricingSummary:
      'Membership plus medication. Compounded semaglutide from $60/month; FDA-approved GLP-1s may be as low as $25 with insurance, or from $149/month self-pay.',
    pricingDetails: [
      'With qualifying insurance: first month free, then $17/month billed annually ($199/year), plus plan cost sharing. Visits billed in network where applicable.',
      'Without insurance: first month free, then $79/month, or as low as $49/month on a 12-month plan.',
      'Medication is separate.',
      'Compounded semaglutide publicly starts at $60/month.',
      'FDA-approved GLP-1s may be as low as $25 with insurance, or self-pay from $149/month.',
      'Prices vary by dose and state and are shown before purchase.',
    ],
    membership: { summary: 'First month free; then $17/month (insured, billed annually) or $49–$79/month (self-pay)', charged: true },
    medicationPathways: {
      types: ['compounded', 'branded'],
      summary: 'Compounded semaglutide (not FDA-approved) and FDA-approved GLP-1s.',
    },
    insuranceSupport: { category: 'help', summary: 'Insurance-based pathway; plan cost sharing applies.' },
    careModel: 'Telehealth with provider and dietitian access.',
    careFeatures: ['clinician', 'dietitian'],
    standsOut: ['Both insurance-based and self-pay pathways.', 'Provider and dietitian access.'],
    watchFor: [
      'Medication is billed separately from membership.',
      'Lower membership prices depend on insurance or a 12-month plan.',
      'Medication price varies by dose and state.',
      'Compounded semaglutide is not FDA-approved.',
    ],
  },
]

export const pathwayLabel = (types: Pathway[]) =>
  types.length === 2 ? 'Compounded and FDA-approved brand' : types[0] === 'compounded' ? 'Compounded (not FDA-approved)' : 'FDA-approved brand'
