// Volume-band pricing shared by the Companies (/home) and Hospitals pricing sections.
// Source: "AIDL Pricing — Organizations & Hospitals.html" (Sir's pricing reference, Dec 2026).
// The user count picks one band; that band's rate applies to every user, not just the extra ones.

export type Band = { name: string; from: number; to: number; discount: number }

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

const round2 = (x: number) => Math.round(x * 100) / 100

export const usd = (x: number) => '$' + x.toFixed(2)
export const usd0 = (x: number) => '$' + Math.round(x).toLocaleString('en-US')

/** People typed into the box, as a whole number of at least 1. */
export function cleanUsers(raw: unknown): number {
  return Math.max(1, Math.round(Number(raw) || 1))
}

/** How many users are billed: under 10 counts as 10, over 10,000 is capped. */
export function billedUsers(n: number): number {
  return Math.min(Math.max(n, MIN_USERS), MAX_USERS)
}

export function bandIndex(n: number): number {
  const billed = billedUsers(n)
  let idx = 0
  BANDS.forEach((b, i) => { if (billed >= b.from) idx = i })
  return idx
}

/** Per-user rate in a band, after the band discount and the annual saving. */
export function bandRate(list: number, idx: number, annual: boolean): number {
  return round2(round2(list * (1 - BANDS[idx]!.discount)) * (annual ? ANNUAL_FACTOR : 1))
}

/**
 * Rate and monthly total for n people. The total never goes above the next band's
 * minimum ("adding people never costs more": 249 on Basic costs the same as 250).
 */
export function quote(list: number, n: number, annual: boolean): { rate: number; total: number } {
  const idx = bandIndex(n)
  const billed = billedUsers(n)
  const rate = bandRate(list, idx, annual)
  let total = rate * billed
  if (idx < BANDS.length - 1) total = Math.min(total, BANDS[idx + 1]!.from * bandRate(list, idx + 1, annual))
  return { rate, total }
}

// The slider runs 0..1000 on a log scale from 10 to 10,000 people.
export function sliderPos(n: number): number {
  return Math.round((1000 * Math.log(billedUsers(n) / MIN_USERS)) / Math.log(MAX_USERS / MIN_USERS))
}

export function usersFromSlider(pos: number): number {
  const raw = MIN_USERS * Math.pow(MAX_USERS / MIN_USERS, pos / 1000)
  const step = raw < 100 ? 1 : raw < 1000 ? 10 : 50
  return Math.round(raw / step) * step
}
