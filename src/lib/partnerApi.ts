const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

export interface PartnerPayload {
  submittedAt: string
  language: string
  source: string
  name: string
  jobTitle: string
  email: string
  phone: string
  company: string
  website: string
  countryCode: string
  country: string
  businessType: string
  businessTypeLabel: string
  activeCustomers: string
  territory: string
  products: string[]
  productNames: string[]
  expectedYearOneLicences: string
  message: string
  consent: boolean
  company_url?: string // honeypot
}

export async function submitPartnerApplication(data: PartnerPayload): Promise<{ ok: boolean }> {
  const res = await fetch(`${API_BASE}/api/partner-applications/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Something went wrong.' }))
    throw err
  }
  return res.json()
}
