import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, type App } from 'vue'

const page = vi.hoisted(() => ({ query: {} as Record<string, string>, replace: vi.fn() }))
vi.mock('vue-router', () => ({
  useRoute: () => ({ query: page.query }),
  useRouter: () => ({ replace: page.replace }),
}))
// The site's header and footer need the real router; this spec is about the rewards.
vi.mock('../components/SiteNav.vue', () => ({ default: { render: () => null } }))
vi.mock('../components/SiteFooter.vue', () => ({ default: { render: () => null } }))

import RewardsView from './RewardsView.vue'

const offer = (id: string, ends_at: string | null) => ({
  id, brand: `Shop ${id}`, title: '10% off', description: '', code: `CODE-${id}`, link: 'https://example.com', ends_at,
})
const body = (extra: Record<string, unknown> = {}) => ({
  name: 'Jordan Ellis', licence_status: 'ACTIVE', licence_number: 'AIDL-4417-0932', expires_at: '2027-10-22T00:00:00',
  country: 'IN', country_name: 'India', offers: [], message: '', ...extra,
})
const reply = (status: number, data: unknown) =>
  vi.fn(async (_url: string) => ({ ok: status < 400, status, json: async () => data }))

let app: App | null = null
let el: HTMLElement

async function open(query: Record<string, string>, fetcher: ReturnType<typeof reply>) {
  page.query = query
  vi.stubGlobal('fetch', fetcher)
  el = document.createElement('div')
  document.body.appendChild(el)
  app = createApp(RewardsView)
  app.mount(el)
  await vi.waitFor(() => expect(el.textContent).not.toContain('Loading your rewards'))
}

describe('RewardsView', () => {
  beforeEach(() => {
    sessionStorage.clear()
    page.replace.mockClear()
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 25, 15, 0) })
  })
  afterEach(() => {
    app?.unmount()
    el?.remove()
    app = null
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('sends the token to the rewards API, takes it out of the address, and shows the codes', async () => {
    const fetcher = reply(200, body({ offers: [offer('a', null)] }))
    await open({ token: 'tok en' }, fetcher)
    expect(fetcher.mock.calls[0]![0]).toContain('/api/rewards/?token=tok%20en&country=')
    expect(page.replace).toHaveBeenCalledWith({ path: '/rewards', query: {} })
    expect(el.textContent).toContain('CODE-a')
    expect(el.textContent).toContain('India')
  })

  it('counts calendar days until a code ends', async () => {
    const at = (day: number, hour: number) => new Date(2026, 11, day, hour).toISOString()
    await open({ token: 't' }, reply(200, body({ offers: [offer('a', at(25, 23)), offer('b', at(26, 9)), offer('c', at(28, 9))] })))
    const badges = [...el.querySelectorAll('.rw-badges')].map((b) => b.textContent!.replace(/\s+/g, ' ').trim())
    expect(badges).toEqual(['Ends today', 'Ends in 1 day', 'Ends in 3 days'])
  })

  it('shows no codes without a valid license, and says how to reopen an old link', async () => {
    await open({ token: 't' }, reply(200, body({ licence_status: 'EXPIRED', message: 'Rewards are paused.' })))
    expect(el.textContent).toContain('Rewards are paused.')
    app!.unmount()
    el.remove()
    await open({ token: 't' }, reply(401, { detail: 'expired' }))
    expect(el.textContent).toContain('Open “Your rewards” again')
  })
})
