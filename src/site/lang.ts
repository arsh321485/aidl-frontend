// The website's language. `choice` is what the visitor picked (kept in localStorage as aidl-lang);
// `shown` is the language on screen now. Only the pages built with useDesignPage are translated, so
// on Schools, Privacy, Terms and Support the header and footer stay English.
import { ref, watch } from 'vue'

export const LANGS = [
  { id: 'en', name: 'English', short: 'EN' },
  { id: 'ar', name: 'العربية', short: 'ع' },
  { id: 'hi', name: 'हिन्दी', short: 'हि' },
  { id: 'es', name: 'Español', short: 'ES' },
  { id: 'fr', name: 'Français', short: 'FR' },
] as const
export type LangId = (typeof LANGS)[number]['id']

const KEY = 'aidl-lang'
const isLang = (v: unknown): v is LangId => LANGS.some((l) => l.id === v)

function saved(): LangId {
  try {
    const v = localStorage.getItem(KEY)
    return isLang(v) ? v : 'en'
  } catch { return 'en' }
}

export const choice = ref<LangId>(saved())
export const shown = ref<LangId>('en')
// True while a translated page is open: the header then offers the language menu.
export const translatable = ref(false)

export function pickLang(id: LangId) {
  choice.value = id
  try { localStorage.setItem(KEY, id) } catch { /* private window */ }
}

watch(shown, (id) => { document.documentElement.lang = id })
