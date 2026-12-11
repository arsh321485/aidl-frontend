// Rewards for licence holders (backend api/rewards.py). People arrive from their licence message
// ("🎁 See your rewards") with ?token=<rewards-only token, 24h>; the page keeps it in
// sessionStorage for this tab only, like the avatar page (avatarApi.ts).

const API_BASE = (import.meta.env.VITE_API_BASE || 'http://localhost:8000').replace(/\/$/, '')
const TOKEN_KEY = 'aidl_rewards_token'

export interface RewardOffer {
  id: string
  brand: string
  title: string
  description: string
  code: string
  link: string
  ends_at: string | null
}

export interface RewardsInfo {
  name: string
  licence_status: 'ACTIVE' | 'NOT_ISSUED' | 'EXPIRED' | 'SUSPENDED'
  licence_number: string
  expires_at?: string | null
  offers: RewardOffer[]
  message: string // why there are no offers (licence not valid); '' when active
}

export class RewardsError extends Error {}

export const EXPIRED_LINK = 'This link has expired. Open “See your rewards” again from your licence message.'

export function saveToken(token: string) {
  try { sessionStorage.setItem(TOKEN_KEY, token) } catch (e) {}
}

function token(): string {
  try { return sessionStorage.getItem(TOKEN_KEY) || '' } catch (e) { return '' }
}

export const hasToken = () => !!token()

export async function getRewards(): Promise<RewardsInfo> {
  let res: Response
  try {
    res = await fetch(`${API_BASE}/api/rewards/?token=${encodeURIComponent(token())}`)
  } catch (e) {
    throw new RewardsError('Could not reach the server. Check your connection and try again.')
  }
  const data = await res.json().catch(() => ({}))
  if (res.status === 401) throw new RewardsError(EXPIRED_LINK)
  if (!res.ok) throw new RewardsError(String((data as Record<string, unknown>).detail || 'Something went wrong. Please try again.'))
  return data as RewardsInfo
}
