<template>
<SitePageShell :page="NAV">
<div class="bk">

<!-- Hero: the badge on the site's sky-and-road scene -->
<header class="bk-band bk-hero" id="top">
  <div class="bk-wrap">
    <div>
      <div class="bk-chip bk-mono">FOR AUTHORISED AIDL PARTNERS</div>
      <h1>Brand kit for partners</h1>
      <div class="bk-note"><p>How to use the aidrivinglicence.ai logo, colours and name on your own AIDL pages, proposals, ads and social posts. Follow these rules whenever you sell or promote AIDL, so every partner page looks like the real thing.</p></div>
      <div class="bk-meta bk-mono"><span>VERSION 1.0</span><span>DECEMBER 2026</span><span>ALL PARTNERS</span></div>
      <div class="bk-hero-cta"><a class="bk-btn bk-pri" :href="KIT_ZIP" download>Download full kit</a><a class="bk-btn" href="#download" @click.prevent="jump('download')">See all logo files</a></div>
    </div>
    <div class="bk-badge-big"><img :src="LOGO" alt="AIDL Driving Licence badge logo" /></div>
  </div>
  <svg class="bk-road" viewBox="0 0 1100 150" preserveAspectRatio="none" aria-hidden="true"><path d="M380 0H720L1100 150H0Z" fill="#2b2b26" /><path d="M380 0H720L1100 150H0Z" fill="none" stroke="#14140F" stroke-width="4" /><path d="M550 6V150" stroke="#F5ECD2" stroke-width="6" stroke-dasharray="18 16" /></svg>
</header>

<!-- The logo -->
<section class="bk-band" id="logo"><div class="bk-wrap">
  <h2>The logo</h2>
  <p class="bk-lede">The AIDL logo is the yellow licence badge: an "ai" monogram above the words DRIVING LICENCE, inside a black ring, with a hard black drop shadow. On the site header it sits beside the AIDL name in Bungee. Always use the supplied files. Never redraw, retype or rebuild it.</p>
  <div class="bk-grid">
    <div v-for="v in VERSIONS" :key="v.n" class="bk-tile"><div class="bk-pv" :style="{ background: v.bg }"><img :src="v.src" :alt="v.alt" :style="{ width: v.w }" /></div><div class="bk-tx"><b>{{ v.n }}</b>{{ v.u }}</div></div>
  </div>
  <div class="bk-two" style="margin-top:30px">
    <div class="bk-box"><h3>Which version to use</h3><ul class="bk-rules">
      <li><b>Badge</b>: the default. Use it on its own wherever it has room to be seen, at its minimum size or larger.</li>
      <li><b>Header lockup</b> (badge + AIDL): for navigation bars, footers, email signatures and wide spaces.</li>
      <li>Use the dark lockup on ink or dark backgrounds, and the light lockup on cream, white or light backgrounds.</li>
      <li>Keep the drop shadow: it is part of the badge. Only below 48 px, use the <b>flat badge</b> (no shadow) so the edge stays clean.</li>
    </ul></div>
    <div class="bk-box"><h3>Backgrounds</h3><ul class="bk-rules">
      <li>Best on ink #14140F, cream #F5ECD2 or white.</li>
      <li>On photos and scenes, place the badge over a calm area, like the sky on the AIDL site.</li>
    </ul><ul class="bk-rules bk-no" style="margin-top:12px">
      <li>Not on licence yellow or other yellows: the badge disappears.</li>
      <li>Not on busy patterns, or on red or green, which carry meaning on the site.</li>
    </ul></div>
  </div>
</div></section>

<!-- Clear space and minimum size -->
<section class="bk-band" id="space"><div class="bk-wrap">
  <h2>Clear space and minimum size</h2>
  <p class="bk-lede">Keep other text, graphics and page edges away from the logo. The unit <b>X</b> is one quarter of the badge's diameter.</p>
  <div class="bk-two">
    <div class="bk-fig" role="img" aria-label="Clear space diagram: X equals a quarter of the badge diameter, keep X on all sides">
      <svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="280" height="280" fill="none" stroke="#E23A2E" stroke-width="2" stroke-dasharray="7 5" /><image :href="LOGO" x="66" y="66" width="168" height="168" /><g fill="#E23A2E" opacity=".25"><rect x="10" y="10" width="56" height="280" /><rect x="234" y="10" width="56" height="280" /></g><path d="M66 250h42" stroke="#14140F" stroke-width="2" /><g font-family="JetBrains Mono,monospace" font-weight="700" font-size="13" fill="#14140F" text-anchor="middle"><text x="38" y="155">X</text><text x="262" y="155">X</text><text x="150" y="40">X</text><text x="87" y="268">X</text></g></svg>
    </div>
    <div>
      <ul class="bk-rules">
        <li>Leave at least <b>1X</b> of clear space on every side of the badge or lockup.</li>
        <li>In the lockup, the gap between the badge and AIDL stays as supplied.</li>
        <li>Resize proportionally from a corner. Never resize one side only.</li>
      </ul>
      <table class="bk-stack" style="margin-top:20px">
        <thead><tr><th>VERSION</th><th>SCREEN MINIMUM</th><th>PRINT MINIMUM</th></tr></thead>
        <tbody>
          <tr><td data-l="VERSION">Badge</td><td data-l="SCREEN MINIMUM">32 px wide</td><td data-l="PRINT MINIMUM">12 mm wide</td></tr>
          <tr><td data-l="VERSION">Header lockup</td><td data-l="SCREEN MINIMUM">110 px wide</td><td data-l="PRINT MINIMUM">30 mm wide</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div></section>

<!-- Colour -->
<section class="bk-band" id="colour"><div class="bk-wrap">
  <h2>Colour</h2>
  <p class="bk-lede">These are the colours used across aidrivinglicence.ai. Ink and cream carry most of the page. Licence yellow is for buttons, highlights and headline shadows. Road red and valid green are for signs and status only.</p>
  <div class="bk-grid">
    <div v-for="s in SWATCHES" :key="s.hex" class="bk-sw">
      <div class="bk-c" :style="{ background: s.hex, color: s.fg }">{{ s.n }}</div>
      <dl>
        <dt>HEX</dt><dd>{{ s.hex }}<button type="button" class="bk-copy" @click="copy(s.hex)">{{ copied[s.hex] || 'Copy' }}</button></dd>
        <dt>RGB</dt><dd>{{ s.rgb }}</dd>
        <dt>CMYK</dt><dd>{{ s.cmyk }}</dd>
        <dt>Use</dt><dd class="bk-wrapdd">{{ s.u }}</dd>
      </dl>
    </div>
  </div>
  <p class="bk-small" style="margin-top:18px">The badge's own yellow (#FFDE59) and monogram ink (#1A1A2E) are fixed in the logo file. Don't recreate the badge with the interface yellow. CMYK values are starting conversions; ask your printer for a proof.</p>
</div></section>

<!-- Typography -->
<section class="bk-band" id="type"><div class="bk-wrap">
  <h2>Typography</h2>
  <p class="bk-lede">Partner pages for AIDL use the same three free Google Fonts as aidrivinglicence.ai.</p>
  <div class="bk-two">
    <div class="bk-type">
      <div class="bk-s"><span style="font:400 40px/1.05 Bungee,sans-serif;text-shadow:4px 4px 0 #FFCC00">LICENCE TO DRIVE AI</span><small>Bungee · headlines, buttons</small></div>
      <div class="bk-s"><span style="font:400 17px/1.6 'Space Grotesk',sans-serif">Write your AI policy, get every employee to agree to it, and issue each one a verifiable AI Driving Licence.</span><small>Space Grotesk · body</small></div>
      <div class="bk-s"><span class="bk-mono" style="font-size:14px">NOW LIVE IN SLACK · TEAMS · GOOGLE WORKSPACE</span><small>JetBrains Mono · labels, chips</small></div>
    </div>
    <div class="bk-box"><h3>Text rules</h3><ul class="bk-rules">
      <li>Bungee only for short headlines and buttons, never for paragraphs.</li>
      <li>Headline shadows are hard and offset (no blur): ink text with a yellow shadow, or red text with an ink shadow.</li>
      <li>Body text 16 px or larger on screen, 9 pt or larger in print.</li>
      <li>Fallbacks if fonts can't load: Arial Black for headlines, Arial for body.</li>
    </ul></div>
  </div>
</div></section>

<!-- Co-branding -->
<section class="bk-band" id="cobrand"><div class="bk-wrap">
  <h2>Co-branding with your logo</h2>
  <p class="bk-lede">On your pages, your logo and the AIDL badge appear side by side as equals, separated by a divider. Never merge them into one symbol.</p>
  <div class="bk-two">
    <div class="bk-fig" role="img" aria-label="Partner logo, divider, AIDL lockup">
      <svg viewBox="0 0 520 120" xmlns="http://www.w3.org/2000/svg"><rect width="520" height="120" fill="#FFFFFF" /><circle cx="58" cy="60" r="26" fill="#cfc4a6" /><text x="96" y="68" font-family="Space Grotesk,Arial" font-weight="700" font-size="22" fill="#8a8068">Your Company</text><line x1="268" y1="26" x2="268" y2="94" stroke="#14140F" stroke-width="2" /><image :href="LOGO" x="296" y="30" width="60" height="60" /><text x="366" y="74" font-family="Bungee,Arial Black" font-size="34" fill="#14140F">AIDL</text></svg>
    </div>
    <ul class="bk-rules">
      <li>Your logo on the left, a 2 px ink divider, then the AIDL badge or header lockup.</li>
      <li>Match the visual height of both logos, with at least 1X between each logo and the divider.</li>
      <li>Say who is selling, for example "AIDL, offered by Your Company".</li>
      <li>Link the AIDL logo to <b>https://aidrivinglicence.ai</b> wherever the format allows.</li>
      <li>Don't put the AIDL badge inside your logo, or your logo inside the badge.</li>
    </ul>
  </div>
</div></section>

<!-- Misuse -->
<section class="bk-band" id="misuse"><div class="bk-wrap">
  <h2>Misuse: don't do this</h2>
  <p class="bk-lede">Each of these breaks the logo and will need correcting before your page is approved.</p>
  <div class="bk-grid">
    <div v-for="d in DONTS" :key="d.t" class="bk-tile bk-dont">
      <div class="bk-pv">
        <div v-if="d.bg" class="bk-fill" :style="{ background: d.bg }"></div>
        <div v-if="d.kind === 'crop'" class="bk-crop"><img :src="LOGO" alt="" style="width:130px;margin:-15px 0 0 -15px" /></div>
        <div v-else-if="d.kind === 'retype'" class="bk-retype"><img :src="LOGO" alt="" style="width:60px" /><span>AI Driving License</span></div>
        <img v-else :src="LOGO" alt="" class="bk-rel" :style="{ width: '120px', ...d.style }" />
      </div>
      <div class="bk-tx"><b>{{ d.t }}</b></div>
    </div>
  </div>
</div></section>

<!-- Naming and claims -->
<section class="bk-band" id="naming"><div class="bk-wrap">
  <h2>Naming and claims</h2>
  <div class="bk-two">
    <div>
      <table class="bk-stack">
        <thead><tr><th>WRITE</th><th>NOT</th></tr></thead>
        <tbody>
          <tr v-for="r in NAMING" :key="r[0]"><td data-l="WRITE">{{ r[0] }}</td><td data-l="NOT">{{ r[1] }}</td></tr>
        </tbody>
      </table>
      <p class="bk-small" style="margin-top:14px">Use the spelling "licence" in every country, to match the logo and the domain. Older logo files reading DRIVING LICENSE are withdrawn: replace them with the files on this page.</p>
    </div>
    <div class="bk-box"><h3>What partners must not claim</h3><ul class="bk-rules bk-no">
      <li>That the AI Driving Licence is a government, legal or regulatory licence, or a motor-vehicle driving licence.</li>
      <li>Platforms other than those AIDL supports: Slack, Microsoft Teams and Google Workspace.</li>
      <li>Prices, plans, discounts, accreditations or customer results that aren't in your partner agreement or confirmed by AIDL in writing.</li>
      <li>Ownership of the AIDL name, or domains, handles or app names containing "aidrivinglicence" or "AIDL".</li>
    </ul></div>
  </div>
</div></section>

<!-- Approval -->
<section class="bk-band" id="approval"><div class="bk-wrap">
  <h2>Approval before you publish</h2>
  <div class="bk-two">
    <p class="bk-lede" style="margin:0">Send every new partner page, ad campaign or printed piece that uses the AIDL brand to your AIDL partner manager before it goes live. Allow three working days for review. Once approved, small text edits don't need a new review if they follow this kit.</p>
    <div class="bk-box"><h3>Pre-publish checklist</h3><ul class="bk-rules">
      <li>Logo from this page's downloads (DRIVING LICENCE spelling), right version for the background</li>
      <li>Clear space of 1X, at or above minimum size</li>
      <li>Site colours and fonts</li>
      <li>"AI Driving Licence" and "aidrivinglicence.ai" spelled correctly</li>
      <li>No unapproved claims, prices or platforms</li>
    </ul></div>
  </div>
</div></section>

<!-- Downloads -->
<section class="bk-band bk-dl" id="download"><div class="bk-wrap">
  <h2>Download logos</h2>
  <p class="bk-lede">Vector SVG for web and print, and transparent high-resolution PNG for slides and documents. All text in the files is outlined, so no fonts are needed.</p>
  <div class="bk-kit"><div><h3>Full brand kit (.zip)</h3><p>Every logo in SVG and PNG, plus a README with colours, fonts and rules</p></div><a class="bk-btn bk-pri" :href="KIT_ZIP" download>Download full kit</a></div>
  <div class="bk-grid">
    <div v-for="v in DOWNLOADS" :key="v.id" class="bk-tile">
      <div class="bk-pv" :class="{ 'bk-chk': !v.bg }" :style="v.bg ? { background: v.bg } : undefined"><img :src="svg(v.id)" alt="" :style="{ width: v.id.startsWith('badge') ? '130px' : 'min(100%,240px)' }" /></div>
      <div class="bk-tx"><b>{{ v.name }}</b>{{ v.use }}<div class="bk-btns"><a class="bk-btn" :href="svg(v.id)" download>SVG</a><a class="bk-btn" :href="png(v.id, v.px)" download>PNG {{ v.px }} px</a></div></div>
    </div>
  </div>
</div></section>

</div>
</SitePageShell>
</template>

<script setup lang="ts">
// /brand-kit — partner brand kit: logo rules and official logo downloads.
// Built from Sir's handoff "aidl-brand-kit/index.html" (v1.0, Dec 2026); files in public/brand/.
// Nav and footer come from SitePageShell; row 2 of the nav lists this page's sections.
import { reactive } from 'vue'
import SitePageShell from '../components/SitePageShell.vue'
import { useLandingPage } from '../lib/landingPage'
import { scrollToSpot, type Spot } from '../lib/siteNav'

useLandingPage('AIDL Brand Kit for Partners | aidrivinglicence.ai')

const BASE = '/brand/'
const LOGO = BASE + 'logos/aidl-logo-badge.svg'
const KIT_ZIP = BASE + 'aidl-brand-kit-v1.0.zip'
const svg = (id: string) => `${BASE}logos/aidl-logo-${id}.svg`
const png = (id: string, px: number) => `${BASE}logos/aidl-logo-${id}-${px}px.png`

const sec = (list: [string, string][]): Spot[] => list.map(([id, label]) => ({ id, label, path: '/brand-kit' }))
const NAV = {
  label: 'Brand kit',
  tag: 'BRAND KIT',
  sections: sec([['logo', 'Logo'], ['space', 'Space and size'], ['colour', 'Colour'], ['type', 'Type'], ['cobrand', 'Co-branding'], ['misuse', 'Misuse'], ['naming', 'Naming and claims'], ['approval', 'Approval'], ['download', 'Download logos']]),
}

function jump(id: string) {
  scrollToSpot(id)
}

const VERSIONS = [
  { n: 'Badge', u: 'Default logo. Transparent background.', bg: '#F5ECD2', src: LOGO, alt: 'AIDL badge', w: '130px' },
  { n: 'Header lockup, dark', u: 'Badge + AIDL in cream, for ink and dark backgrounds.', bg: '#14140F', src: svg('lockup-dark'), alt: 'AIDL logo lockup, dark', w: 'min(100%,250px)' },
  { n: 'Header lockup, light', u: 'Badge + AIDL in ink, for cream and light backgrounds.', bg: '#FFFFFF', src: svg('lockup-light'), alt: 'AIDL logo lockup, light', w: 'min(100%,250px)' },
]

const SWATCHES = [
  { n: 'Ink', hex: '#14140F', rgb: '20 20 15', cmyk: '0 0 25 92', u: 'Text, top bars, borders, shadows.', fg: '#F5ECD2' },
  { n: 'Cream', hex: '#F5ECD2', rgb: '245 236 210', cmyk: '0 4 14 4', u: 'Main page background.', fg: '#14140F' },
  { n: 'Licence yellow', hex: '#FFCC00', rgb: '255 204 0', cmyk: '0 20 100 0', u: 'Buttons, highlights, headline shadows.', fg: '#14140F' },
  { n: 'Road red', hex: '#E23A2E', rgb: '226 58 46', cmyk: '0 74 80 11', u: 'Warnings, stop signs, accents.', fg: '#FFFFFF' },
  { n: 'Valid green', hex: '#2EC866', rgb: '46 200 102', cmyk: '77 0 49 22', u: 'Valid status, start signs.', fg: '#14140F' },
  { n: 'Sand', hex: '#F0E3BD', rgb: '240 227 189', cmyk: '0 5 21 6', u: 'Panels and secondary areas.', fg: '#14140F' },
]

// "Copy" on a colour: shows "Copied" (or "Select" if the browser blocks it) for 1.5 s.
const copied = reactive<Record<string, string>>({})
async function copy(hex: string) {
  try {
    await navigator.clipboard.writeText(hex)
    copied[hex] = 'Copied'
  } catch {
    copied[hex] = 'Select'
  }
  setTimeout(() => { delete copied[hex] }, 1500)
}

const DONTS: { t: string; kind?: 'crop' | 'retype'; bg?: string; style?: Record<string, string> }[] = [
  { t: 'Don’t stretch or squash', style: { transform: 'scale(1.5,.75)' } },
  { t: 'Don’t rotate or tilt', style: { transform: 'rotate(-25deg)' } },
  { t: 'Don’t recolour', style: { filter: 'hue-rotate(160deg) saturate(1.6)' } },
  { t: 'Don’t add glows, blur or soft shadows', style: { filter: 'drop-shadow(0 0 14px #ff3bd4) blur(.6px)' } },
  { t: 'Don’t place on yellow', bg: '#FFCC00' },
  { t: 'Don’t place on busy backgrounds', bg: 'repeating-linear-gradient(45deg,#ff7ab0 0 12px,#55c8ff 12px 24px)' },
  { t: 'Don’t crop the badge', kind: 'crop' },
  { t: 'Don’t retype the name in another font', kind: 'retype' },
]

const NAMING: [string, string][] = [
  ['aidrivinglicence.ai', 'AIDrivingLicence.ai, aidrivinglicense.ai, AI-Driving-Licence'],
  ['AI Driving Licence', 'AI Driving License, AI Drivers Licence'],
  ['AIDL', 'A.I.D.L., Aidl, AiDL'],
  ['Authorised AIDL partner', 'AIDL agent, AIDL franchise, AIDL official office'],
]

const DOWNLOADS = [
  { id: 'badge', name: 'Badge', use: 'Primary logo with drop shadow.', bg: '', px: 2048 },
  { id: 'badge-flat', name: 'Badge, flat', use: 'No shadow. For sizes below 48 px.', bg: '', px: 1024 },
  { id: 'lockup-dark', name: 'Header lockup, dark', use: 'Cream AIDL, for ink and dark backgrounds.', bg: '#14140F', px: 3000 },
  { id: 'lockup-light', name: 'Header lockup, light', use: 'Ink AIDL, for cream and light backgrounds.', bg: '#FFFFFF', px: 3000 },
]
</script>

<style scoped>
.bk{--y:#ffcc00;--ink:#14140f;--cream:#f5ecd2;--cream2:#f0e3bd;--red:#e23a2e;--green:#2ec866;--mute:#5f5843;--card:#fff8e6;
  background:var(--cream);color:var(--ink);font:16px/1.6 "Space Grotesk",system-ui,sans-serif;flex:1}
.bk *{box-sizing:border-box;min-width:0}
.bk h1,.bk h2,.bk h3{font-family:"Bungee","Space Grotesk",sans-serif;font-weight:400;line-height:1.05;margin:0 0 .5em;text-wrap:balance}
.bk h1{font-size:clamp(34px,6vw,64px);text-shadow:5px 5px 0 var(--y)}
.bk h2{font-size:clamp(26px,3.6vw,40px);text-shadow:3px 3px 0 var(--y)}
.bk h3{font-size:18px;line-height:1.25}
.bk p{margin:0 0 1em;max-width:68ch}
.bk-mono{font-family:"JetBrains Mono",monospace;font-weight:700;font-size:12px;letter-spacing:.06em}
.bk-band{padding:clamp(28px,4vw,64px) max(5vw,16px)}
.bk-band+.bk-band{border-top:3px solid var(--ink)}
.bk-wrap{max-width:1240px;margin:0 auto}
.bk-lede{font-size:17px;color:var(--mute)}
.bk-small{font-size:14px;color:var(--mute)}

/* Hero */
.bk-hero{position:relative;overflow:hidden;background:linear-gradient(#8fd3ff 0%,#cfeaff 46%,#f6d58a 72%,#e9a85a 100%);border-bottom:3px solid var(--ink);padding-bottom:clamp(90px,10vw,140px)}
.bk-hero .bk-wrap{position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:32px;align-items:center}
.bk-chip{display:inline-block;background:var(--ink);color:var(--y);padding:6px 12px;border:2px solid var(--red);margin-bottom:18px}
.bk-note{background:var(--cream);border:3px solid var(--ink);box-shadow:5px 5px 0 var(--ink);padding:16px 18px;max-width:56ch}
.bk-note p{margin:0}
.bk-meta{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
.bk-meta span{background:var(--ink);color:var(--cream);padding:5px 10px}
.bk-hero-cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}
.bk-badge-big{justify-self:center;width:min(100%,340px);aspect-ratio:1;display:grid;place-items:center}
.bk-badge-big img{width:100%;height:auto;animation:bk-bob 4s ease-in-out infinite}
@keyframes bk-bob{50%{transform:translateY(-8px) rotate(-2deg)}}
.bk-road{position:absolute;left:50%;bottom:-2px;width:min(1100px,140%);height:150px;transform:translateX(-50%);z-index:1}

/* Cards, grids, rules */
.bk-box{background:var(--card);border:3px solid var(--ink);box-shadow:5px 5px 0 var(--ink);padding:22px}
.bk-grid{display:grid;gap:22px;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr))}
.bk-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));gap:28px;align-items:start}
.bk-tile{border:3px solid var(--ink);box-shadow:5px 5px 0 var(--ink);background:var(--card);display:flex;flex-direction:column}
.bk-pv{min-height:180px;display:grid;place-items:center;padding:24px;border-bottom:3px solid var(--ink);position:relative;overflow:hidden}
.bk-tx{padding:14px 16px 16px;font-size:14px;color:var(--mute);flex:1}
.bk-tx b{display:block;color:var(--ink);font-size:15px;margin-bottom:2px}
.bk-rules{margin:0;padding:0;list-style:none;display:grid;gap:12px}
.bk-rules li{padding-left:34px;position:relative}
.bk-rules li::before{content:"";position:absolute;left:0;top:3px;width:22px;height:22px;background:var(--green);border:2px solid var(--ink);border-radius:50%}
.bk-rules li::after{content:"";position:absolute;left:7px;top:8px;width:6px;height:10px;border:solid var(--ink);border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}
.bk-rules.bk-no li::before{background:var(--red);border-radius:0;transform:rotate(45deg) scale(.85)}
.bk-rules.bk-no li::after{left:6px;top:13px;width:11px;height:0;border-width:2.5px 0 0;border-color:#fff;transform:none}
.bk-fig{background:var(--card);border:3px solid var(--ink);box-shadow:5px 5px 0 var(--ink);padding:24px;display:grid;place-items:center}
.bk-fig svg{width:100%;max-width:520px;height:auto}

/* Colour swatches */
.bk-sw{border:3px solid var(--ink);box-shadow:5px 5px 0 var(--ink);background:var(--card)}
.bk-c{height:110px;border-bottom:3px solid var(--ink);display:flex;align-items:flex-end;padding:12px;font:400 17px "Bungee",sans-serif}
.bk-sw dl{margin:0;padding:12px 14px;display:grid;grid-template-columns:auto 1fr;gap:3px 12px;font-size:14px}
.bk-sw dt{color:var(--mute)}
.bk-sw dd{margin:0;white-space:nowrap;font-variant-numeric:tabular-nums}
.bk-sw dd.bk-wrapdd{white-space:normal}
.bk-copy{font:600 12px "Space Grotesk",sans-serif;border:2px solid var(--ink);background:var(--cream);color:var(--ink);padding:1px 8px;cursor:pointer;min-height:28px;margin-left:6px}

/* Type */
.bk-type .bk-s{border-bottom:2px dashed var(--ink);padding:14px 0;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:baseline}
.bk-type .bk-s small{color:var(--mute);font-size:13px;white-space:nowrap}

/* Misuse examples: a red "no" sign in the corner */
.bk-dont .bk-pv{background:var(--cream2)}
.bk-dont .bk-pv::after{content:"";position:absolute;top:10px;right:10px;width:26px;height:26px;border-radius:50%;background:var(--red);border:2px solid var(--ink);z-index:2}
.bk-dont .bk-pv::before{content:"";position:absolute;top:24px;right:16px;width:14px;height:3px;background:#fff;z-index:3}
.bk-fill{position:absolute;inset:0}
.bk-rel{position:relative}
.bk-crop{width:90px;height:90px;overflow:hidden;border-radius:50%;position:relative}
.bk-retype{display:flex;align-items:center;gap:10px;position:relative}
.bk-retype span{font:italic 26px Georgia,serif;color:var(--ink)}

/* Tables */
.bk table{width:100%;border-collapse:collapse;font-size:15px;background:var(--card);border:3px solid var(--ink)}
.bk th,.bk td{text-align:left;padding:11px 12px;border-bottom:2px solid var(--ink);vertical-align:top}
.bk th{font:700 12px "JetBrains Mono",monospace;background:var(--ink);color:var(--y)}
.bk td:first-child{font-weight:700;white-space:nowrap}

/* Downloads band */
.bk-dl{background:var(--ink);color:var(--cream)}
.bk-dl h2{text-shadow:3px 3px 0 var(--red)}
.bk-dl .bk-lede{color:#cfc39c}
.bk-dl .bk-tile{background:#1f1f18;border-color:var(--cream);box-shadow:5px 5px 0 var(--y)}
.bk-dl .bk-pv{border-color:var(--cream)}
.bk-dl .bk-tx{color:#cfc39c}
.bk-dl .bk-tx b{color:var(--cream)}
.bk-kit{display:flex;flex-wrap:wrap;gap:16px 28px;align-items:center;justify-content:space-between;border:3px solid var(--y);padding:20px 22px;margin-bottom:26px}
.bk-kit h3{margin:0 0 4px;text-shadow:none}
.bk-kit p{margin:0;color:#cfc39c}
.bk-chk{background:repeating-conic-gradient(#e7dcbc 0 25%,#fff8e6 0 50%) 0 0/18px 18px}

/* Buttons */
.bk-btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.bk-btn{display:inline-flex;align-items:center;text-decoration:none;font:400 13px "Bungee",sans-serif;min-height:44px;padding:0 16px;background:var(--cream);color:var(--ink);border:3px solid var(--ink);box-shadow:3px 3px 0 var(--y);cursor:pointer}
.bk-btn:hover{transform:translate(-1px,-1px);box-shadow:4px 4px 0 var(--y);color:var(--ink)}
.bk-btn.bk-pri{background:var(--y);box-shadow:4px 4px 0 var(--ink)}
.bk-dl .bk-btn.bk-pri{box-shadow:4px 4px 0 var(--cream)}
.bk-btn:focus-visible,.bk-copy:focus-visible{outline:3px solid var(--red);outline-offset:2px}

@media (prefers-reduced-motion:reduce){.bk-badge-big img{animation:none}}
@media (max-width:820px){.bk-hero{padding-bottom:170px}.bk-hero .bk-wrap{grid-template-columns:1fr}.bk-badge-big{width:min(70%,260px);order:-1}}
@media (max-width:600px){
  .bk table{font-size:13px}
  .bk-stack thead{display:none}
  .bk-stack tr{display:grid;padding-block:10px;border-bottom:2px solid var(--ink)}
  .bk-stack td{display:flow-root;border:0;padding:3px 10px 3px 8.5em;white-space:normal}
  .bk-stack td::before{content:attr(data-l);float:left;width:7.5em;margin-left:-8em;color:var(--mute);font-weight:600}
}
</style>
