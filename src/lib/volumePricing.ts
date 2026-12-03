// Volume-band pricing shared by the Companies (/home), Hospitals and Schools pricing sections.
// Companies & Hospitals: "AIDL Pricing — Organizations & Hospitals.html" (Sir's reference, Dec 2026):
//   per user per month, monthly or annual prepay.
// Schools: per student per year, annual only, with a yearly minimum (proposal, Dec 2026 — not live yet).
// The head count picks one band; that band's rate applies to everyone, not just the extra people.

export type Band = { name: string; from: number; to: number; discount: number }

export type PriceModel = {
  bands: Band[]
  listBasic: number
  listAdvanced: number
  min: number // fewer people are billed as this many
  max: number // more people get a custom contract
  presets: number[]
  /** Smallest yearly bill per plan (schools); 0 = none. */
  minYearBasic: number
  minYearAdvanced: number
}

export const BANDS: Band[] = [
  { name: 'Team', from: 10, to: 49, discount: 0 },
  { name: 'Growth', from: 50, to: 249, discount: 0.1 },
  { name: 'Business', from: 250, to: 499, discount: 0.2 },
  { name: 'Scale', from: 500, to: 999, discount: 0.3 },
  { name: 'Enterprise', from: 1000, to: 2499, discount: 0.4 },
  { name: 'Enterprise Plus', from: 2500, to: 4999, discount: 0.5 },
  { name: 'Strategic', from: 5000, to: 10000, discount: 0.6 },
]

export const LIST_BASIC = 5 // $ per user / month
export const LIST_ADVANCED = 15
export const ANNUAL_FACTOR = 0.9 // annual prepay saves 10%
export const MIN_USERS = 10 // fewer people are billed as 10
export const MAX_USERS = 10000 // more people get a custom contract
export const PRESETS = [10, 50, 250, 500, 1000, 2500, 5000, 10000]

/** Companies and Hospitals: $ per user per month. */
export const ORG_MODEL: PriceModel = {
  bands: BANDS, listBasic: LIST_BASIC, listAdvanced: LIST_ADVANCED,
  min: MIN_USERS, max: MAX_USERS, presets: PRESETS, minYearBasic: 0, minYearAdvanced: 0,
}

/** Schools: $ per student per year, staff free, annual billing only. */
export const SCHOOL_MODEL: PriceModel = {
  bands: [
    { name: 'School', from: 100, to: 499, discount: 0 },
    { name: 'Large school', from: 500, to: 999, discount: 0.1 },
    { name: 'Campus', from: 1000, to: 2499, discount: 0.2 },
    { name: 'District', from: 2500, to: 9999, discount: 0.35 },
    { name: 'Large district', from: 10000, to: 50000, discount: 0.5 },
  ],
  listBasic: 3,
  listAdvanced: 5,
  min: 100,
  max: 50000,
  presets: [100, 250, 500, 1000, 2500, 5000, 10000, 50000],
  minYearBasic: 1000,
  minYearAdvanced: 1500,
}

const round2 = (x: number) => Math.round(x * 100) / 100

export const usd = (x: number) => '$' + x.toFixed(2)
export const usd0 = (x: number) => '$' + Math.round(x).toLocaleString('en-US')

/** People typed into the box, as a whole number of at least 1. */
export function cleanUsers(raw: unknown): number {
  return Math.max(1, Math.round(Number(raw) || 1))
}

/** How many people are billed: below the minimum counts as the minimum, above the maximum is capped. */
export function billedUsers(n: number, m: PriceModel = ORG_MODEL): number {
  return Math.min(Math.max(n, m.min), m.max)
}

export function bandIndex(n: number, m: PriceModel = ORG_MODEL): number {
  const billed = billedUsers(n, m)
  let idx = 0
  m.bands.forEach((b, i) => { if (billed >= b.from) idx = i })
  return idx
}

/** Per-person rate in a band, after the band discount and (orgs only) the annual saving. */
export function bandRate(list: number, idx: number, annual: boolean, m: PriceModel = ORG_MODEL): number {
  return round2(round2(list * (1 - m.bands[idx]!.discount)) * (annual ? ANNUAL_FACTOR : 1))
}

/**
 * Rate and total for n people (per month for orgs, per year for schools). The total never goes
 * above the next band's minimum ("adding people never costs more": 249 on Basic costs the same as 250),
 * and never below the plan's yearly minimum (schools).
 */
export function quote(list: number, n: number, annual: boolean, m: PriceModel = ORG_MODEL, minTotal = 0): { rate: number; total: number } {
  const idx = bandIndex(n, m)
  const billed = billedUsers(n, m)
  const rate = bandRate(list, idx, annual, m)
  let total = rate * billed
  if (idx < m.bands.length - 1) total = Math.min(total, m.bands[idx + 1]!.from * bandRate(list, idx + 1, annual, m))
  return { rate, total: Math.max(total, minTotal) }
}

// The slider runs 0..1000 on a log scale from the model's min to max.
export function sliderPos(n: number, m: PriceModel = ORG_MODEL): number {
  return Math.round((1000 * Math.log(billedUsers(n, m) / m.min)) / Math.log(m.max / m.min))
}

export function usersFromSlider(pos: number, m: PriceModel = ORG_MODEL): number {
  const raw = m.min * Math.pow(m.max / m.min, pos / 1000)
  const step = raw < 100 ? 1 : raw < 1000 ? 10 : 50
  return Math.round(raw / step) * step
}
