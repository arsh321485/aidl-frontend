import { describe, expect, it } from 'vitest'
import { licenceSvg, LICENCE_HEIGHT, LICENCE_WIDTH } from './licenceSvg'

const base = { name: 'Your Name', org: 'Your Org', number: 'AIDL-4417-0932', issued: '22/10/2026', expires: '22/10/2027' }

describe('licenceSvg', () => {
  it('shows the holder, licence number and dates, and no status', () => {
    const svg = licenceSvg(base)
    for (const text of ['YOUR NAME', 'ISSUED FOR YOUR ORG', 'AIDL-4417-0932', '22/10/2026', '22/10/2027']) {
      expect(svg).toContain(text)
    }
    expect(svg).not.toMatch(/STATUS|ACTIVE/)
    expect(svg).toContain(`viewBox="0 0 ${LICENCE_WIDTH} ${LICENCE_HEIGHT}"`)
  })

  it('uses the avatar when there is one, else a silhouette', () => {
    expect(licenceSvg({ ...base, avatar: 'data:image/png;base64,AAA' })).toContain('data:image/png;base64,AAA')
    expect(licenceSvg(base)).toContain('#E9E2C6')
  })

  it('escapes what people typed', () => {
    const svg = licenceSvg({ ...base, name: 'A<b>&"C', org: '<script>' })
    expect(svg).not.toContain('<b>')
    expect(svg).not.toContain('<script>')
  })

  it('says who issued it when there is no organisation', () => {
    expect(licenceSvg({ ...base, org: '' })).toContain('ISSUED UNDER THE AIDL PUBLIC REGISTRY')
  })

  it('shrinks a very long name and shortens a very long organisation', () => {
    const long = 'Maximiliana Featherstonehaugh-Cholmondeley De La Cruz'
    expect(licenceSvg({ ...base, name: long })).not.toMatch(/font-size="38"[^>]*>MAXIMILIANA/)
    expect(licenceSvg({ ...base, org: 'O'.repeat(80) })).toContain('…')
  })

  it('draws an Arabic card: Arabic labels, right-to-left, no letter-spacing on Arabic words', () => {
    const svg = licenceSvg({ ...base, name: 'اسمك', org: 'اسم مؤسستك', lang: 'ar' })
    for (const text of ['رخصة قيادة الذكاء الاصطناعي', 'صادرة إلى اسم مؤسستك', '1. الاسم', '4. رقم الرخصة', 'AIDL-4417-0932']) {
      expect(svg).toContain(text)
    }
    expect(svg).not.toContain('AI DRIVING LICENCE')
    expect(svg).toMatch(/direction="rtl" text-anchor="start">رخصة/)
    expect(svg).not.toMatch(/letter-spacing="[^"]*"[^>]*>[^<]*[؀-ۿ]/)
    expect(licenceSvg(base)).not.toContain('direction="rtl"')  // English unchanged
  })
})
