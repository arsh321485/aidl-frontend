// Tawk.to live chat bubble (bottom right). Loaded once, then shown only on the
// pages passed to setTawkVisible(true) — currently the home page (see App.vue).
// IDs come from the Tawk.to embed code: https://embed.tawk.to/<PROPERTY_ID>/<WIDGET_ID>
// and are set as VITE_TAWK_PROPERTY_ID / VITE_TAWK_WIDGET_ID. Without them nothing loads.

type TawkApi = {
  onLoad?: () => void
  showWidget?: () => void
  hideWidget?: () => void
}

declare global {
  interface Window {
    Tawk_API?: TawkApi
    Tawk_LoadStart?: Date
  }
}

const PROPERTY_ID = import.meta.env.VITE_TAWK_PROPERTY_ID as string | undefined
const WIDGET_ID = (import.meta.env.VITE_TAWK_WIDGET_ID as string | undefined) || 'default'

let started = false
let loaded = false
let wantVisible = false

function apply() {
  if (!loaded) return
  const api = window.Tawk_API
  if (wantVisible) api?.showWidget?.()
  else api?.hideWidget?.()
}

function load() {
  if (started || !PROPERTY_ID) return
  started = true
  window.Tawk_API = window.Tawk_API || {}
  window.Tawk_LoadStart = new Date()
  window.Tawk_API.onLoad = () => {
    loaded = true
    apply()
  }
  const s = document.createElement('script')
  s.async = true
  s.src = `https://embed.tawk.to/${PROPERTY_ID}/${WIDGET_ID}`
  s.charset = 'UTF-8'
  s.setAttribute('crossorigin', '*')
  document.head.appendChild(s)
}

export function setTawkVisible(visible: boolean) {
  wantVisible = visible
  if (visible) load()
  apply()
}
