import { describe, expect, it } from 'vitest'
import {
  BANDS, LIST_ADVANCED, LIST_BASIC, bandIndex, billedUsers, cleanUsers, quote, sliderPos, usersFromSlider,
} from './volumePricing'

describe('volume pricing', () => {
  it('picks the band from the user count', () => {
    expect(BANDS[bandIndex(5)]!.name).toBe('Team') // under 10 is billed as 10
    expect(BANDS[bandIndex(49)]!.name).toBe('Team')
    expect(BANDS[bandIndex(50)]!.name).toBe('Growth')
    expect(BANDS[bandIndex(110)]!.name).toBe('Growth')
    expect(BANDS[bandIndex(2500)]!.name).toBe('Enterprise Plus')
    expect(BANDS[bandIndex(10000)]!.name).toBe('Strategic')
    expect(BANDS[bandIndex(25000)]!.name).toBe('Strategic')
  })

  it('matches the reference at 110 users, monthly', () => {
    const b = quote(LIST_BASIC, 110, false)
    const a = quote(LIST_ADVANCED, 110, false)
    expect(b.rate).toBe(4.5)
    expect(b.total).toBe(495) // $5,940 a year
    expect(a.rate).toBe(13.5)
    expect(a.total).toBe(1485) // $17,820 a year
  })

  it('takes 10% off for annual prepay', () => {
    expect(quote(LIST_BASIC, 110, true).rate).toBe(4.05)
    expect(quote(LIST_ADVANCED, 10, true).rate).toBe(13.5)
  })

  it('never charges more than the next band minimum', () => {
    // 249 on Basic at $4.50 would be $1,120.50; 250 at $4.00 is $1,000.
    expect(quote(LIST_BASIC, 249, false).total).toBe(1000)
    expect(quote(LIST_BASIC, 250, false).total).toBe(1000)
    expect(quote(LIST_BASIC, 200, false).total).toBe(900)
  })

  it('bills small and very large teams at the edges', () => {
    expect(billedUsers(3)).toBe(10)
    expect(quote(LIST_BASIC, 3, false).total).toBe(50)
    expect(billedUsers(20000)).toBe(10000)
    expect(quote(LIST_BASIC, 20000, false).rate).toBe(2)
  })

  it('cleans typed input', () => {
    expect(cleanUsers('')).toBe(1)
    expect(cleanUsers('0')).toBe(1)
    expect(cleanUsers('110.6')).toBe(111)
    expect(cleanUsers('abc')).toBe(1)
  })

  it('maps the slider both ways', () => {
    expect(sliderPos(10)).toBe(0)
    expect(sliderPos(10000)).toBe(1000)
    expect(usersFromSlider(0)).toBe(10)
    expect(usersFromSlider(1000)).toBe(10000)
    for (const n of [10, 50, 250, 1000, 5000]) expect(usersFromSlider(sliderPos(n))).toBe(n)
  })
})
