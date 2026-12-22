import { describe, expect, it } from 'vitest'
import {
  BANDS, LIST_ADVANCED, LIST_BASIC, SCHOOL_MODEL, bandIndex, billedUsers, cleanUsers, quote, sliderPos, usersFromSlider,
} from './volumePricing'

describe('volume pricing', () => {
  it('flat pricing: same rate regardless of user count', () => {
    expect(BANDS[bandIndex(1)]!.name).toBe('All sizes')
    expect(BANDS[bandIndex(100)]!.name).toBe('All sizes')
    expect(BANDS[bandIndex(10000)]!.name).toBe('All sizes')
  })

  it('flat $6 Basic and $12 Advanced for any count', () => {
    expect(quote(LIST_BASIC, 1, true).rate).toBe(6)
    expect(quote(LIST_BASIC, 100, true).rate).toBe(6)
    expect(quote(LIST_BASIC, 10000, true).rate).toBe(6)
    expect(quote(LIST_ADVANCED, 1, true).rate).toBe(12)
    expect(quote(LIST_ADVANCED, 5000, true).rate).toBe(12)
  })

  it('total is simply rate × users', () => {
    expect(quote(LIST_BASIC, 100, true).total).toBe(600)
    expect(quote(LIST_ADVANCED, 100, true).total).toBe(1200)
    expect(quote(LIST_BASIC, 1, true).total).toBe(6)
    expect(quote(LIST_ADVANCED, 10000, true).total).toBe(120000)
  })

  it('annual flag is ignored for orgs (always annual)', () => {
    expect(quote(LIST_BASIC, 100, true).rate).toBe(quote(LIST_BASIC, 100, false).rate)
  })

  it('caps at 10,000 users', () => {
    expect(billedUsers(20000)).toBe(10000)
    expect(quote(LIST_BASIC, 20000, true).total).toBe(60000)
  })

  it('cleans typed input', () => {
    expect(cleanUsers('')).toBe(1)
    expect(cleanUsers('0')).toBe(1)
    expect(cleanUsers('110.6')).toBe(111)
    expect(cleanUsers('abc')).toBe(1)
  })

  it('maps the slider both ways', () => {
    expect(sliderPos(1)).toBe(0)
    expect(sliderPos(10000)).toBe(1000)
    expect(usersFromSlider(0)).toBe(1)
    expect(usersFromSlider(1000)).toBe(10000)
  })
})

describe('school pricing (per student per year)', () => {
  const m = SCHOOL_MODEL
  it('matches the proposal: 800 students on Basic is $2.70 each, $2,160 a year', () => {
    expect(m.bands[bandIndex(800, m)]!.name).toBe('Large school')
    expect(quote(m.listBasic, 800, false, m, m.minYearBasic)).toEqual({ rate: 2.7, total: 2160 })
    expect(quote(m.listAdvanced, 800, false, m, m.minYearAdvanced).rate).toBe(4.5)
  })
  it('applies the yearly minimum to small schools', () => {
    expect(quote(m.listBasic, 150, false, m, m.minYearBasic).total).toBe(1000)
    expect(quote(m.listAdvanced, 150, false, m, m.minYearAdvanced).total).toBe(1500)
    expect(quote(m.listBasic, 40, false, m, m.minYearBasic).total).toBe(1000)
  })
  it('never charges more than the next band minimum', () => {
    expect(quote(m.listBasic, 490, false, m, m.minYearBasic).total).toBe(1350)
  })
  it('caps at 50,000 students and maps the slider', () => {
    expect(quote(m.listBasic, 80000, false, m).rate).toBe(1.5)
    expect(sliderPos(100, m)).toBe(0)
    expect(sliderPos(50000, m)).toBe(1000)
    expect(usersFromSlider(1000, m)).toBe(50000)
  })
})
