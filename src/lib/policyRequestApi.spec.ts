import { afterEach, describe, expect, it, vi } from 'vitest'
import { sendPolicyRequest } from './policyRequestApi'

const req = { name: 'A', email: 'a@b.co', role: 'Other', company: 'C', country: '', employees: 'Under 500', needs: ['x'] }

function mockFetch() {
  const fetch = vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 }))
  vi.stubGlobal('fetch', fetch)
  return fetch
}

afterEach(() => vi.unstubAllGlobals())

describe('sendPolicyRequest', () => {
  it('marks requests from the Companies page by default', async () => {
    const fetch = mockFetch()
    await sendPolicyRequest(req)
    const [url, init] = fetch.mock.calls[0] as unknown as [string, RequestInit]
    expect(url).toMatch(/\/api\/policy-request\/$/)
    expect(JSON.parse(init.body as string)).toEqual({ ...req, source: 'companies-page' })
  })

  it('marks requests from the Hospitals page', async () => {
    const fetch = mockFetch()
    await sendPolicyRequest(req, 'hospitals-page')
    const [, init] = fetch.mock.calls[0] as unknown as [string, RequestInit]
    expect(JSON.parse(init.body as string).source).toBe('hospitals-page')
  })

  it('shows the server message on an error', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ detail: 'Enter a valid work email.' }), { status: 400 })))
    await expect(sendPolicyRequest(req)).rejects.toThrow('Enter a valid work email.')
  })
})
