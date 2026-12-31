<template>
<!-- The hero (design: AIDL-hero-panel-handoff-v3/aidl-hero-panel.html): the view from the driver's seat. Desktop and mobile
     have their own scene; CSS shows one of them (mobile up to 760px). The scenes are trusted SVG
     files from src/assets/hero, shown with v-html. The Companies, Hospitals and Schools pages pass their text.
     Desktop fills the first screen below the sticky site nav (--sn-full, set by SiteNav). -->
<section ref="root" class="aidl-hero" :aria-label="title">
<div class="aidl-hero__cab">
<div class="aidl-hero__scenebox" aria-hidden="true" v-html="desktopScene"></div>
<div class="aidl-hero__copy">
<span class="aidl-hero__lab aidl-hero__tag">{{ tag }}</span>
<h1>{{ title }}</h1>
<p class="aidl-hero__sub">{{ sub }}</p>
<div class="aidl-hero__ctas">
<HeroLink class="aidl-hero__btn" :to="primaryHref">{{ primaryLabel }}</HeroLink>
<HeroLink class="aidl-hero__btn aidl-hero__btn--dark" :to="secondaryHref">{{ secondaryLabel }}</HeroLink>
</div>
</div>
</div>
<div class="aidl-hero__m">
<div class="aidl-hero__mcab">
<div class="aidl-hero__scenebox" aria-hidden="true" v-html="mobileScene"></div>
<div class="aidl-hero__mcopy">
<span class="aidl-hero__lab aidl-hero__tag">{{ tagShort || tag }}</span>
<h1>{{ title }}</h1>
</div>
</div>
<div class="aidl-hero__mbody">
<p>{{ sub }}</p>
<div class="aidl-hero__mctas">
<HeroLink class="aidl-hero__btn" :to="primaryHref">{{ primaryLabel }}</HeroLink>
<HeroLink class="aidl-hero__btn aidl-hero__btn--dark" :to="secondaryHref">{{ secondaryLabel }}</HeroLink>
</div>
<div class="aidl-hero__mock" aria-hidden="true">
<div class="aidl-hero__route">
<div class="aidl-hero__route-top"><span class="aidl-hero__lab">AIDL Drive · Route</span><span class="aidl-hero__lab aidl-hero__chip">AI Skills</span></div>
<div class="aidl-hero__route-title">Stop 1/7 · Know your vehicle</div>
<div class="aidl-hero__route-meta">READY · 61 MIN · <b>UP TO 345 XP</b></div>
<div class="aidl-hero__pills"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
<div class="aidl-hero__lab aidl-hero__route-count">0/7 stops done · 0/10 badges</div>
<div class="aidl-hero__route-btns"><span class="aidl-hero__lab">Drive</span><span class="aidl-hero__lab">Map</span></div>
</div>
<div class="aidl-hero__console">
<div><span class="aidl-hero__lab">Gear</span><b>N · Neutral</b></div>
<div><span class="aidl-hero__lab">Glovebox</span><b>0/17 tools</b></div>
<div><span class="aidl-hero__lab">Seat</span><b>Simpler words</b></div>
</div>
</div>
</div>
</div>
</section>
</template>

<script setup lang="ts">
import { defineComponent, h, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import desktopScene from '../assets/hero/drive-desktop.svg?raw'
import mobileScene from '../assets/hero/drive-mobile.svg?raw'

defineProps<{
  tag: string
  tagShort?: string // the mobile eyebrow, shorter
  title: string
  sub: string
  primaryLabel: string
  primaryHref: string // "#start" scrolls on this page; "/home#start" goes to another page
  secondaryLabel: string
  secondaryHref: string
}>()

// An in-page "#..." link stays a plain <a>; a site path uses the router.
const HeroLink = defineComponent({
  props: { to: { type: String, required: true } },
  setup(props, { slots }) {
    return () => (props.to.startsWith('#')
      ? h('a', { href: props.to }, slots.default?.())
      : h(RouterLink, { to: props.to }, { default: () => slots.default?.() }))
  },
})

// Pause the drive for reduced-motion users and while a scene is off screen or hidden (as in the design).
const root = ref<HTMLElement | null>(null)
const cleanups: (() => void)[] = []
onMounted(() => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  root.value?.querySelectorAll<SVGSVGElement>('svg.aidl-hero__scene').forEach((s) => {
    if (!s.pauseAnimations) return
    let visible = true
    const apply = () => { if (mq.matches || !visible) s.pauseAnimations(); else s.unpauseAnimations() }
    mq.addEventListener?.('change', apply)
    cleanups.push(() => mq.removeEventListener?.('change', apply))
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((e) => { visible = !!e[0]?.isIntersecting; apply() })
      io.observe(s)
      cleanups.push(() => io.disconnect())
    }
    apply()
  })
})
onBeforeUnmount(() => cleanups.forEach((f) => f()))
</script>

<style>
.aidl-hero{--aidl-hero-top:var(--sn-full,136px);--ink:#14140F;--cream:#F5ECD2;--yellow:#FFCC00;--red:#E23A2E;--green:#2EC866;background:var(--ink);color:var(--ink);font-family:"Space Grotesk",Arial,sans-serif;margin:0}
.aidl-hero *{box-sizing:border-box}
.aidl-hero__cab{position:relative;width:100%;height:min(max(560px,calc(100svh - var(--aidl-hero-top,136px))),calc(100vw * 856 / 1440));overflow:hidden;container-type:size}
.aidl-hero__scenebox{position:absolute;inset:0}
/* The scene and the mobile dashboard mock are pictures with English labels: keep them left-to-right in Arabic.
   SVG text inherits the page direction, and in RTL "start"/"end" anchors flip, so the labels slide off their panels. */
.aidl-hero__scenebox,.aidl-hero__mock{direction:ltr;unicode-bidi:isolate}
.aidl-hero__scene{position:absolute;inset:0;width:100%;height:100%;display:block}
.aidl-hero__lab{font:700 13px/1.3 "JetBrains Mono",monospace;letter-spacing:.08em;text-transform:uppercase}
.aidl-hero__copy{position:absolute;left:50%;transform:translateX(-50%);width:min(100%,108cqh);top:10.3%;text-align:center;display:flex;flex-direction:column;align-items:center;gap:1.85cqh}
.aidl-hero__tag{background:var(--ink);color:var(--yellow);padding:.76cqh 1.51cqh;border-radius:.67cqh;font-size:max(11px,1.55cqh)}
.aidl-hero h1{margin:0;font:400 7.23cqh/1 Bungee,"Arial Black",sans-serif;color:var(--red);text-shadow:.5cqh .5cqh 0 var(--ink)}
.aidl-hero__sub{margin:0;font-size:max(14px,2.1cqh);line-height:1.4;max-width:97.6cqh}
.aidl-hero__ctas{display:flex;gap:1.68cqh;margin-top:.5cqh}
.aidl-hero__btn{display:inline-flex;align-items:center;padding:1.26cqh 2.35cqh;border:.34cqh solid var(--ink);border-radius:1.18cqh;background:var(--yellow);color:var(--ink);font:400 max(13px,1.77cqh) Bungee,"Arial Black",sans-serif;text-decoration:none;box-shadow:.47cqh .47cqh 0 var(--ink)}
.aidl-hero__btn--dark{background:var(--ink);color:var(--yellow);box-shadow:.47cqh .47cqh 0 var(--yellow)}
.aidl-hero__btn:hover{transform:translate(-1px,-1px)}
.aidl-hero__btn:focus-visible{outline:3px solid var(--red);outline-offset:3px}
.aidl-hero__m{display:none;background:#1d1d16}
.aidl-hero__mcab{position:relative;width:100%;aspect-ratio:540/776;overflow:hidden;container-type:inline-size}
.aidl-hero__mcopy{position:absolute;left:5%;right:5%;top:10.6%;display:flex;flex-direction:column;align-items:center;gap:2.6cqw;text-align:center}
.aidl-hero__mcopy .aidl-hero__tag{font-size:2.7cqw;padding:1.2cqw 2.2cqw;border-radius:1cqw}
.aidl-hero__mcopy h1{font-size:9.4cqw;line-height:1.02;text-shadow:.8cqw .8cqw 0 var(--ink)}
.aidl-hero__mbody{padding:4px 18px 28px;color:var(--cream)}
.aidl-hero__mbody p{margin:0 0 16px;font-size:16px;line-height:1.5;color:#e8e2cf}
.aidl-hero__mctas{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:22px}
.aidl-hero__mctas .aidl-hero__btn{font-size:15px;padding:12px 18px;border-width:3px;border-radius:10px;min-height:48px;box-shadow:4px 4px 0 var(--cream)}
.aidl-hero__mctas .aidl-hero__btn--dark{border-color:var(--yellow);box-shadow:4px 4px 0 var(--yellow)}
.aidl-hero__route{background:#141b31;border:2px solid #34436a;border-radius:14px;padding:14px 14px 16px;color:#F5ECD2}
.aidl-hero__route-top{display:flex;justify-content:space-between;align-items:center;gap:10px}
.aidl-hero__route-top .aidl-hero__lab{font-size:10.5px;color:#8b96ad}
.aidl-hero__route-top .aidl-hero__chip{background:#dfe6f5;color:var(--ink);border-radius:3px;padding:3px 7px;font-size:10px}
.aidl-hero__route-title{font:400 17px/1.2 Bungee,"Arial Black",sans-serif;margin:10px 0 6px}
.aidl-hero__route-meta{font-size:14px;color:#c9d3e6}.aidl-hero__route-meta b{color:var(--yellow)}
.aidl-hero__pills{display:flex;align-items:center;gap:4px;margin:12px 0 4px}.aidl-hero__pills i{width:18px;height:7px;border-radius:4px;background:#25324f}.aidl-hero__pills i:first-child{background:var(--yellow)}
.aidl-hero__route-count{font-size:10px;color:#8b96ad}
.aidl-hero__route-btns{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
.aidl-hero__route-btns span{text-align:center;padding:7px 0;border-radius:4px;font-size:11px;background:#1c2742;border:1.5px solid #34466a;color:#c9d3e6}
.aidl-hero__route-btns span+span{background:var(--yellow);border-color:var(--yellow);color:var(--ink)}
.aidl-hero__console{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}
.aidl-hero__console div{background:#1a1a14;border:2px solid #34342b;border-radius:12px;padding:9px 10px}
.aidl-hero__console .aidl-hero__lab{display:block;font-size:10px;color:var(--yellow)}
.aidl-hero__console b{font-size:12.5px;color:#e8e2cf}
@media (max-width:760px){.aidl-hero__cab{display:none}.aidl-hero__m{display:block}}
/* Added for the site: the pages' own link colours (e.g. ".ln a") must not recolour the buttons */
.aidl-hero a.aidl-hero__btn,.aidl-hero a.aidl-hero__btn:hover{color:var(--ink)}
.aidl-hero a.aidl-hero__btn--dark,.aidl-hero a.aidl-hero__btn--dark:hover{color:var(--yellow)}
/* Very narrow phones */
@media (max-width:360px){
  .aidl-hero__mctas .aidl-hero__btn{width:100%;justify-content:center}
  .aidl-hero__console{grid-template-columns:1fr 1fr}
}
@media (prefers-reduced-motion:reduce){.aidl-hero__btn:hover{transform:none}}
</style>
