<template>
<!-- Site header ("AIDL website redesign", Dec 2026).
     Row 1: brand · Companies / Hospitals / Schools / Partners · language · Brandkit, Team, Contact · Sign up ▼. It scrolls away.
     Row 2: the open audience's sections in yellow, with the one in view underlined; it stays at the top of the screen.
            A page can pass its own sections (`page`, e.g. the Brand kit page) or have none (`bare`). -->
<header ref="headerEl" class="sn-top">
  <div ref="row1El" class="sn-row1">
    <RouterLink class="sn-brand" :to="current.path" aria-label="AIDL home" @click="onBrand"><img class="sn-bm" :src="IMG.logo" alt="" /><span class="sn-t">AIDL</span></RouterLink>

    <nav class="sn-aud" aria-label="Who is AIDL for?">
      <RouterLink
        v-for="a in TABS"
        :key="a.id"
        :to="a.path"
        :aria-current="!page && !bare && a.id === audience ? 'page' : undefined"
        :class="{ 'sn-on': !page && !bare && a.id === audience }"
      ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true" v-html="a.icon"></svg>{{ ct(a.label) }}</RouterLink>
    </nav>

    <div ref="commonEl" class="sn-common">
      <LangMenu v-if="translatable" />
      <!-- Phones: Brandkit, Team and Contact fold into the ☰ menu (sn-more); wider screens show them inline. -->
      <button
        type="button"
        class="sn-more"
        :aria-expanded="moreOpen"
        aria-controls="sn-extra"
        aria-label="More links"
        @click.stop="toggleMore"
      ><span aria-hidden="true">{{ moreOpen ? '✕' : '☰' }}</span></button>
      <div id="sn-extra" class="sn-extra" :class="{ 'sn-open': moreOpen }" @click="moreOpen = false">
        <RouterLink v-for="l in LINKS" :key="l.to" :class="[l.box ? 'sn-box' : 'sn-lnk', { 'sn-on': route.path === l.to }]" :to="l.to" :aria-current="route.path === l.to ? 'page' : undefined">{{ ct(l.label) }}</RouterLink>
      </div>
      <SignUpMenu align="right" :kind="kind" @pick="pick" />
    </div>
  </div>

  <div v-if="!bare" class="sn-row2">
    <nav ref="subEl" class="sn-sub" :aria-label="ct(bar.label) + ' sections'">
      <span class="sn-tag">{{ ct(bar.tag) }}</span>
      <a
        v-for="s in bar.sections"
        :key="s.path + s.id"
        :href="href(s)"
        :class="{ 'sn-on': active === s.path + '#' + s.id }"
        :aria-current="active === s.path + '#' + s.id ? 'true' : undefined"
        @click="go($event, s)"
      >{{ ct(s.label) }}<i aria-hidden="true"></i></a>
    </nav>
  </div>
</header>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { IMG } from '../site/images'
import { ct } from '../site/chrome'
import { translatable } from '../site/lang'
import LangMenu from './LangMenu.vue'
import SignUpMenu from './SignUpMenu.vue'
import { addToPlatform, savePlatform, type PlatformId } from '../lib/platforms'
import { AUDIENCES, AUDIENCE_KIND, getAudience, scrollToSpot, siteNavHeight, useSpotLinks, type AudienceId, type Spot } from '../lib/siteNav'

const LINKS = [
  { to: '/brand-kit', label: 'BRANDKIT', box: true },
  { to: '/team', label: 'TEAM' },
  { to: '/contact', label: 'CONTACT' },
]

// Phones: the ☰ menu with Brandkit, Team and Contact. Closes on a click outside, Esc, or when Sign up opens.
const commonEl = ref<HTMLElement | null>(null)
const moreOpen = ref(false)
function toggleMore() {
  moreOpen.value = !moreOpen.value
}
function closeMoreOutside(e: Event) {
  if (moreOpen.value && commonEl.value && !commonEl.value.contains(e.target as Node)) moreOpen.value = false
}
function closeMoreOnEsc(e: KeyboardEvent) {
  if (e.key === 'Escape') moreOpen.value = false
}
function closeMore() {
  moreOpen.value = false
}

const props = withDefaults(defineProps<{
  audience?: AudienceId
  // Sign-up handler of the page (HomeView / SitePageShell remember the platform).
  // Without one the nav starts that platform's sign-up itself.
  onSignup?: (id: PlatformId) => unknown
  // A page's own row-2 sections (e.g. Brand kit). No audience tab is highlighted then.
  page?: { label: string; tag: string; sections: Spot[] }
  // No sections row (Team, Contact, Rewards, Drive the car).
  bare?: boolean
}>(), { audience: 'companies' })

const TABS = AUDIENCES

const route = useRoute()
const { href, go, onPage } = useSpotLinks()
const current = computed(() => getAudience(props.audience))
// Sign up on this page is for a company, a hospital or a school. Pages for everyone (Brand kit, Privacy) handle it themselves.
const kind = computed(() => (props.onSignup || props.bare ? undefined : AUDIENCE_KIND[props.audience]))
// Row 2: the page's own sections if it has them, otherwise the audience's.
const bar = computed(() => props.page ?? current.value)

const headerEl = ref<HTMLElement | null>(null)
const row1El = ref<HTMLElement | null>(null)
const subEl = ref<HTMLElement | null>(null)
// The underlined sub-menu link, as "path#id".
const active = ref('')

function onBrand(e: MouseEvent) {
  if (onPage({ id: 'top', label: '', path: current.value.path })) {
    e.preventDefault()
    scrollToSpot('top')
  }
}

function pick(id: PlatformId) {
  if (props.onSignup) return props.onSignup(id)
  savePlatform(id)
  return addToPlatform(id, kind.value)
}

// Scroll spy: the last section on this page whose top has passed under the nav.
let raf = 0
function spy() {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    const here = bar.value.sections.filter((s) => s.path === route.path)
    if (here.length <= 1) { // e.g. /privacy: none
      active.value = here[0] ? here[0].path + '#' + here[0].id : ''
      return
    }
    const line = siteNavHeight() + 30
    let best = here[0]!
    for (const s of here) {
      if (s.id === 'top') continue
      const el = document.getElementById(s.id)
      if (el && el.getBoundingClientRect().top <= line) best = s
    }
    active.value = best.path + '#' + best.id
  })
}

// Keep the underlined section visible in the sub-menu strip on small screens.
watch(active, async () => {
  await nextTick()
  const strip = subEl.value
  const a = strip?.querySelector<HTMLElement>('a.sn-on')
  if (!strip || !a) return
  if (a.offsetLeft < strip.scrollLeft || a.offsetLeft + a.offsetWidth > strip.scrollLeft + strip.clientWidth) {
    strip.scrollTo({ left: a.offsetLeft - 40, behavior: 'smooth' })
  }
})

// --sn-h = the sticky sections row (sections stop just below it), --sn-r1 = the row above it,
// --sn-full = both, as seen at the top of the page.
let ro: ResizeObserver | null = null
function setHeight() {
  const root = document.documentElement.style
  root.setProperty('--sn-h', siteNavHeight() + 'px')
  root.setProperty('--sn-r1', (row1El.value?.offsetHeight ?? 0) + 'px')
  root.setProperty('--sn-full', (headerEl.value?.offsetHeight ?? 0) + 'px')
}

watch(() => route.fullPath, spy)

onMounted(() => {
  setHeight()
  if (headerEl.value && 'ResizeObserver' in window) {
    ro = new ResizeObserver(() => { setHeight(); spy() })
    ro.observe(headerEl.value)
  }
  window.addEventListener('scroll', spy, { passive: true })
  window.addEventListener('resize', spy)
  document.addEventListener('click', closeMoreOutside)
  document.addEventListener('keydown', closeMoreOnEsc)
  document.addEventListener('su-open', closeMore) // Sign up ▾ opened
  spy()
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  ro?.disconnect()
  window.removeEventListener('scroll', spy)
  window.removeEventListener('resize', spy)
  document.removeEventListener('click', closeMoreOutside)
  document.removeEventListener('keydown', closeMoreOnEsc)
  document.removeEventListener('su-open', closeMore)
})
watch(() => route.fullPath, closeMore)
</script>

<style>
.sn-top{--ink:#14140f;--cream:#f6f0dc;--yellow:#ffd21f;--red:#e5402b;position:sticky;top:calc(-1 * var(--sn-r1, 90px));z-index:100;background:var(--ink);color:var(--cream);font-family:"Space Grotesk",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.sn-top.sn-top *{box-sizing:border-box}
.sn-top .sn-row1{position:relative;z-index:2;display:flex;align-items:center;gap:18px;padding:10px 24px}
.sn-top .sn-brand{display:flex;align-items:center;gap:12px;font-family:"Bungee",sans-serif;font-size:24px;text-decoration:none;color:var(--cream);flex:0 0 auto}
.sn-top .sn-brand:hover{color:var(--cream)}
.sn-top .sn-bm{width:54px;height:54px;border-radius:50%;display:block;box-shadow:0 0 0 2px var(--yellow),0 4px 0 2px #3a3a30;transition:transform .4s cubic-bezier(.3,1.4,.5,1)}
.sn-top .sn-brand:hover .sn-bm{transform:rotate(-14deg) scale(1.05)}
.sn-top .sn-brand:focus-visible{outline:3px solid var(--yellow);outline-offset:3px}

.sn-top .sn-aud{display:flex;gap:4px;background:#26261e;border:2px solid #3a3a30;padding:5px;border-radius:999px}
.sn-top .sn-aud a{display:flex;align-items:center;gap:8px;padding:10px 16px;border-radius:999px;font-family:"Bungee",sans-serif;font-size:15px;line-height:1.2;color:#e6dcbc;text-decoration:none;white-space:nowrap;transition:background .2s,color .2s}
.sn-top .sn-aud svg{width:20px;height:20px;flex:0 0 auto}
.sn-top .sn-aud a:hover svg{animation:sn-wig .5s ease}
.sn-top .sn-aud a:not(.sn-on):hover{background:#3a3a30;color:var(--yellow)}
.sn-top .sn-aud a.sn-on{background:var(--yellow);color:var(--ink);box-shadow:inset 0 0 0 2px var(--ink)}
.sn-top .sn-aud a:focus-visible{outline:3px solid var(--cream);outline-offset:2px}
@keyframes sn-wig{0%,100%{transform:rotate(0)}30%{transform:rotate(-14deg)}60%{transform:rotate(10deg)}}

.sn-top .sn-common{display:flex;align-items:center;gap:14px;flex:0 0 auto;margin-left:auto}
.sn-top .sn-extra{display:contents}
.sn-top .sn-more{display:none}
.sn-top .sn-box,.sn-top .sn-lnk{font:700 15px "JetBrains Mono",monospace;letter-spacing:.1em;color:var(--cream);text-decoration:none;white-space:nowrap}
.sn-top .sn-box{padding:8px 12px;border:3px solid var(--yellow);transition:background .2s,color .2s}
.sn-top .sn-box:hover,.sn-top .sn-box.sn-on{background:var(--yellow);color:var(--ink)}
.sn-top .sn-lnk{padding:8px 2px;background:linear-gradient(var(--yellow),var(--yellow)) 0 100%/0 3px no-repeat;transition:background-size .25s}
.sn-top .sn-lnk:hover,.sn-top .sn-lnk.sn-on{color:var(--cream);background-size:100% 3px}
.sn-top .sn-box:focus-visible,.sn-top .sn-lnk:focus-visible{outline:3px solid var(--yellow);outline-offset:3px}

/* Sign up ▼ (SignUpMenu) in the dark bar */
.sn-top .su .su-btn{display:inline-flex;align-items:center;gap:8px;margin-right:5px;padding:10px 18px;background:var(--yellow);color:var(--ink);border:3px solid var(--ink);font-family:"Bungee",sans-serif;font-size:17px;line-height:1.2;white-space:nowrap;box-shadow:5px 5px 0 var(--cream)}
.sn-top .su .su-btn:hover{transform:translate(-2px,-2px);box-shadow:7px 7px 0 var(--cream);color:var(--ink)}
.sn-top .su .su-btn:focus-visible{outline:3px solid var(--red);outline-offset:2px}
.sn-top .su .su-panel{z-index:120}

.sn-top .sn-row2{position:relative;z-index:1;background:var(--yellow);color:var(--ink);border-bottom:4px solid var(--ink)}
.sn-top .sn-sub{display:flex;align-items:center;gap:4px;padding:0 24px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.sn-top .sn-sub::-webkit-scrollbar{display:none}
.sn-top .sn-tag{flex:0 0 auto;font:700 12px "JetBrains Mono",monospace;letter-spacing:.1em;background:var(--ink);color:var(--yellow);padding:6px 10px;margin-right:10px}
.sn-top .sn-sub a{position:relative;flex:0 0 auto;display:block;padding:16px 10px;font-weight:600;font-size:15px;line-height:1.3;color:var(--ink);text-decoration:none;white-space:nowrap}
.sn-top .sn-sub a:hover,.sn-top .sn-sub a.sn-on{color:var(--ink)}
.sn-top .sn-sub i{position:absolute;left:10px;right:10px;bottom:8px;height:4px;overflow:hidden;transform:scaleX(0);transform-origin:0 50%;transition:transform .25s}
.sn-top .sn-sub i::before{content:"";position:absolute;inset:0 -12px 0 0;background:repeating-linear-gradient(90deg,var(--ink) 0 8px,transparent 8px 12px);animation:sn-dash .6s linear infinite}
.sn-top .sn-sub a:hover i,.sn-top .sn-sub a.sn-on i{transform:scaleX(1)}
.sn-top .sn-sub a:focus-visible{outline:3px solid var(--ink);outline-offset:-3px}
@keyframes sn-dash{to{transform:translateX(-12px)}}
@media(prefers-reduced-motion:reduce){.sn-top *,.sn-top *::before{animation:none!important;transition:none!important}}

/* Sections land just below the sticky row, whatever its height on this screen. */
html .lp-root [id],html .ln [id]{scroll-margin-top:calc(var(--sn-h, 60px) + 6px)}

@media(max-width:1500px){
  .sn-top .sn-row1{gap:12px}
  .sn-top .sn-aud a{padding:9px 12px;font-size:13.5px;gap:7px}
  .sn-top .sn-aud svg{width:18px;height:18px}
  .sn-top .sn-common{gap:11px}
  .sn-top .sn-box,.sn-top .sn-lnk{font-size:13px;letter-spacing:.06em}
  .sn-top .su .su-btn{font-size:15px;padding:9px 14px}
}
/* ---- the tabs drop to their own full-width row ---- */
@media(max-width:1300px){
  .sn-top .sn-row1{flex-wrap:wrap;gap:10px;padding:8px 16px 10px}
  .sn-top .sn-aud{order:3;width:100%;justify-content:space-between}
  .sn-top .sn-aud a{flex:1;justify-content:center;padding:9px 6px}
  .sn-top .sn-sub{padding:0 16px}
  .sn-top .sn-sub a{padding:13px 9px;font-size:14.5px}
}
/* ---- phones: logo · language · Sign up · ☰; Brandkit, Team and Contact in the ☰ panel ---- */
@media(max-width:700px){
  .sn-top .sn-bm{width:42px;height:42px}
  .sn-top .sn-common{gap:8px}
  .sn-top .sn-common > .su{order:1;position:static}
  .sn-top .sn-more{order:2;display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;padding:0;background:transparent;color:var(--cream);border:2px solid #3a3a30;font-size:18px;line-height:1;cursor:pointer}
  .sn-top .sn-more:hover,.sn-top .sn-more[aria-expanded="true"]{border-color:var(--yellow);color:var(--yellow)}
  .sn-top .sn-more:focus-visible{outline:3px solid var(--yellow);outline-offset:2px}
  .sn-top .sn-extra{display:none;position:absolute;top:62px;right:12px;z-index:121;min-width:210px;flex-direction:column;gap:6px;padding:10px;background:var(--ink);border:3px solid var(--yellow);border-radius:12px;box-shadow:6px 6px 0 var(--red)}
  .sn-top .sn-extra.sn-open{display:flex}
  .sn-top .sn-extra .sn-lnk,.sn-top .sn-extra .sn-box{display:block;padding:12px 14px;border:0;font-size:14px;text-align:start}
  .sn-top .sn-extra .sn-on{color:var(--yellow);background:none}
  /* the Sign up menu fills the width, just below the logo row */
  .sn-top .su .su-panel{left:12px;right:12px;top:66px;width:auto;max-width:none;max-height:calc(100vh - 90px);overflow:auto}
}
@media(max-width:480px){
  .sn-top .sn-row1{padding:8px 12px 10px;gap:8px}
  .sn-top .sn-t{display:none}
  .sn-top .sn-aud{padding:4px;gap:2px}
  .sn-top .sn-aud a{font-size:11.5px;padding:8px 4px}
  .sn-top .sn-aud svg{display:none}
  .sn-top .su .su-btn{padding:8px 12px;font-size:13px;margin-right:3px;box-shadow:3px 3px 0 var(--cream)}
  .sn-top .sn-sub{padding:0 12px}
  .sn-top .sn-tag{font-size:10px;padding:4px 7px;margin-right:4px}
  .sn-top .sn-sub a{font-size:13.5px;padding:11px 8px}
}
@media(max-width:350px){.sn-top .sn-aud a{font-size:10px}}
</style>
