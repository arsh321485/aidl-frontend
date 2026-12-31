<template>
<!-- Site footer ("AIDL website redesign", Dec 2026): about, platforms and socials · this page's sections · AIDL links. -->
<footer class="sf-foot">
  <div class="sf-road" aria-hidden="true"></div>
  <div class="sf-in" :dir="shown === 'ar' ? 'rtl' : undefined">
    <div class="sf-about">
      <RouterLink class="sf-brand" :to="current.path" @click="onBrand"><img class="sf-bm" :src="IMG.logo" alt="" /><span>AIDL</span></RouterLink>
      <p>{{ ct('One AI policy, agreed point by point, and a verifiable AI Driving License for every person, inside the tools they already use.') }}</p>
      <ul class="sf-chips" aria-label="Where AIDL runs"><li>SLACK</li><li>MICROSOFT TEAMS</li><li>GOOGLE WORKSPACE</li></ul>
      <div class="sf-soc">
        <a v-for="s in SOCIAL_LINKS" :key="s.id" :href="s.url" target="_blank" rel="noopener noreferrer" :aria-label="'AIDL on ' + s.label" :title="s.label"><svg viewBox="0 0 24 24" aria-hidden="true" v-html="s.icon"></svg></a>
      </div>
    </div>

    <nav class="sf-col sf-here" :aria-label="ct(current.label)">
      <h4>{{ ct(current.label.toUpperCase()) }}</h4>
      <ul class="sf-secs">
        <li v-for="s in current.footer" :key="s.path + s.id"><a :href="href(s)" @click="go($event, s)">{{ ct(s.label) }}</a></li>
      </ul>
    </nav>

    <nav class="sf-col" aria-label="AIDL">
      <h4>AIDL</h4>
      <ul>
        <li><button type="button" @click="openSignUp">{{ ct('Sign up') }}</button></li>
        <li><RouterLink to="/experience">{{ ct('Drive the car') }}</RouterLink></li>
        <li><RouterLink to="/privacy">{{ ct('Privacy') }}</RouterLink></li>
        <li><RouterLink to="/terms">{{ ct('Terms') }}</RouterLink></li>
        <li><RouterLink to="/support">{{ ct('Support') }}</RouterLink></li>
        <li><RouterLink to="/brand-kit">{{ ct('Brand kit') }}</RouterLink></li>
      </ul>
    </nav>

    <div class="sf-cp"><span>{{ ct('© 2026 AI Driving License, a product of Secureitlabservices Inc, a Delaware corporation.') }}</span><span>aidrivinglicence.ai</span></div>
  </div>
</footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { IMG } from '../site/images'
import { ct } from '../site/chrome'
import { shown } from '../site/lang'
import { SOCIAL_LINKS } from '../lib/landingNav'
import { getAudience, scrollToSpot, useSpotLinks, type AudienceId } from '../lib/siteNav'

const props = withDefaults(defineProps<{ audience?: AudienceId }>(), { audience: 'companies' })
const current = computed(() => getAudience(props.audience))
const { href, go, onPage } = useSpotLinks()

function onBrand(e: MouseEvent) {
  if (onPage({ id: 'top', label: '', path: current.value.path })) {
    e.preventDefault()
    scrollToSpot('top')
  }
}

// "Sign up": back to the top and open the nav's Sign up ▾ menu.
function openSignUp() {
  scrollToSpot('top')
  setTimeout(() => {
    const btn = document.querySelector<HTMLButtonElement>('.sn-top .su-btn')
    if (btn && btn.getAttribute('aria-expanded') !== 'true') btn.click()
  }, 350)
}
</script>

<style>
.sf-foot{--ink:#14140f;--cream:#f6f0dc;--yellow:#ffd21f;position:relative;overflow:hidden;background:var(--ink);color:var(--cream);font-family:"Space Grotesk",system-ui,sans-serif}
.sf-foot.sf-foot *{box-sizing:border-box}
.sf-foot .sf-road{position:absolute;left:0;right:-68px;top:0;height:8px;background:repeating-linear-gradient(90deg,var(--yellow) 0 34px,transparent 34px 68px);animation:sf-move 1.2s linear infinite}
@keyframes sf-move{to{transform:translateX(-68px)}}
.sf-foot .sf-in{max-width:1200px;margin:0 auto;padding:64px 24px 40px;display:grid;grid-template-columns:1.6fr 1.5fr 1fr;gap:36px 48px}
.sf-foot .sf-brand{display:inline-flex;align-items:center;gap:12px;font-family:"Bungee",sans-serif;font-size:28px;color:var(--cream);text-decoration:none}
.sf-foot .sf-brand:hover{color:var(--cream)}
.sf-foot .sf-bm{width:48px;height:48px;border-radius:50%;display:block}
.sf-foot .sf-about p{font-size:16px;color:#f0e3bd;line-height:1.5;margin:14px 0 18px;max-width:42ch}
.sf-foot ul{list-style:none;margin:0;padding:0}
.sf-foot .sf-chips{display:flex;flex-wrap:wrap;gap:8px}
.sf-foot .sf-chips li{padding:6px 10px;border:2px solid #3a3a30;border-radius:999px;font:700 11px "JetBrains Mono",monospace;letter-spacing:.06em;color:#f0e3bd}
.sf-foot .sf-soc{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
.sf-foot .sf-soc a{width:42px;height:42px;display:grid;place-items:center;border:2px solid var(--cream);border-radius:10px;color:var(--cream);transition:transform .15s,background-color .15s,color .15s}
.sf-foot .sf-soc a:hover,.sf-foot .sf-soc a:focus-visible{background:var(--yellow);border-color:var(--yellow);color:var(--ink);transform:translateY(-3px);outline:none}
.sf-foot .sf-soc svg{width:20px;height:20px;display:block}
.sf-foot h4{font:700 13px "JetBrains Mono",monospace;letter-spacing:.1em;line-height:1.4;color:var(--yellow);margin:0 0 14px}
.sf-foot .sf-secs{columns:2;column-gap:28px}
.sf-foot .sf-col li{break-inside:avoid;margin-bottom:10px}
.sf-foot .sf-col a,.sf-foot .sf-col button{all:unset;cursor:pointer;font-size:16px;color:#f0e3bd;line-height:1.35}
.sf-foot .sf-col a:hover,.sf-foot .sf-col button:hover{color:var(--yellow)}
.sf-foot .sf-col a:focus-visible,.sf-foot .sf-col button:focus-visible{outline:2px solid var(--yellow);outline-offset:2px}
.sf-foot .sf-cp{grid-column:1/-1;display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 18px;border-top:2px dashed #3a3a30;padding-top:20px;font-size:13px;color:#b5ab8c}
@media(prefers-reduced-motion:reduce){.sf-foot .sf-road{animation:none}.sf-foot .sf-soc a{transition:none}}
@media(max-width:900px){
  .sf-foot .sf-in{grid-template-columns:2fr 1fr}
  .sf-foot .sf-about{grid-column:1/-1}
  .sf-foot .sf-about p{max-width:60ch}
}
@media(max-width:560px){
  .sf-foot .sf-in{grid-template-columns:1fr;padding:48px 16px 32px;gap:28px}
  .sf-foot .sf-cp{flex-direction:column}
}
</style>
