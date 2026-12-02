// "AI policy, built for you" — the "Build my AI policy" form on the Companies
// and Hospitals pages. Public endpoint, no token needed.
// Backend: api/policy_request_views.py (saved as PolicyRequest, emailed to the team, Reply-To = the person).

const API_BASE = (import.meta.env.VITE_API_BASE as string | undefined) || 'http://localhost:8000'

export interface PolicyRequest {
  name: string
  email: string
  role: string
  company: string
  country: string
  employees: string
  needs: string[] // e.g. ['A new AI policy', 'AIDL licences for our employees']
}

// POST /api/policy-request/ — PolicyRequest → {ok: true}. `source` tells the team which page it came from.
export async function sendPolicyRequest(req: PolicyRequest, source: 'companies-page' | 'hospitals-page' = 'companies-page'): Promise<void> {
  let res: Response
  try {
    res = await fetch(`${API_BASE}/api/policy-request/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...req, source }),
    })
  } catch {
    throw new Error('Could not reach the server. Please try again in a moment.')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.detail || 'Could not send your request. Please try again later.')
}
