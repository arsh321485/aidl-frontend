// Rewards for license holders (backend api/rewards.py). People arrive from their license message
// ("🎁 Your rewards") with ?token=<rewards-only token, 24h>; the page keeps it in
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

export interface DealSite {
  name: string
  link: string
  type: string
  note: string
}

export interface RewardsInfo {
  name: string
  licence_status: 'ACTIVE' | 'NOT_ISSUED' | 'EXPIRED' | 'SUSPENDED'
  licence_number: string
  expires_at?: string | null
  offers: RewardOffer[]
  country?: string // the country the codes are for ('' = unknown: only codes for every country)
  country_name?: string
  deal_sites?: DealSite[]
  message: string // why there are no offers (license not valid); '' when active
}

export class RewardsError extends Error {}

export const EXPIRED_LINK = 'This link has expired. Open “Your rewards” again from your license message.'

export function saveToken(token: string) {
  try { sessionStorage.setItem(TOKEN_KEY, token) } catch (e) {}
}

function token(): string {
  try { return sessionStorage.getItem(TOKEN_KEY) || '' } catch (e) { return '' }
}

export const hasToken = () => !!token()

// People don't pick a country: the backend uses the one from their sign-up, else their company's.
// This guess from the browser is only used when neither is known.

// Time zones of the countries the rewards page knows (backend api/deal_sites.py COUNTRIES).
const ZONES: Record<string, string> = {
  'Asia/Kolkata': 'IN', 'Asia/Calcutta': 'IN', 'Asia/Dubai': 'AE', 'Asia/Riyadh': 'SA', 'Asia/Kuwait': 'KW',
  'Asia/Bahrain': 'BH', 'Asia/Qatar': 'QA', 'Asia/Muscat': 'OM', 'Asia/Amman': 'JO', 'Asia/Baghdad': 'IQ',
  'Asia/Beirut': 'LB', 'Africa/Cairo': 'EG', 'Africa/Casablanca': 'MA', 'Africa/Johannesburg': 'ZA',
  'Asia/Karachi': 'PK', 'Asia/Dhaka': 'BD', 'Asia/Colombo': 'LK', 'Asia/Kathmandu': 'NP', 'Asia/Katmandu': 'NP',
  'Europe/London': 'GB', 'Europe/Dublin': 'IE', 'Europe/Berlin': 'DE', 'Europe/Vienna': 'AT', 'Europe/Paris': 'FR',
  'Europe/Madrid': 'ES', 'Europe/Rome': 'IT', 'Europe/Amsterdam': 'NL', 'Europe/Warsaw': 'PL', 'Europe/Stockholm': 'SE',
  'Europe/Athens': 'GR',
  'Asia/Singapore': 'SG', 'Asia/Kuala_Lumpur': 'MY', 'Asia/Manila': 'PH', 'Asia/Jakarta': 'ID', 'Asia/Bangkok': 'TH',
  'Asia/Ho_Chi_Minh': 'VN', 'Asia/Saigon': 'VN', 'Asia/Hong_Kong': 'HK', 'Asia/Taipei': 'TW', 'Asia/Seoul': 'KR',
  'Asia/Shanghai': 'CN', 'Asia/Tokyo': 'JP', 'Australia/Sydney': 'AU', 'Australia/Melbourne': 'AU',
  'Australia/Brisbane': 'AU', 'Australia/Perth': 'AU', 'Australia/Adelaide': 'AU', 'Pacific/Auckland': 'NZ',
  'America/Toronto': 'CA', 'America/Vancouver': 'CA', 'America/Mexico_City': 'MX', 'America/Sao_Paulo': 'BR',
  'America/New_York': 'US', 'America/Chicago': 'US', 'America/Denver': 'US', 'America/Los_Angeles': 'US',
  'America/Phoenix': 'US', 'America/Anchorage': 'US', 'Pacific/Honolulu': 'US',
}

function guessCountry(): string {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (zone && ZONES[zone]) return ZONES[zone]
  } catch (e) {}
  // e.g. "en-IN": the region part of the browser's language
  for (const lang of navigator.languages || [navigator.language]) {
    const region = (lang || '').split('-')[1]
    if (region && region.length === 2) return region.toUpperCase()
  }
  return ''
}

export async function getRewards(country = guessCountry()): Promise<RewardsInfo> {
  let res: Response
  try {
    res = await fetch(`${API_BASE}/api/rewards/?token=${encodeURIComponent(token())}&country=${encodeURIComponent(country)}`)
  } catch (e) {
    throw new RewardsError('Could not reach the server. Check your connection and try again.')
  }
  const data = await res.json().catch(() => ({}))
  if (res.status === 401) throw new RewardsError(EXPIRED_LINK)
  if (!res.ok) throw new RewardsError(String((data as Record<string, unknown>).detail || 'Something went wrong. Please try again.'))
  return data as RewardsInfo
}
