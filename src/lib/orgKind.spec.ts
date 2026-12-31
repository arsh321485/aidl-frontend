import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const fire = vi.hoisted(() => vi.fn())
vi.mock('sweetalert2', () => ({
  default: { fire, close: vi.fn(), showLoading: vi.fn(), DismissReason: { cancel: 'cancel', close: 'close', esc: 'esc' } },
}))
import { addToPlatform, type PlatformId } from './platforms'

const urls: string[] = []
beforeEach(() => {
  urls.length = 0
  vi.stubGlobal('fetch', vi.fn(async (url: string) => {
    urls.push(String(url))
    return { ok: true, status: 200, json: async () => ({ auth_url: '#signed-in' }) }
  }))
})
afterEach(() => { vi.unstubAllGlobals(); fire.mockReset() })

const asked = () => fire.mock.calls.filter(([o]) => /kind of organization/.test(o.title)).length

describe('company or hospital, asked once at sign-up', () => {
  it.each(['slack', 'teams', 'gworkspace'] as PlatformId[])('%s: the answer goes with the login', async (id) => {
    fire.mockResolvedValueOnce({ isDenied: true })
    await addToPlatform(id)
    expect(asked()).toBe(1)
    expect(new URL(urls[0]!).searchParams.get('sector')).toBe('hospital')
    fire.mockResolvedValueOnce({ isConfirmed: true })
    await addToPlatform(id)
    expect(new URL(urls[1]!).searchParams.get('sector')).toBe('company')
  })

  it('closing the question starts nothing', async () => {
    fire.mockResolvedValueOnce({ isDismissed: true })
    await addToPlatform('teams')
    expect(urls).toEqual([])
  })

  it.each([['company', 'gworkspace'], ['hospital', 'gworkspace'], ['company', 'slack'], ['hospital', 'teams']] as const)(
    'a %s page opens %s for it without asking', async (kind, id) => {
      await addToPlatform(id, kind)
      expect(asked()).toBe(0)
      expect(new URL(urls[0]!).searchParams.get('sector')).toBe(kind)
    })

  it('the Schools page: Google Workspace opens its school version, Google Classroom opens Classroom', async () => {
    await addToPlatform('gworkspace', 'school')
    await addToPlatform('gclassroom', 'school')
    expect(asked()).toBe(0)
    expect(urls).toHaveLength(2)
    expect(urls[0]).toContain('/api/google-workspace/login/?sector=school')
    expect(urls[1]).toContain('/api/google-classroom/login/')
  })

  it('answering School for Google Workspace opens its school version; ✕ starts nothing', async () => {
    fire.mockResolvedValueOnce({ isDismissed: true, dismiss: 'close' })
    await addToPlatform('gworkspace')
    expect(urls).toEqual([])
    fire.mockResolvedValueOnce({ isDismissed: true, dismiss: 'cancel' })
    await addToPlatform('gworkspace')
    expect(urls).toHaveLength(1)
    expect(urls[0]).toContain('/api/google-workspace/login/?sector=school')
  })

  it('Google Classroom is not asked', async () => {
    await addToPlatform('gclassroom')
    expect(asked()).toBe(0)
    expect(urls[0]).not.toContain('sector')
  })
})
