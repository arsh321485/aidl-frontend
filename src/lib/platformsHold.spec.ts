import { afterEach, describe, expect, it, vi } from 'vitest'

// VITE_PLATFORMS_ON_HOLD is read when the module loads, so each case imports a fresh copy.
async function load(hold: string | undefined) {
  vi.resetModules()
  vi.stubEnv('VITE_PLATFORMS_ON_HOLD', hold as string)
  return import('./platforms')
}

afterEach(() => vi.unstubAllEnvs())

describe('platforms on hold', () => {
  it('is off by default: Slack and Teams are live', async () => {
    const p = await load('')
    expect(p.isOnHold('slack')).toBe(false)
    expect(p.getPlatform('slack').soon).toBeFalsy()
    expect(p.getPlatform('teams').soon).toBeFalsy()
  })

  it('puts the listed platforms on "Coming soon" and leaves the others alone', async () => {
    const p = await load(' Slack , teams ')
    expect(p.getPlatform('slack').soon).toBe(true)
    expect(p.getPlatform('teams').soon).toBe(true)
    expect(p.getPlatform('gworkspace').soon).toBeFalsy()
    expect(p.isOnHold('gworkspace')).toBe(false)
  })

  it('can hold just one of them', async () => {
    const p = await load('teams')
    expect(p.getPlatform('teams').soon).toBe(true)
    expect(p.getPlatform('slack').soon).toBeFalsy()
  })
})
