// The AI Driving Licence as inline SVG (design E:\licence_latest.png) — the same
// card the AIDL server draws as a PNG for Slack and Teams
// (aidl-backend/api/licence_image.py): change both together. The licence shows
// no status; that's kept on the account (licensing.licence_status).

import aidlLogoUrl from '../assets/images/aidl-logo-licence.png'

export interface LicenceData {
  name: string
  org?: string
  number: string
  issued: string
  expires: string
  renewed?: string
  logo?: string
  avatar?: string | null
  // Panel colour (default navy; several colours = a gradient), text colour,
  // accent (title, seal, road line) and licence-number colour.
  bg?: string | string[]
  ink?: string
  accent?: string
  numColor?: string
  // 'ar': Arabic labels, mirrored right-to-left layout (the home page in Arabic).
  lang?: 'en' | 'ar'
}

// Card wording per language. Arabic fonts: the home page's Arabic layer
// (public/i18n/aidl-i18n.js) serves Arabic glyphs under "Bungee" and "Space Grotesk".
const WORDS = {
  en: { title: 'AI DRIVING LICENCE', issuedFor: 'ISSUED FOR ', registry: 'ISSUED UNDER THE AIDL PUBLIC REGISTRY',
        name: '1. NAME', issued: '2. ISSUED', renewed: '3. RENEWED', valid: '3. VALID UNTIL', validR: '4. VALID UNTIL',
        number: '4. LICENCE NO.', numberR: '5. LICENCE NO.',
        aria: (n: string, no: string) => `AI Driving Licence for ${n}, ${no}` },
  ar: { title: 'رخصة قيادة الذكاء الاصطناعي', issuedFor: 'صادرة إلى ', registry: 'صادرة ضمن سجل AIDL العام',
        name: '1. الاسم', issued: '2. تاريخ الإصدار', renewed: '3. التجديد', valid: '3. تاريخ الانتهاء', validR: '4. تاريخ الانتهاء',
        number: '4. رقم الرخصة', numberR: '5. رقم الرخصة',
        aria: (n: string, no: string) => `رخصة قيادة الذكاء الاصطناعي لـ ${n}، ${no}` },
}

const CARD_W = 800, CARD_H = 470, SHADOW = 13
export const LICENCE_WIDTH = CARD_W + SHADOW
export const LICENCE_HEIGHT = CARD_H + SHADOW

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

// Shrinks text that would run past its space (rough width per character).
function fitted(content: string, size: number, perChar: number, room: number) {
  return Math.max(14, Math.min(size, Math.floor(room / (Math.max(content.length, 1) * perChar))))
}

export function licenceSvg(o: LicenceData): string {
  const W = CARD_W, H = CARD_H
  const dark = '#14140F', ink = o.ink || '#E8EEF7', accent = o.accent || '#FFCC00', numColor = o.numColor || accent
  const gradId = 'lpl-bg-' + o.number.replace(/[^\w-]/g, '')
  const bgFill = Array.isArray(o.bg) ? `url(#${gradId})` : o.bg || '#16233A'
  const gradient = Array.isArray(o.bg)
    ? `<linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1">` +
      o.bg.map((c, i, a) => `<stop offset="${i / (a.length - 1)}" stop-color="${c}"/>`).join('') + '</linearGradient>'
    : ''
  const ar = o.lang === 'ar', w = WORDS[ar ? 'ar' : 'en']
  const sans = ar ? 'font-family="Space Grotesk, Tahoma, Arial, sans-serif"' : 'font-family="Arial, Helvetica, sans-serif"'
  const heavy = ar ? 'font-family="Bungee, Tahoma, Arial, sans-serif" font-weight="400"'
    : 'font-family="Arial Black, Arial, sans-serif" font-weight="900"'
  const mono = 'font-family="Courier New, monospace" font-weight="700"'
  // Arabic: mirrored x, right-aligned. Words run right-to-left; numbers and dates stay left-to-right.
  // No letter-spacing in Arabic: it breaks the joined letters apart.
  const X = (px: number) => (ar ? W - px : px)
  const words = ar ? ' direction="rtl" text-anchor="start"' : ''
  const digits = ar ? ' text-anchor="end"' : ''
  const spaced = (v: string) => (ar ? '' : ` letter-spacing="${v}"`)
  const text = (px: number, py: number, size: number, font: string, fill: string, content: string, extra = '') =>
    `<text x="${X(px)}" y="${py}" ${font} font-size="${size}" fill="${fill}"${extra}>${esc(content)}</text>`
  const label = (px: number, py: number, content: string) =>
    text(px, py, 13, sans + ' font-weight="700"', ink, content, ` fill-opacity=".62"${spaced('1.2')}${words}`)

  const name = o.name.toUpperCase()
  let who = o.org ? w.issuedFor + o.org.toUpperCase() : w.registry
  if (who.length > 44) who = who.slice(0, 43).trimEnd() + '…'

  // Holder photo: the avatar, otherwise a passport-style silhouette.
  const photo = o.avatar
    ? `<image href="${esc(o.avatar)}" x="40" y="148" width="150" height="188" clip-path="url(#lpl-ph)"/>`
    : '<rect x="40" y="148" width="150" height="188" fill="#E9E2C6" clip-path="url(#lpl-ph)"/><circle cx="115" cy="222" r="38" fill="#8a8468"/>' +
      '<path d="M50 336 C 54 280, 84 268, 115 268 C 146 268, 176 280, 180 336 Z" fill="#8a8468"/>'
  // Arabic: the photo and the logo move to the right edge (same drawing, shifted; the face isn't flipped).
  const photoShift = ar ? ` transform="translate(${W - 230} 0)"` : ''
  const logoShift = ar ? ` transform="translate(${W - 128} 0)"` : ''

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LICENCE_WIDTH} ${LICENCE_HEIGHT}" direction="ltr" style="direction:ltr" role="img" aria-label="${esc(w.aria(o.name, o.number))}">` +
    '<defs>' +
      `<clipPath id="lpl-card"><rect x="3" y="3" width="${W - 6}" height="${H - 6}" rx="24"/></clipPath>` +
      '<clipPath id="lpl-ph"><rect x="40" y="148" width="150" height="188" rx="10"/></clipPath>' +
      '<clipPath id="lpl-lg"><circle cx="64" cy="56" r="36"/></clipPath>' +
      `<pattern id="lpl-hz" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="11" height="22" fill="${dark}"/></pattern>` +
      gradient +
      `<pattern id="lpl-gl-${gradId}" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="9" cy="9" r="7" fill="none" stroke="${ink}" stroke-opacity=".06" stroke-width="1"/></pattern>` +
    '</defs>' +
    `<rect x="${3 + SHADOW}" y="${3 + SHADOW}" width="${W - 6}" height="${H - 6}" rx="24" fill="${dark}"/>` +
    '<g clip-path="url(#lpl-card)">' +
      `<rect width="${W}" height="${H}" fill="${bgFill}"/>` +
      `<rect width="${W}" height="${H}" fill="url(#lpl-gl-${gradId})"/>` +
      // header band
      `<rect width="${W}" height="112" fill="${dark}"/>` +
      `<rect y="112" width="${W}" height="12" fill="url(#lpl-hz)"/>` +
      `<g${logoShift}>` +
        `<circle cx="64" cy="56" r="40" fill="${accent}"/>` +
        `<image href="${esc(o.logo || aidlLogoUrl)}" x="28" y="20" width="72" height="72" clip-path="url(#lpl-lg)"/>` +
      '</g>' +
      text(122, 54, ar ? 34 : 32, heavy, accent, w.title, spaced('1') + words) +
      text(124, 84, 15, sans + ' font-weight="700"', '#F5ECD2', who, spaced('2') + words) +
      // photo
      `<g${photoShift}>` +
        photo +
        `<rect x="40" y="148" width="150" height="188" rx="10" fill="none" stroke="${ink}" stroke-width="4"/>` +
      '</g>' +
      // holder details
      label(220, 168, w.name) +
      text(220, 208, fitted(name, 38, 0.8, 556), heavy, ink, name, words) +
      (o.renewed
        ? label(220, 252, w.issued) +
          text(220, 275, fitted(o.issued, 18, 0.5, 120), sans + ' font-weight="700"', ink, o.issued, digits) +
          label(350, 252, w.renewed) +
          text(350, 275, fitted(o.renewed, 18, 0.5, 140), sans + ' font-weight="700"', ink, o.renewed, digits) +
          label(500, 252, w.validR) +
          text(500, 275, fitted(o.expires, 18, 0.5, 280), sans + ' font-weight="700"', ink, o.expires, digits) +
          label(220, 316, w.numberR) +
          text(220, 346, 26, mono, numColor, o.number, ' letter-spacing="1"' + digits)
        : label(220, 252, w.issued) +
          text(220, 280, fitted(o.issued, 22, 0.58, 150), sans + ' font-weight="700"', ink, o.issued, digits) +
          label(380, 252, w.valid) +
          text(380, 280, fitted(o.expires, 22, 0.58, 390), sans + ' font-weight="700"', ink, o.expires, digits) +
          label(220, 326, w.number) +
          text(220, 356, 26, mono, numColor, o.number, ' letter-spacing="1"' + digits)
      ) +
      // road footer: centre line
      `<rect y="410" width="${W}" height="${H - 410}" fill="${dark}"/>` +
      `<line x1="0" y1="440" x2="${W}" y2="440" stroke="${accent}" stroke-width="3" stroke-dasharray="26 16"/>` +
    '</g>' +
    `<rect x="3" y="3" width="${W - 6}" height="${H - 6}" rx="24" fill="none" stroke="${dark}" stroke-width="6"/>` +
    '</svg>'
}
