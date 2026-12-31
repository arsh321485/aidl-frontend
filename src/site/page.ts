// Runs a page of the website design (src/site/<page>/logic.js) inside a Vue component.
// A page is a class with `state`, `setState` and `__rv0()`, which returns everything its template shows.
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch, type ComputedRef } from 'vue'
import { choice, shown, translatable, type LangId } from './lang'

export type Dict = Record<string, string>
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = any

export class DCLogic {
  props: Any = {}
  state: Any = {}
  __changed: () => void = () => {}
  setState(patch: Any) {
    const next = typeof patch === 'function' ? patch(this.state || {}) : patch
    if (!next) return
    this.state = Object.assign({}, this.state, next)
    this.__changed()
  }
}

// Translates every string in a value (English text is the key); functions and unknown text stay as they are.
export function translate(value: Any, dict: Dict | null, depth = 0): Any {
  if (!dict || value == null) return value
  if (typeof value === 'string') return Object.hasOwn(dict, value) ? dict[value] : value
  if (depth > 7 || typeof value !== 'object') return value
  if (Array.isArray(value)) return value.map((x) => translate(x, dict, depth + 1))
  if (Object.getPrototypeOf(value) !== Object.prototype) return value
  const out: Any = {}
  for (const k in value) out[k] = translate(value[k], dict, depth + 1)
  return out
}

export type DesignPage = {
  title: string
  en: Dict // the template's own texts: { k1: 'English', … }
  css: string
  load: Record<string, () => Promise<unknown>> // import.meta.glob('./tr/*.json')
}

export function useDesignPage(Page: new () => Any, opts: DesignPage) {
  const page = new Page()
  const tick = shallowRef(0)
  const dict = shallowRef<Dict | null>(null)
  // A visitor who chose another language sees the page once its words are here, not a flash of English.
  const ready = ref(choice.value === 'en')

  // The page's own rules (body, a, reduced motion) must not reach the other pages.
  const style = document.createElement('style')
  style.dataset.sitePage = opts.title
  style.textContent = opts.css
  document.head.appendChild(style)

  page.__changed = () => { tick.value++ }
  page.__i18n = () => {
    const all: Record<string, Dict> = { k: opts.en }
    if (dict.value) all[shown.value] = dict.value
    return all
  }

  let wanted: LangId = 'en'
  async function show(id: LangId) {
    wanted = id
    let words: Dict | null = null
    if (id !== 'en') {
      try {
        const file = Object.entries(opts.load).find(([p]) => p.endsWith(`/${id}.json`))
        words = file ? ((await file[1]()) as { default: Dict }).default : null
      } catch (e) {
        console.error('[site] translation did not load:', e)
      }
      if (wanted !== id) return
    }
    dict.value = words
    shown.value = words ? id : 'en'
    ready.value = true
  }
  const stop = watch(choice, show, { immediate: true })
  translatable.value = true

  const v: ComputedRef<Any> = computed(() => {
    void tick.value
    page.state = Object.assign({}, page.state, { lang: shown.value })
    const d = dict.value
    const tx: Dict = {}
    for (const k in opts.en) tx[k] = translate(opts.en[k], d)
    return Object.assign(translate(page.__rv0(), d), { tx, tdir: shown.value === 'ar' ? 'rtl' : 'ltr' })
  })
  const t = (s: string): string => translate(s, dict.value)

  let oldTitle = ''
  onMounted(() => {
    oldTitle = document.title
    document.title = opts.title
    page.componentDidMount?.()
  })
  onBeforeUnmount(() => {
    stop()
    wanted = 'en'
    page.componentWillUnmount?.()
    page.__changed = () => {}
    document.title = oldTitle
    style.remove()
    shown.value = 'en'
    translatable.value = false
  })

  return { v, t, page, ready }
}
