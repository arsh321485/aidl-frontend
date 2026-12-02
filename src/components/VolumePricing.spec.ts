import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h, nextTick, type App } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import VolumePricing from './VolumePricing.vue'

// (@vue/test-utils can't load under this project's Vue 3.6 beta, so the component is mounted with Vue itself.)

let app: App | null = null
let host: HTMLElement | null = null

async function mount(props: { audience: 'companies' | 'hospitals'; planHref: string; policyHref: string }) {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:p(.*)*', component: { render: () => null } }] })
  host = document.createElement('div')
  document.body.appendChild(host)
  app = createApp({ render: () => h(VolumePricing, props) })
  app.use(router)
  app.mount(host)
  await router.isReady()
  await nextTick()
  return host
}

const text = (el: Element | null | undefined) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim()
const quotes = (root: HTMLElement) => [...root.querySelectorAll('.vp-q strong')].map(text)
const preset = (root: HTMLElement, label: string) =>
  [...root.querySelectorAll<HTMLButtonElement>('.vp-presets button')].find((b) => text(b) === label)!

afterEach(() => {
  app?.unmount()
  host?.remove()
  app = null
  host = null
})

describe('VolumePricing', () => {
  it('starts at 250 people in the Business band', async () => {
    const root = await mount({ audience: 'companies', planHref: '#start', policyHref: '#policy' })
    expect(text(root.querySelector('.vp-band b'))).toBe('Business')
    expect(quotes(root)).toEqual(['$4.00', '$12.00'])
    expect(text(root.querySelector('tr.vp-on td'))).toBe('Business')
    expect(root.querySelectorAll('.vp-table tbody tr')).toHaveLength(8) // 7 bands + Custom
  })

  it('updates prices when a size is picked and billing changes', async () => {
    const root = await mount({ audience: 'companies', planHref: '#start', policyHref: '#policy' })
    preset(root, '50').click()
    await nextTick()
    expect(text(root.querySelector('.vp-band b'))).toBe('Growth')
    expect(quotes(root)).toEqual(['$4.50', '$13.50'])
    expect(text(root.querySelector('.vp-q b'))).toBe('$225 per month')

    const annual = [...root.querySelectorAll<HTMLButtonElement>('.vp-bill button')][1]!
    annual.click()
    await nextTick()
    expect(quotes(root)).toEqual(['$4.05', '$12.15'])
    expect(text(root.querySelector('.vp-q span:last-child'))).toBe('$2,430 per year, paid up front')
  })

  it('handles typed sizes under 10 and over 10,000', async () => {
    const root = await mount({ audience: 'companies', planHref: '#start', policyHref: '#policy' })
    const input = root.querySelector<HTMLInputElement>('.vp-num')!
    input.value = '3'
    input.dispatchEvent(new Event('input'))
    await nextTick()
    expect(text(root.querySelector('.vp-calc .vp-note'))).toContain('Under 10 people')
    expect(text(root.querySelector('.vp-q b'))).toBe('$50 per month')

    input.value = '20000'
    input.dispatchEvent(new Event('input'))
    await nextTick()
    expect(text(root.querySelector('.vp-band b'))).toBe('Custom')
    expect(text(root.querySelector('.vp-q b'))).toBe('Custom contract')
    expect(root.querySelector('tr.vp-custom')!.classList.contains('vp-on')).toBe(true)
  })

  it('moves with the slider', async () => {
    const root = await mount({ audience: 'companies', planHref: '#start', policyHref: '#policy' })
    const range = root.querySelector<HTMLInputElement>('.vp-range')!
    range.value = '1000'
    range.dispatchEvent(new Event('input'))
    await nextTick()
    expect(root.querySelector<HTMLInputElement>('.vp-num')!.value).toBe('10000')
    expect(text(root.querySelector('.vp-band b'))).toBe('Strategic')
  })

  it('uses company wording and in-page links on the Companies page', async () => {
    const root = await mount({ audience: 'companies', planHref: '#start', policyHref: '#policy' })
    expect(text(root.querySelector('.vp-count span'))).toBe('employees')
    expect(text(root.querySelector('.vp-plan li'))).toBe('Company AI Policy template')
    expect(text(root.querySelector('.vp-buy h4'))).toBe('Buying the way companies buy')
    const ctas = [...root.querySelectorAll<HTMLAnchorElement>('.vp-plan .vp-btn')]
    expect(ctas.map(text)).toEqual(['Start a trial', 'Choose Basic', 'Choose Advanced →'])
    expect(ctas.every((a) => a.getAttribute('href') === '#start')).toBe(true)
    expect(root.querySelector('.vp-buy .vp-y')!.getAttribute('href')).toBe('#policy')
  })

  it('uses hospital wording and route links on the Hospitals page', async () => {
    const root = await mount({ audience: 'hospitals', planHref: '/home#start', policyHref: '#policy' })
    expect(text(root.querySelector('.vp-count span'))).toBe('clinical and non-clinical staff')
    expect(text(root.querySelector('.vp-plan li'))).toBe('Hospital AI Policy template')
    expect(text(root.querySelector('.vp-buy h4'))).toBe('Buying the way hospitals buy')
    expect([...root.querySelectorAll('.vp-plan .vp-btn')].every((a) => a.getAttribute('href') === '/home#start')).toBe(true)
    expect(root.querySelector('.vp-buy .vp-y')!.getAttribute('href')).toBe('#policy')
  })

  it('"Talk to us" falls back to email when the chat is not loaded', async () => {
    const root = await mount({ audience: 'companies', planHref: '#start', policyHref: '#policy' })
    const talk = [...root.querySelectorAll<HTMLAnchorElement>('.vp-buy .vp-btn')].find((a) => text(a).startsWith('Over 10,000'))!
    expect(talk.getAttribute('href')).toBe('mailto:billing@aidrivinglicence.ai')
    // Record what the component did, then stop jsdom from following the mailto link.
    let preventedByComponent: boolean | null = null
    const spy = (e: Event) => { preventedByComponent = e.defaultPrevented; e.preventDefault() }
    document.addEventListener('click', spy)
    talk.dispatchEvent(new MouseEvent('click', { cancelable: true, bubbles: true }))
    document.removeEventListener('click', spy)
    expect(preventedByComponent).toBe(false)
  })
})
