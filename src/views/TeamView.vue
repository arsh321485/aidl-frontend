<template>
<div class="dp" :class="{ 'dp-wait': !ready }" @click="onClick" style="font-family: 'Space Grotesk', system-ui, sans-serif; color: #14140f; background: #f0e3bd; overflow-x: clip">
<SiteNav audience="companies" bare />

<!-- HERO -->
<section style="position: relative; overflow: hidden; padding: 90px 24px 0; background: #14140f; color: #f0e3bd">
<div aria-hidden="true" style="position: absolute; inset: 0; background: radial-gradient(ellipse 60% 50% at 50% 0%, rgba(255,210,31,.18), transparent 70%)"></div>
<div style="position: relative; max-width: 1200px; margin: 0 auto; text-align: center">
<p :dir="v.tdir" style="margin: 0; display: inline-block; padding: 8px 14px; background: #ffd21f; color: #14140f; font: 700 13px 'JetBrains Mono'; letter-spacing: .1em; animation: bob 2.4s ease-in-out infinite">{{ v.tx.k17 }}</p>
<h1 :dir="v.tdir" style="margin: 20px 0 14px; font-family: Bungee, sans-serif; font-weight: 400; font-size: clamp(54px, 8vw, 120px); line-height: .95; color: #f6f0dc; animation: skid 1.1s cubic-bezier(.2,.9,.25,1) both">{{ v.tx.k18 }} <span style="color: #ffd21f; text-shadow: 6px 6px 0 #e5402b">{{ v.tx.k19 }}</span></h1>
<p :dir="v.tdir" style="margin: 0 auto; max-width: 620px; font-size: 21px; line-height: 1.5">{{ v.tx.k20 }}</p>
<div style="display: flex; justify-content: center; gap: 12px; margin-top: 26px; flex-wrap: wrap">
<div style="padding: 12px 18px; border: 2px solid #3a3a30; border-radius: 14px"><div style="font: 400 34px Bungee; color: #ffd21f">19</div><div style="font: 700 10px 'JetBrains Mono'; letter-spacing: .1em">{{ v.tx.k21 }}</div></div>
<div style="padding: 12px 18px; border: 2px solid #3a3a30; border-radius: 14px"><div style="font: 400 34px Bungee; color: #ffd21f">4</div><div style="font: 700 10px 'JetBrains Mono'; letter-spacing: .1em">{{ v.tx.k22 }}</div></div>
<div style="padding: 12px 18px; border: 2px solid #3a3a30; border-radius: 14px"><div style="font: 400 34px Bungee; color: #ffd21f">1</div><div style="font: 700 10px 'JetBrains Mono'; letter-spacing: .1em">{{ v.tx.k23 }}</div></div>
</div>
</div>
<div aria-hidden="true" style="position: relative; height: 140px; margin-top: 50px; background: #26261e; border-top: 4px solid #ffd21f">
<div style="position: absolute; left: 0; right: -68px; top: 64px; height: 5px; background: repeating-linear-gradient(90deg, #ffd21f 0 34px, transparent 34px 68px); animation: dashMove .5s linear infinite"></div>
<div style="position: absolute; top: 22px; animation: busRide 14s linear infinite">
<svg width="360" height="100" viewBox="0 0 360 100"><rect x="6" y="10" width="340" height="70" rx="16" fill="#ffd21f" stroke="#14140f" stroke-width="4" /><rect x="18" y="20" width="300" height="30" rx="6" fill="#8fb4cf" stroke="#14140f" stroke-width="3" /><path d="M80 20 V50 M140 20 V50 M200 20 V50 M260 20 V50" stroke="#14140f" stroke-width="3" /><rect x="326" y="22" width="16" height="44" rx="4" fill="#8fb4cf" stroke="#14140f" stroke-width="3" /><text x="170" y="72" text-anchor="middle" font-family="Bungee" font-size="16" fill="#14140f">{{ v.tx.k24 }}</text><circle cx="70" cy="82" r="14" fill="#14140f" /><circle cx="70" cy="82" r="5" fill="#8b8b80" /><circle cx="280" cy="82" r="14" fill="#14140f" /><circle cx="280" cy="82" r="5" fill="#8b8b80" /><rect x="344" y="58" width="10" height="8" fill="#fff6c4" /></svg>
<div style="position: absolute; left: 22px; top: 12px; width: 296px; height: 26px; overflow: hidden; border-radius: 4px"><div style="display: flex; gap: 6px; padding: 2px 6px; animation: busFaces 3s steps(1) infinite">
<span style="flex: 0 0 22px; height: 26px; display: flex; flex-direction: column; align-items: center"><span style="width: 12px; height: 12px; border-radius: 50%; background: #14140f"></span><span style="width: 20px; height: 12px; margin-top: 2px; border-radius: 10px 10px 0 0; background: #e5402b"></span></span><span style="flex: 0 0 22px; height: 26px; display: flex; flex-direction: column; align-items: center"><span style="width: 12px; height: 12px; border-radius: 50%; background: #14140f"></span><span style="width: 20px; height: 12px; margin-top: 2px; border-radius: 10px 10px 0 0; background: #2c6fd1"></span></span><span style="flex: 0 0 22px; height: 26px; display: flex; flex-direction: column; align-items: center"><span style="width: 12px; height: 12px; border-radius: 50%; background: #14140f"></span><span style="width: 20px; height: 12px; margin-top: 2px; border-radius: 10px 10px 0 0; background: #2fb45a"></span></span><span style="flex: 0 0 22px; height: 26px; display: flex; flex-direction: column; align-items: center"><span style="width: 12px; height: 12px; border-radius: 50%; background: #14140f"></span><span style="width: 20px; height: 12px; margin-top: 2px; border-radius: 10px 10px 0 0; background: #14140f"></span></span><span style="flex: 0 0 22px; height: 26px; display: flex; flex-direction: column; align-items: center"><span style="width: 12px; height: 12px; border-radius: 50%; background: #14140f"></span><span style="width: 20px; height: 12px; margin-top: 2px; border-radius: 10px 10px 0 0; background: #e5402b"></span></span><span style="flex: 0 0 22px; height: 26px; display: flex; flex-direction: column; align-items: center"><span style="width: 12px; height: 12px; border-radius: 50%; background: #14140f"></span><span style="width: 20px; height: 12px; margin-top: 2px; border-radius: 10px 10px 0 0; background: #2c6fd1"></span></span><span style="flex: 0 0 22px; height: 26px; display: flex; flex-direction: column; align-items: center"><span style="width: 12px; height: 12px; border-radius: 50%; background: #14140f"></span><span style="width: 20px; height: 12px; margin-top: 2px; border-radius: 10px 10px 0 0; background: #2fb45a"></span></span><span style="flex: 0 0 22px; height: 26px; display: flex; flex-direction: column; align-items: center"><span style="width: 12px; height: 12px; border-radius: 50%; background: #14140f"></span><span style="width: 20px; height: 12px; margin-top: 2px; border-radius: 10px 10px 0 0; background: #14140f"></span></span><span style="flex: 0 0 22px; height: 26px; display: flex; flex-direction: column; align-items: center"><span style="width: 12px; height: 12px; border-radius: 50%; background: #14140f"></span><span style="width: 20px; height: 12px; margin-top: 2px; border-radius: 10px 10px 0 0; background: #e5402b"></span></span><span style="flex: 0 0 22px; height: 26px; display: flex; flex-direction: column; align-items: center"><span style="width: 12px; height: 12px; border-radius: 50%; background: #14140f"></span><span style="width: 20px; height: 12px; margin-top: 2px; border-radius: 10px 10px 0 0; background: #2c6fd1"></span></span><span style="flex: 0 0 22px; height: 26px; display: flex; flex-direction: column; align-items: center"><span style="width: 12px; height: 12px; border-radius: 50%; background: #14140f"></span><span style="width: 20px; height: 12px; margin-top: 2px; border-radius: 10px 10px 0 0; background: #2fb45a"></span></span><span style="flex: 0 0 22px; height: 26px; display: flex; flex-direction: column; align-items: center"><span style="width: 12px; height: 12px; border-radius: 50%; background: #14140f"></span><span style="width: 20px; height: 12px; margin-top: 2px; border-radius: 10px 10px 0 0; background: #14140f"></span></span>
</div></div>
</div>
</div>
</section>

<!-- CREW GRID -->
<section style="padding: 70px 24px 96px; background: #f0e3bd">
<div style="max-width: 1240px; margin: 0 auto">
<div :key="v.gridKey" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 26px">
<template v-for="(p, pI) in v.crew" :key="pI">
<article class="plate" tabindex="0" :aria-label="`${p.n}, ${p.r}`" :style="`--c: ${p.c}; position: relative; height: 310px; perspective: 1000px; animation: dealIn .6s calc(${pI} * .05s) cubic-bezier(.2,.9,.25,1.2) both`">
<div class="plateIn" style="position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform .7s cubic-bezier(.3,1.3,.5,1)">
<div style="position: absolute; inset: 0; backface-visibility: hidden; display: flex; flex-direction: column; border-radius: 18px; background: #14140f; border: 3px solid #14140f; box-shadow: 6px 6px 0 var(--c); overflow: hidden">
<div style="position: relative; flex: 1; display: flex; align-items: center; justify-content: center; padding-top: 6px; background: radial-gradient(circle at 50% 120%, var(--c), transparent 70%)">
<div style="position: relative; display: flex; flex-direction: column; align-items: center; gap: 10px">
<div class="phWrap" style="position: relative; width: 138px; height: 138px">
<span aria-hidden="true" style="position: absolute; inset: -9px; border-radius: 50%; border: 3px dashed var(--c); animation: spin 14s linear infinite"></span>
<div role="img" :aria-label="`Photo of ${p.n}`" class="crewPh" :style="`position: absolute; inset: 0; border-radius: 50%; border: 5px solid #ffd21f; background: ${p.photo}; box-shadow: 0 10px 24px rgba(0,0,0,.5); display: flex; align-items: center; justify-content: center; font: 400 44px Bungee; color: #14140f`">{{ p.fallback }}</div>
</div>
<div aria-hidden="true" :style="`display: flex; align-items: stretch; height: 30px; border-radius: 6px; border: 3px solid #14140f; background: ${p.plate}; box-shadow: 0 0 0 2px #f6f0dc; overflow: hidden`"><span style="width: 14px; background: #2c6fd1"></span><span style="display: flex; align-items: center; padding: 0 10px; font: 400 16px Bungee; color: #14140f; letter-spacing: .08em">{{ p.ini }} {{ p.num }}</span></div>
</div>
<span aria-hidden="true" :style="`position: absolute; left: 22%; bottom: 14px; width: 26px; height: 10px; border-radius: 50%; background: #fff6c4; box-shadow: 0 0 18px 6px rgba(255,246,196,.6); animation: lamp 3s calc(${pI} * .2s) ease-in-out infinite`"></span>
<span aria-hidden="true" :style="`position: absolute; right: 22%; bottom: 14px; width: 26px; height: 10px; border-radius: 50%; background: #fff6c4; box-shadow: 0 0 18px 6px rgba(255,246,196,.6); animation: lamp 3s calc(${pI} * .2s) ease-in-out infinite`"></span>
</div>
<div style="padding: 14px 16px; background: #f6f0dc; color: #14140f"><div style="font: 400 19px Bungee; line-height: 1.1">{{ p.n }}</div><div style="margin-top: 4px; font: 700 12px 'JetBrains Mono'; letter-spacing: .08em; color: var(--c)">{{ p.r }}</div></div>
</div>
<div :style="`position: absolute; inset: 0; backface-visibility: hidden; transform: rotateY(180deg); display: flex; flex-direction: column; border-radius: 16px; overflow: hidden; background: ${p.lbg}; color: ${p.lfg}; border: 4px solid #14140f; box-shadow: 6px 6px 0 #14140f; font-family: 'Arial Black', Arial, sans-serif`">
<div aria-hidden="true" :style="`position: absolute; inset: 0; background-image: radial-gradient(circle, transparent 5px, ${p.ldot} 6px, transparent 7px); background-size: 16px 16px; pointer-events: none`"></div>
<div style="position: relative; display: flex; align-items: center; gap: 10px; padding: 12px 14px; background: #14140f">
<span style="flex: 0 0 44px; height: 44px; border-radius: 50%; background: #ffcc00; display: flex; align-items: center; justify-content: center"><img :src="IMG.logo" alt="" width="38" height="38" style="border-radius: 50%"></span>
<span style="display: flex; flex-direction: column; gap: 2px"><span style="font: 900 17px 'Arial Black', Arial, sans-serif; color: #ffcc00; letter-spacing: .5px">{{ v.tx.k25 }}</span><span style="font: 700 10px Arial, sans-serif; color: #F5ECD2; letter-spacing: 1.6px">{{ v.tx.k26 }}</span></span>
</div>
<div aria-hidden="true" style="position: relative; height: 8px; background: repeating-linear-gradient(45deg, #14140f 0 6px, transparent 6px 12px)"></div>
<div style="position: relative; flex: 1; display: flex; gap: 12px; padding: 14px">
<div :style="`flex: 0 0 82px; height: 104px; border-radius: 8px; border: 3px solid ${p.lframe}; background: ${p.photo}; display: flex; align-items: center; justify-content: center; font: 400 28px Bungee; color: #14140f`">{{ p.fallback }}</div>
<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; font-family: Arial, sans-serif">
<span style="font-weight: 700; font-size: 9px; letter-spacing: 1px; opacity: .65">{{ v.tx.k27 }}</span>
<span style="font: 900 15px 'Arial Black', Arial, sans-serif; line-height: 1.1; text-transform: uppercase">{{ p.n }}</span>
<span style="margin-top: 5px; font-weight: 700; font-size: 9px; letter-spacing: 1px; opacity: .65">{{ v.tx.k28 }}</span>
<span style="font-weight: 700; font-size: 12px; text-transform: uppercase">{{ p.r }}</span>
<span style="margin-top: 5px; font-weight: 700; font-size: 9px; letter-spacing: 1px; opacity: .65">{{ v.tx.k29 }}</span>
<span :style="`font: 700 13px 'Courier New', monospace; color: ${p.lacc}`">AIDL-CREW-{{ p.num }}</span>
</div>
</div>
<div aria-hidden="true" style="position: relative; height: 34px; background: #14140f; display: flex; align-items: center"><span style="width: 100%; height: 3px; background: repeating-linear-gradient(90deg, #ffcc00 0 18px, transparent 18px 30px)"></span></div>
</div>
</div>
</article>
</template>
</div>
</div>
</section>

<!-- JOIN -->
<section style="position: relative; overflow: hidden; padding: 96px 24px; background: #ffd21f; border-top: 4px solid #14140f; text-align: center">
<h2 class="rv" :dir="v.tdir" style="margin: 0 0 12px; font-family: Bungee, sans-serif; font-weight: 400; font-size: clamp(34px, 5vw, 62px)">{{ v.tx.k30 }}</h2>
<p class="rv" :dir="v.tdir" style="margin: 0 auto 28px; max-width: 620px; font-size: 19px; line-height: 1.5">{{ v.tx.k31 }}</p>
<div style="display: flex; flex-wrap: wrap; gap: 14px; justify-content: center"><a class="btn" target="_blank" rel="noopener noreferrer" href="https://bookings.cloud.microsoft/book/ClientMeeting@secureitlabservices.com/?ismsaljsauthenabled" style="padding: 16px 26px; background: #14140f; color: #ffd21f; border: 3px solid #14140f; box-shadow: 5px 5px 0 #e5402b; text-decoration: none; font: 400 17px Bungee">{{ v.tx.k32 }}</a><a class="btn" href="/partners" style="padding: 16px 26px; background: #f6f0dc; color: #14140f; border: 3px solid #14140f; text-decoration: none; font: 400 17px Bungee">{{ v.tx.k33 }}</a></div>
</section>
<SiteFooter audience="companies" />
</div>
</template>

<script setup lang="ts">
import SiteNav from '../components/SiteNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import { IMG } from '../site/images'
import { useDesignPage } from '../site/page'
import { useSitePage } from '../site/useSitePage'
import Page from '../site/team/logic.js'
import en from '../site/team/en.json'
import css from '../site/team/page.css?inline'
import '../site/site.css'

// The page's data is in src/site/team/logic.js, its texts in en.json and tr/<language>.json.
const { v, ready } = useDesignPage(Page, { title: "The AIDL crew", en, css, load: import.meta.glob('../site/team/tr/*.json') })
const { onClick } = useSitePage()
</script>
