<template>
<div class="dp" :class="{ 'dp-wait': !ready }" @click="onClick" style="font-family: 'Space Grotesk', system-ui, sans-serif; color: #14140f; background: #f0e3bd; overflow-x: clip">
<SiteNav audience="companies" bare />
<!-- HERO: the rewards toll gate -->
<section style="position: relative; overflow: hidden; padding: 72px 24px 84px; background: #14140f; color: #f0e3bd">
<div aria-hidden="true" style="position: absolute; inset: 0; background-image: linear-gradient(rgba(240,227,189,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(240,227,189,.05) 1px, transparent 1px); background-size: 48px 48px"></div>
<div :dir="v.tdir" style="position: relative; max-width: 1200px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 44px 60px; align-items: center">
<div style="flex: 1 1 460px; min-width: 0">
<template v-if="v.loading"><p role="status" style="margin: 0; font: 400 28px Bungee; color: #f6f0dc">{{ v.wait }}</p></template>
<template v-if="v.open">
<p style="margin: 0; display: inline-block; padding: 8px 14px; background: #ffd21f; color: #14140f; font: 700 13px 'JetBrains Mono'; letter-spacing: .1em; animation: bob 2.4s ease-in-out infinite">{{ v.tx.k28 }}</p>
<h1 :style="`margin: 20px 0 18px; font-family: Bungee, sans-serif; font-weight: 400; font-size: ${v.h1}; line-height: .98; color: #f6f0dc; animation: skid 1.1s cubic-bezier(.2,.9,.25,1) both`">{{ v.tx.k29 }} <span style="color: #ffd21f; text-shadow: 6px 6px 0 #e5402b">{{ v.tx.k30 }}</span></h1>
<p style="margin: 0; max-width: 520px; font-size: 20px; line-height: 1.5">{{ v.hello }}</p>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px; font: 700 13px 'JetBrains Mono'">
<span style="display: inline-flex; align-items: center; gap: 9px; padding: 9px 14px; border: 2px solid #f6f0dc; border-radius: 999px; color: #f6f0dc"><span aria-hidden="true" style="width: 11px; height: 11px; border-radius: 50%; background: #2fb45a; animation: twinkle 1.8s ease-in-out infinite"></span><bdi>{{ v.number }}</bdi> · {{ v.tx.k32 }}</span>
<span v-if="v.validUntil" style="display: inline-flex; align-items: center; padding: 9px 14px; border: 2px solid #4a4a3c; border-radius: 999px">{{ v.validUntil }}</span>
<span v-if="v.country" style="display: inline-flex; align-items: center; padding: 9px 14px; border: 2px solid #4a4a3c; border-radius: 999px">{{ v.country }}</span>
</div>
</template>
<template v-if="v.closed">
<p style="margin: 0; display: inline-flex; align-items: center; gap: 10px; padding: 8px 14px; background: #e5402b; color: #14140f; font: 700 13px 'JetBrains Mono'; letter-spacing: .1em"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>{{ v.gate.tag }}</p>
<h1 style="margin: 20px 0 18px; font-family: Bungee, sans-serif; font-weight: 400; font-size: clamp(36px, 4.4vw, 62px); line-height: 1.04; color: #f6f0dc; text-wrap: balance">{{ v.gate.title }}</h1>
<p style="margin: 0; max-width: 520px; font-size: 20px; line-height: 1.5">{{ v.gate.text }}</p>
</template>
</div>
<div style="flex: 1 1 480px; min-width: 0">
<svg viewBox="0 0 600 420" width="100%" role="img" :aria-label="v.sceneLabel" style="display: block; direction: ltr; border-radius: 24px; border: 4px solid #f6f0dc; box-shadow: 10px 10px 0 #ffd21f; box-sizing: border-box; background: #9bd3ea">
<circle cx="86" cy="78" r="34" fill="#ffd21f" />
<g fill="#fff" style="animation: tgCloud 34s linear infinite"><path d="M-120 96h92a17 17 0 0 0 0-34 26 26 0 0 0-49-9 21 21 0 0 0-33 13 15 15 0 0 0-10 30Z" /><path d="M150 66h74a14 14 0 0 0 0-28 21 21 0 0 0-40-7 17 17 0 0 0-26 11 12 12 0 0 0-8 24Z" /></g>
<path d="M0 250Q90 176 190 236T390 218T600 240V310H0Z" fill="#7cc27f" />
<path d="M0 282Q150 236 300 272T600 262V312H0Z" fill="#4f9d5c" />
<rect y="300" width="600" height="120" fill="#2b2b24" /><rect y="296" width="600" height="8" fill="#f6f0dc" />
<path d="M0 386H640" stroke="#ffd21f" stroke-width="6" stroke-dasharray="34 34" />
<!-- booth -->
<path d="M262 118V300M448 118V300" stroke="#14140f" stroke-width="9" />
<rect x="296" y="150" width="124" height="150" fill="#f6f0dc" stroke="#14140f" stroke-width="5" />
<rect x="308" y="180" width="100" height="58" rx="5" fill="#14140f" />
<g fill="none" stroke="#14140f" stroke-width="4"><path d="M296 256H420" /></g>
<template v-if="v.open">
<g style="animation: tgOff 8s linear infinite; opacity: 0"><text x="358" y="206" text-anchor="middle" fill="#ffd21f" style="font: 700 12px 'JetBrains Mono', monospace">{{ v.tx.k34 }}</text><text x="358" y="223" text-anchor="middle" fill="#ffd21f" style="font: 700 12px 'JetBrains Mono', monospace">{{ v.tx.k35 }}</text></g>
<g style="animation: tgOn 8s linear infinite"><rect x="308" y="180" width="100" height="58" rx="5" fill="#2fb45a" /><path d="M344 206l10 11 20-22" fill="none" stroke="#14140f" stroke-width="7" /></g>
</template>
<template v-if="v.closed"><rect x="308" y="180" width="100" height="58" rx="5" fill="#e5402b" /><path d="M345 196l26 26M371 196l-26 26" stroke="#14140f" stroke-width="8" /></template>
<path d="M240 118H470L456 152H254Z" fill="#ffd21f" stroke="#14140f" stroke-width="5" />
<g fill="#14140f"><path d="M262 120h22l-14 30h-14ZM306 120h22l-10 30h-20ZM350 120h22l-4 30h-20ZM394 120h22l2 30h-20ZM436 120h22l-8 30h-10Z" /></g>
<rect x="222" y="44" width="266" height="66" rx="8" fill="#14140f" stroke="#ffd21f" stroke-width="5" />
<text x="355" y="90" text-anchor="middle" fill="#f6f0dc" style="font: 400 36px Bungee, sans-serif">{{ v.tx.k36 }}</text>
<!-- car -->
<g :style="v.carStyle">
<template v-if="v.open"><g style="animation: tgGift 8s linear infinite; transform-origin: 262px 256px"><rect x="238" y="238" width="46" height="34" fill="#e5402b" stroke="#14140f" stroke-width="4" /><path d="M261 238v34M234 238h54" stroke="#ffd21f" stroke-width="7" /><path d="M261 236c-20-4-20-22-8-20 7 1 8 12 8 20 0-8 3-19 9-20 12-2 11 16-9 20Z" fill="#ffd21f" stroke="#14140f" stroke-width="3" /></g></template>
<path d="M214 312L232 278Q236 272 244 272H298Q306 272 311 278L334 310Z" fill="#dff3fb" stroke="#14140f" stroke-width="5" /><path d="M270 273V312" stroke="#14140f" stroke-width="5" />
<path d="M190 322Q190 308 206 308H336Q372 310 376 332V346Q376 352 368 352H198Q190 352 190 344Z" fill="#ffd21f" stroke="#14140f" stroke-width="5" />
<rect x="358" y="322" width="16" height="11" rx="4" fill="#fff" stroke="#14140f" stroke-width="3" /><rect x="190" y="322" width="10" height="13" fill="#e5402b" stroke="#14140f" stroke-width="3" />
<g fill="#14140f"><circle cx="230" cy="352" r="20" /><circle cx="338" cy="352" r="20" /></g><g fill="#c9bc95"><circle cx="230" cy="352" r="8" /><circle cx="338" cy="352" r="8" /></g>
</g>
<!-- barrier -->
<g :style="v.armStyle"><rect x="386" y="288" width="140" height="16" rx="6" fill="#f6f0dc" stroke="#14140f" stroke-width="4" /><path d="M402 290h18l-8 12h-18ZM438 290h18l-8 12h-18ZM474 290h18l-8 12h-18Z" fill="#e5402b" /></g>
<rect x="508" y="228" width="34" height="144" rx="6" fill="#14140f" stroke="#f6f0dc" stroke-width="3" /><circle cx="525" cy="296" r="6" fill="#8a846f" />
<circle cx="525" cy="246" r="9" fill="#4a2621" /><circle cx="525" cy="270" r="9" fill="#1d3a26" />
<template v-if="v.open"><circle cx="525" cy="246" r="9" fill="#e5402b" style="opacity: 0; animation: tgOff 8s linear infinite" /><circle cx="525" cy="270" r="9" fill="#2fb45a" style="animation: tgOn 8s linear infinite" /></template>
<template v-if="v.closed"><circle cx="525" cy="246" r="9" fill="#e5402b" style="animation: twinkle 1.2s ease-in-out infinite" /></template>
</svg>
</div>
</div>
<template v-if="v.hasOffers">
<div :dir="v.tdir" style="position: relative; max-width: 1200px; margin: 56px auto 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 18px"><template v-for="(s, sI) in v.stats" :key="sI"><div style="display: flex; align-items: center; gap: 16px; padding: 14px 18px; border: 2px solid #3a3a30; border-radius: 14px; background: #1d1d17"><span style="display: flex; gap: 4px; direction: ltr"><template v-for="(d, dI) in s.digits" :key="dI"><span :style="`width: 36px; height: 48px; display: flex; align-items: center; justify-content: center; overflow: hidden; border-radius: 6px; background: ${s.bg}; color: #14140f; font: 400 30px Bungee`"><span style="animation: odo .7s cubic-bezier(.2,.9,.25,1.2) both">{{ d }}</span></span></template></span><span style="font-size: 17px; font-weight: 500; color: #f6f0dc">{{ s.label }}</span></div></template></div>
</template>
</section>

<template v-if="v.open">
<!-- HOW TO USE A CODE -->
<template v-if="v.hasOffers">
<section aria-label="How to use a code" style="padding: 26px 24px; background: #ffd21f; border-top: 4px solid #14140f; border-bottom: 4px solid #14140f">
<ol :dir="v.tdir" style="list-style: none; max-width: 1200px; margin: 0 auto; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 14px 28px">
<li style="display: flex; align-items: center; gap: 14px"><span aria-hidden="true" style="flex: 0 0 48px; height: 48px; display: flex; align-items: center; justify-content: center; border-radius: 12px; background: #14140f; color: #ffd21f; font: 400 22px Bungee">1</span><span style="font: 400 19px/1.2 Bungee, 'Space Grotesk', sans-serif">{{ v.tx.k37 }}</span></li>
<li style="display: flex; align-items: center; gap: 14px"><span aria-hidden="true" style="flex: 0 0 48px; height: 48px; display: flex; align-items: center; justify-content: center; border-radius: 12px; background: #14140f; color: #ffd21f; font: 400 22px Bungee">2</span><span style="font: 400 19px/1.2 Bungee, 'Space Grotesk', sans-serif">{{ v.tx.k38 }}</span></li>
<li style="display: flex; align-items: center; gap: 14px"><span aria-hidden="true" style="flex: 0 0 48px; height: 48px; display: flex; align-items: center; justify-content: center; border-radius: 12px; background: #14140f; color: #ffd21f; font: 400 22px Bungee">3</span><span style="font: 400 19px/1.2 Bungee, 'Space Grotesk', sans-serif">{{ v.tx.k39 }}</span></li>
</ol>
</section>
</template>

<!-- CODES -->
<section id="codes" style="padding: 72px 24px 96px; background: #f0e3bd">
<div :dir="v.tdir" style="max-width: 1200px; margin: 0 auto">
<template v-if="v.hasOffers">
<div style="display: flex; flex-wrap: wrap; gap: 14px; align-items: flex-end">
<div style="flex: 999 1 380px; min-width: 0"><label for="rw-q" style="display: block; margin-bottom: 8px; font-weight: 700; font-size: 15px">{{ v.tx.k40 }}</label><div style="position: relative"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#14140f" stroke-width="3" aria-hidden="true" style="position: absolute; inset-inline-start: 18px; top: 19px"><circle cx="10" cy="10" r="7" /><path d="M15.5 15.5L22 22" /></svg><input id="rw-q" class="fld" type="search" :value="v.q" @input="v.onQ" :placeholder="v.ph" style="width: 100%; height: 60px; box-sizing: border-box; padding-block: 0; padding-inline: 54px 16px; border: 4px solid #14140f; border-radius: 14px; background: #fff; color: #14140f; box-shadow: 5px 5px 0 #14140f; font: 500 18px 'Space Grotesk', sans-serif"></div></div>
<div style="flex: 1 1 220px"><label for="rw-sort" style="display: block; margin-bottom: 8px; font-weight: 700; font-size: 15px">{{ v.tx.k41 }}</label><select id="rw-sort" class="fld" :value="v.sort" @change="v.onSort" style="width: 100%; height: 60px; padding: 0 14px; border: 4px solid #14140f; border-radius: 14px; background: #ffd21f; color: #14140f; box-shadow: 5px 5px 0 #14140f; font: 700 17px 'Space Grotesk', sans-serif; cursor: pointer"><option value="soon">{{ v.tx.k42 }}</option><option value="shop">{{ v.tx.k43 }}</option></select></div>
</div>
<p aria-live="polite" style="margin: 26px 0 20px; font: 700 14px 'JetBrains Mono', monospace; color: #4d4736">{{ v.showing }}</p>
<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 330px), 1fr)); gap: 30px 28px">
<template v-for="(o, oI) in v.offers" :key="o.id">
<article class="tix" style="position: relative; display: flex; flex-direction: column; border: 4px solid #14140f; border-radius: 18px; background: #fff; box-shadow: 8px 8px 0 #14140f">
<div :style="`display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-bottom: 4px solid #14140f; border-radius: 13px 13px 0 0; background: ${o.c}`"><span aria-hidden="true" :style="`flex: 0 0 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 10px; background: #14140f; color: ${o.c}`"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path :d="o.icon" /></svg></span><h2 style="flex: 1; min-width: 0; margin: 0; font: 700 18px/1.2 'Space Grotesk', sans-serif">{{ o.shop }}</h2><span style="padding: 4px 10px; border: 2px solid #14140f; border-radius: 999px; background: #f6f0dc; font: 700 12px 'JetBrains Mono'">{{ v.tx.k44 }}</span></div>
<div style="flex: 1; display: flex; flex-direction: column; gap: 10px; padding: 20px 18px 22px">
<div style="font: 400 27px/1.08 Bungee, 'Space Grotesk', sans-serif">{{ o.title }}</div>
<p v-if="o.desc" style="margin: 0; font-size: 16px; line-height: 1.45; color: #3d3a2c">{{ o.desc }}</p>
<template v-if="o.hasEnd"><div class="rw-badges" style="margin-top: auto; padding-top: 8px; display: flex; align-items: center; gap: 10px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#14140f" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true" style="flex: 0 0 auto"><path d="M4 21V4h9v17M2 21h13M6.5 7.5h4v4h-4ZM13 11h2.5v6a2 2 0 0 0 4 0V9l-3-3" /></svg><span aria-hidden="true" style="flex: 1; height: 12px; border: 2px solid #14140f; border-radius: 999px; overflow: hidden; background: #f0e3bd; display: flex"><span :style="`width: ${o.fuel}; background: ${o.fc}`"></span></span><span :style="`padding: 4px 10px; border: 2px solid #14140f; border-radius: 999px; background: ${o.eb}; font-weight: 700; font-size: 13px; white-space: nowrap`">{{ o.ends }}</span></div></template>
</div>
<div style="position: relative; padding: 20px 18px 16px; border-top: 3px dashed #14140f; border-radius: 0 0 13px 13px; background: #fff8dc">
<span aria-hidden="true" style="position: absolute; left: -4px; top: -14px; width: 13px; height: 25px; box-sizing: border-box; border: 4px solid #14140f; border-left: 0; border-radius: 0 13px 13px 0; background: #f0e3bd"></span><span aria-hidden="true" style="position: absolute; right: -4px; top: -14px; width: 13px; height: 25px; box-sizing: border-box; border: 4px solid #14140f; border-right: 0; border-radius: 13px 0 0 13px; background: #14140f"></span>
<div style="display: flex; gap: 10px"><code dir="ltr" style="flex: 1; min-width: 0; display: flex; align-items: center; justify-content: center; padding: 6px; border: 3px dashed #14140f; border-radius: 10px; background: #fff; font: 700 19px 'JetBrains Mono', monospace; letter-spacing: .06em; overflow-wrap: anywhere; user-select: all" class="rw-code" :data-id="o.id">{{ o.code }}</code><button type="button" class="cpy" @click="o.copy" :aria-label="o.aria" :style="`min-width: 104px; height: 52px; padding: 0 14px; border: 3px solid #14140f; border-radius: 10px; background: ${o.bb}; color: #14140f; font: 700 16px 'Space Grotesk', sans-serif; cursor: pointer; white-space: nowrap`">{{ o.bt }}</button></div>
<a v-if="o.link" class="goL" :href="o.link" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; gap: 7px; min-height: 44px; margin-top: 4px; font-weight: 700; font-size: 15px">{{ o.go }}<span class="goA" aria-hidden="true">{{ v.arrow }}</span></a>
</div>
<template v-if="o.done"><span aria-hidden="true" style="position: absolute; inset-inline-end: 16px; top: 78px; padding: 6px 12px; border: 4px solid #1d7a3a; border-radius: 8px; background: rgba(255,255,255,.9); color: #1d7a3a; font: 400 17px Bungee; transform: rotate(-10deg); animation: stampIn .35s cubic-bezier(.2,.9,.3,1.3) both">{{ o.bt }}</span></template>
</article>
</template>
</div>
<template v-if="v.more"><div style="display: flex; justify-content: center; margin-top: 48px"><button type="button" class="btn" @click="v.showMore" style="padding: 17px 32px; background: #14140f; color: #ffd21f; border: 3px solid #14140f; box-shadow: 6px 6px 0 #e5402b; font: 400 19px Bungee; cursor: pointer">{{ v.tx.k45 }}</button></div></template>
</template>
<template v-if="v.empty">
<div style="max-width: 620px; margin: 10px auto; padding: 40px 24px; text-align: center; border: 4px dashed #14140f; border-radius: 20px; background: #f6f0dc">
<svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true"><rect x="19" y="19" width="58" height="58" rx="7" transform="rotate(45 48 48)" fill="#ffd21f" stroke="#14140f" stroke-width="5" /><path d="M37 64V43a11 11 0 0 1 22 0v14M50 50l9 10 9-10" fill="none" stroke="#14140f" stroke-width="6" /></svg>
<h2 style="margin: 14px 0 8px; font-family: Bungee, sans-serif; font-weight: 400; font-size: 28px; line-height: 1.1">{{ v.emptyTitle }}</h2><p style="margin: 0; font-size: 18px; color: #4d4736">{{ v.emptyText }}</p>
</div>
</template>
</div>
</section>
</template>

<!-- TERMS -->
<section style="padding: 26px 24px; background: #f6f0dc; border-top: 4px solid #14140f"><p :dir="v.tdir" style="max-width: 1200px; margin: 0 auto; font-size: 15px; line-height: 1.5; color: #4d4736">{{ v.tx.k46 }}</p></section>

<SiteFooter audience="companies" />
</div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SiteNav from '../components/SiteNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import { useDesignPage } from '../site/page'
import { useSitePage } from '../site/useSitePage'
import Page from '../site/rewards/logic.js'
import en from '../site/rewards/en.json'
import css from '../site/rewards/page.css?inline'
import '../site/site.css'
import { EXPIRED_LINK, RewardsError, getRewards, hasToken, saveToken, type RewardsInfo } from '../lib/rewardsApi'

// The page's data is in src/site/rewards/logic.js, its texts in en.json and tr/<language>.json.
const { v, page, ready } = useDesignPage(Page, { title: "Your rewards", en, css, load: import.meta.glob('../site/rewards/tr/*.json') })
const { onClick } = useSitePage()

// People arrive from their license message with ?token=… (a rewards-only token). It is kept for this
// tab and taken out of the address bar; the codes come from the backend (rewardsApi.ts).
const route = useRoute()
const router = useRouter()
function show(state: 'loading' | 'ready' | 'locked' | 'error', info: RewardsInfo | null = null, message = '') {
  page.props = { state, info, message }
  page.setState({})
}

onMounted(async () => {
  const token = typeof route.query.token === 'string' ? route.query.token : ''
  if (token) {
    saveToken(token)
    router.replace({ path: '/rewards', query: {} }) // keep the token out of the address bar
  }
  if (route.query.error === 'licence') return show('locked') // an old link after the license stopped being valid
  if (route.query.error || !hasToken()) return show('error', null, EXPIRED_LINK)
  try {
    show('ready', await getRewards())
  } catch (e) {
    show('error', null, e instanceof RewardsError ? e.message : 'Something went wrong. Please try again.')
  }
})
</script>
