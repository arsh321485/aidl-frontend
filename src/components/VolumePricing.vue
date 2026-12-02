<template>
  <div class="vp">
    <!-- Price calculator -->
    <section class="vp-calc" aria-label="Price calculator">
      <div class="vp-calc-in">
        <label :for="inputId" class="vp-k">HOW MANY PEOPLE WILL USE AIDL?</label>
        <div class="vp-count">
          <input :id="inputId" v-model="users" type="number" min="1" max="50000" inputmode="numeric" class="vp-num" @blur="users = n" />
          <span>{{ hosp ? 'clinical and non-clinical staff' : 'employees' }}</span>
        </div>
        <input type="range" min="0" max="1000" :value="slider" aria-label="Number of people" class="vp-range" @input="onSlide" />
        <div class="vp-presets">
          <button v-for="v in PRESETS" :key="v" type="button" :class="{ 'vp-on': v === n }" :aria-pressed="v === n" @click="users = v">{{ v.toLocaleString('en-US') }}</button>
        </div>
        <p class="vp-note">{{ edgeNote }}</p>
      </div>
      <div class="vp-calc-in">
        <div class="vp-band">
          <span class="vp-k">YOUR BAND</span>
          <b>{{ over ? 'Custom' : band.name }}</b>
          <span>{{ over ? '10,000+ users · contract' : `${fmt(band.from)}–${fmt(band.to)} users · ${band.discount ? Math.round(band.discount * 100) + '% off list' : 'list price'}` }}</span>
        </div>
        <div class="vp-quotes">
          <div class="vp-q">
            <span class="vp-k">BASIC</span>
            <strong>{{ usd(qBasic.rate) }}</strong>
            <span>per user / month</span>
            <b>{{ totals(qBasic)[0] }}</b>
            <span>{{ totals(qBasic)[1] }}</span>
          </div>
          <div class="vp-q vp-q-top">
            <span class="vp-k">ADVANCED</span>
            <strong>{{ usd(qAdv.rate) }}</strong>
            <span>per user / month</span>
            <b>{{ totals(qAdv)[0] }}</b>
            <span>{{ totals(qAdv)[1] }}</span>
          </div>
        </div>
        <div class="vp-bill">
          <span>Billing:</span>
          <div role="group" aria-label="Billing">
            <button type="button" :class="{ 'vp-on': !annual }" :aria-pressed="!annual" @click="annual = false">Monthly</button>
            <button type="button" :class="{ 'vp-on': annual }" :aria-pressed="annual" @click="annual = true">Annual prepay · save 10%</button>
          </div>
        </div>
        <p class="vp-note">{{ saveLine }}</p>
      </div>
    </section>

    <!-- Plans -->
    <section class="vp-plans" aria-label="Plans">
      <article v-for="p in plans" :key="p.name" class="vp-plan" :class="p.cls">
        <span class="vp-k">{{ p.tag }}</span>
        <h3>{{ p.name }}</h3>
        <div class="vp-price">
          <strong>{{ p.price }}</strong>
          <span class="vp-k">{{ p.unit }}</span>
          <span class="vp-pnote">{{ p.note }}</span>
        </div>
        <ul><li v-for="f in p.features" :key="f">{{ f }}</li></ul>
        <a v-if="planHref.startsWith('#')" :href="planHref" class="vp-btn" :class="{ 'vp-dark': p.dark }">{{ p.cta }}</a>
        <RouterLink v-else :to="planHref" class="vp-btn" :class="{ 'vp-dark': p.dark }">{{ p.cta }}</RouterLink>
      </article>
    </section>

    <!-- Volume bands -->
    <section class="vp-bands" aria-label="Volume bands">
      <span class="vp-k">▼ VOLUME BANDS</span>
      <h3 class="vp-h">Every rate, in one table.</h3>
      <p>Your total number of users picks the band. That band’s rate applies to every user, not just the extra ones.</p>
      <div class="vp-table">
        <table>
          <thead>
            <tr><th scope="col">BAND</th><th scope="col">USERS</th><th scope="col">DISCOUNT</th><th scope="col" class="vp-r">BASIC / USER / MO</th><th scope="col" class="vp-r">ADVANCED / USER / MO</th></tr>
          </thead>
          <tbody>
            <tr v-for="(b, i) in BANDS" :key="b.name" :class="{ 'vp-on': i === idx && !over }">
              <td><b>{{ b.name }}</b></td>
              <td>{{ fmt(b.from) }} – {{ fmt(b.to) }}</td>
              <td>{{ b.discount ? Math.round(b.discount * 100) + '%' : '—' }}</td>
              <td class="vp-r vp-m">{{ usd(bandRate(LIST_BASIC, i, false)) }}</td>
              <td class="vp-r vp-m">{{ usd(bandRate(LIST_ADVANCED, i, false)) }}</td>
            </tr>
            <tr class="vp-custom" :class="{ 'vp-on': over }">
              <td><b>Custom</b></td><td>10,000+</td><td colspan="3">Custom contract, priced at or below the Strategic rate</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- How billing works -->
    <section class="vp-facts" aria-label="How billing works">
      <div><h4>Adding people never costs more</h4><p>You never pay more than the next band’s minimum. 249 people on Basic cost the same as 250, so growing never puts your bill up unexpectedly.</p></div>
      <div><h4>You pay for active users</h4><p>Seats follow channel membership, so leavers stop counting automatically. Your band moves with your active user count each billing period.</p></div>
      <div><h4>Admins are always free</h4><p>Admins never count towards your users or your band. Start with the free Trial for up to 5 users and 1 admin.</p></div>
    </section>

    <!-- Buying -->
    <section class="vp-buy" aria-label="Buying">
      <div>
        <h4>{{ hosp ? 'Buying the way hospitals buy' : 'Buying the way companies buy' }}</h4>
        <p>Billed monthly per active user, or annually up front for 10% off · invoice or card · local currency · security questionnaire and data processing agreement ready for procurement · seats follow channel membership, so leavers stop counting automatically.</p>
        <p class="vp-k">PRICES IN US DOLLARS, BEFORE LOCAL TAXES.</p>
      </div>
      <div class="vp-buy-cta">
        <a v-if="policyHref.startsWith('#')" :href="policyHref" class="vp-btn vp-y">No AI policy? We build it for you →</a>
        <RouterLink v-else :to="policyHref" class="vp-btn vp-y">No AI policy? We build it for you →</RouterLink>
        <a :href="'mailto:' + BILLING_EMAIL" class="vp-btn" @click="onTalk">Over 10,000 people? Talk to us →</a>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Volume-band pricing (calculator, plans, band table) for the Companies and Hospitals
// pages. Design: "AIDL Pricing — Organizations & Hospitals.html"; maths in lib/volumePricing.
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  BANDS, LIST_ADVANCED, LIST_BASIC, MAX_USERS, MIN_USERS, PRESETS,
  bandIndex, bandRate, billedUsers, cleanUsers, quote, sliderPos, usd, usd0, usersFromSlider,
} from '../lib/volumePricing'
import { BILLING_EMAIL } from '../lib/siteContact'
import { openTawkChat } from '../lib/tawk'

const props = defineProps<{
  audience: 'companies' | 'hospitals'
  /** Where the plan buttons go: a '#section' on this page, or a route like '/home#start'. */
  planHref: string
  /** Where "No AI policy? We build it for you" goes. */
  policyHref: string
}>()

const hosp = computed(() => props.audience === 'hospitals')
const inputId = computed(() => 'vp-users-' + props.audience)

const users = ref<number | string>(250)
const annual = ref(false)

const n = computed(() => cleanUsers(users.value))
const billed = computed(() => billedUsers(n.value))
const idx = computed(() => bandIndex(n.value))
const band = computed(() => BANDS[idx.value]!)
const over = computed(() => n.value > MAX_USERS)
const under = computed(() => n.value < MIN_USERS)
const slider = computed(() => sliderPos(n.value))
const qBasic = computed(() => quote(LIST_BASIC, n.value, annual.value))
const qAdv = computed(() => quote(LIST_ADVANCED, n.value, annual.value))

const fmt = (x: number) => x.toLocaleString('en-US')

function onSlide(e: Event) {
  users.value = usersFromSlider(Number((e.target as HTMLInputElement).value))
}

function totals(q: { total: number }): [string, string] {
  if (over.value) return ['Custom contract', 'Rate shown is the most you would pay']
  return [usd0(q.total) + ' per month', usd0(q.total * 12) + ' per year' + (annual.value ? ', paid up front' : '')]
}

const edgeNote = computed(() => {
  if (under.value) return 'Under 10 people? Use the free Trial for up to 5 users, or license 10. Prices below are for 10 users.'
  if (over.value) return 'Over 10,000 people? We write a custom contract. The Strategic rate below is the most you would pay.'
  return 'Drag, type or pick a size. Prices update for both plans.'
})

const saveLine = computed(() => {
  if (over.value) return 'Admins are free and never count towards your users.'
  const saved = (LIST_BASIC * billed.value - qBasic.value.total) * 12
  return saved > 0.5
    ? `On Basic you save ${usd0(saved)} a year against list price. Admins are free and never count.`
    : 'You are on list price. The rate drops from 50 users. Admins are free and never count.'
})

function noteFor(list: number, q: { rate: number }) {
  return band.value.discount > 0 && !over.value
    ? `List ${usd(list)} · you save ${Math.round((1 - q.rate / list) * 100)}% at ${fmt(billed.value)} users`
    : `From ${usd(list * 0.4)} at 5,000+ users`
}

const plans = computed(() => [
  {
    tag: 'TRY BEFORE YOU BUY', name: 'Trial', price: 'Free', unit: 'UP TO 5 USERS · 1 ADMIN', note: '', cls: 'vp-trial', dark: false, cta: 'Start a trial',
    features: [hosp.value ? 'Hospital AI Policy template' : 'Company AI Policy template', 'Onboarding and licence', '12 learning cards'],
  },
  {
    tag: 'BASIC', name: 'Basic', price: usd(qBasic.value.rate), unit: 'PER USER / MONTH', note: noteFor(LIST_BASIC, qBasic.value), cls: 'vp-basic', dark: false, cta: 'Choose Basic',
    features: [hosp.value ? 'Everything in Trial, for every member of staff' : 'Everything in Trial, for every employee', 'Point-by-point policy agreement and licence for each user', 'Runs in Slack, Microsoft Teams or Google Workspace', '104 learning cards a year', 'Completion dashboard'],
  },
  {
    tag: 'MOST POPULAR', name: 'Advanced', price: usd(qAdv.value.rate), unit: 'PER USER / MONTH', note: noteFor(LIST_ADVANCED, qAdv.value), cls: 'vp-top', dark: true, cta: 'Choose Advanced →',
    features: ['Everything in Basic', '208 learning cards a year', 'Oversight dashboards and audit-ready compliance export', 'Single sign-on and directory sync', hosp.value ? 'Custom policy rules by department or role' : 'Custom policy rules by team or role', 'Priority support'],
  },
])

// "Talk to us" opens the live chat; if the chat isn't loaded, the mailto link does its normal thing.
function onTalk(e: MouseEvent) {
  if (openTawkChat()) e.preventDefault()
}
</script>

<style scoped>
.vp{--vp-ink:#14140f;--vp-cream:#f5ecd2;--vp-paper:#fffbef;--vp-yellow:#ffcc00;--vp-soft:#e6dcbf;--vp-line:#d9d0b4;
  display:flex;flex-direction:column;gap:56px;margin-top:44px;color:var(--vp-ink);font-family:"Space Grotesk",system-ui,sans-serif}
.vp-k{font:700 12px "JetBrains Mono",monospace;letter-spacing:.12em}
.vp-h,.vp h3,.vp h4{font-family:"Bungee",sans-serif;font-weight:400;margin:0}

/* Calculator */
.vp-calc{background:var(--vp-ink);color:var(--vp-cream);padding:36px;display:flex;flex-wrap:wrap;gap:40px;box-shadow:8px 8px 0 var(--vp-yellow)}
.vp-calc-in{flex:1 1 420px;display:flex;flex-direction:column;gap:18px;min-width:0}
.vp-count{display:flex;align-items:center;gap:16px;flex-wrap:wrap;font-size:18px}
.vp-num{width:180px;height:64px;box-sizing:border-box;padding:0 16px;font:400 32px "Bungee",sans-serif;background:var(--vp-cream);color:var(--vp-ink);border:3px solid var(--vp-yellow);border-radius:0}
.vp-num::-webkit-inner-spin-button{opacity:1}
.vp-range{width:100%;accent-color:var(--vp-yellow);height:28px;margin:0}
.vp-presets{display:flex;flex-wrap:wrap;gap:8px}
.vp-presets button{min-height:44px;padding:0 14px;font:700 14px "JetBrains Mono",monospace;cursor:pointer;border:2px solid var(--vp-cream);background:transparent;color:var(--vp-cream)}
.vp-presets button.vp-on{background:var(--vp-yellow);color:var(--vp-ink);border-color:var(--vp-yellow)}
.vp-note{margin:0;font-size:15px;line-height:1.5;color:var(--vp-soft)}
.vp-band{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;font-size:16px}
.vp-band b{font:400 28px "Bungee",sans-serif;color:var(--vp-yellow)}
.vp-quotes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.vp-q{background:var(--vp-cream);color:var(--vp-ink);padding:20px;display:flex;flex-direction:column;gap:6px;font-size:14px}
.vp-q.vp-q-top{background:var(--vp-yellow)}
.vp-q strong{font:400 34px "Bungee",sans-serif}
.vp-q b{font-size:16px;font-weight:600;margin-top:8px}
.vp-bill{display:flex;align-items:center;gap:12px;flex-wrap:wrap;font-size:15px}
.vp-bill div{display:flex;border:2px solid var(--vp-cream)}
.vp-bill button{min-height:44px;padding:0 16px;font:600 14px "Space Grotesk",sans-serif;cursor:pointer;border:0;background:transparent;color:var(--vp-cream)}
.vp-bill button.vp-on{background:var(--vp-cream);color:var(--vp-ink)}

/* Plans */
.vp-plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;align-items:stretch}
.vp-plan{border:3px solid var(--vp-ink);padding:28px;display:flex;flex-direction:column;gap:18px;background:#fff}
.vp-plan.vp-basic{background:var(--vp-cream)}
.vp-plan.vp-top{background:var(--vp-yellow);box-shadow:8px 8px 0 var(--vp-ink)}
.vp-plan h3{font-size:26px}
.vp-price{display:flex;flex-direction:column;gap:2px}
.vp-price strong{font:400 44px/1 "Bungee",sans-serif}
.vp-pnote{font-size:14px;margin-top:6px;min-height:20px}
.vp-plan ul{margin:0;padding:0 0 0 18px;display:flex;flex-direction:column;gap:8px;font-size:15px;line-height:1.4;flex-grow:1}
.vp-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border:3px solid var(--vp-ink);background:transparent;color:var(--vp-ink);font:400 14px "Bungee",sans-serif;text-decoration:none;cursor:pointer;text-align:center}
/* Colours set on hover too, so a page's own link hover (e.g. Hospitals' red) can't leak in. */
.vp-btn:hover{background:var(--vp-cream);color:var(--vp-ink)}
.vp-btn.vp-dark{background:var(--vp-ink);color:var(--vp-cream)}
.vp-btn.vp-dark:hover{background:#2b2a20;color:var(--vp-cream)}
.vp-btn.vp-y{background:var(--vp-yellow)}
.vp-btn.vp-y:hover{background:#ffd633;color:var(--vp-ink)}
.vp-btn:focus-visible,.vp button:focus-visible,.vp input:focus-visible{outline:3px solid #1a73e8;outline-offset:2px}

/* Band table */
.vp-bands{display:flex;flex-direction:column;gap:8px}
.vp-h{font-size:34px}
.vp-bands>p{margin:0 0 12px;font-size:17px;line-height:1.5;max-width:760px}
.vp-table{overflow-x:auto;border:3px solid var(--vp-ink);background:#fff}
.vp-table table{width:100%;min-width:640px;border-collapse:collapse;font-size:16px}
.vp-table th{background:var(--vp-ink);color:var(--vp-cream);text-align:left;padding:14px 18px;font:700 12px "JetBrains Mono",monospace;letter-spacing:.1em}
.vp-table td{padding:14px 18px;border-top:1px solid var(--vp-line)}
.vp-table tr.vp-on td{background:var(--vp-yellow)}
.vp-table .vp-r{text-align:right}
.vp-table .vp-m{font-family:"JetBrains Mono",monospace;font-weight:700}
.vp-table tr.vp-custom td{border-top:2px solid var(--vp-ink);background:var(--vp-cream)}
.vp-table tr.vp-custom.vp-on td{background:var(--vp-yellow)}

/* Facts + buying */
.vp-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.vp-facts div{border:3px solid var(--vp-ink);padding:24px;display:flex;flex-direction:column;gap:10px;background:var(--vp-cream)}
.vp-facts h4{font-size:18px}
.vp-facts p{margin:0;font-size:15px;line-height:1.5}
.vp-buy{display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:space-between;border-top:3px solid var(--vp-ink);padding-top:32px}
.vp-buy>div:first-child{flex:1 1 520px;display:flex;flex-direction:column;gap:8px;min-width:0}
.vp-buy h4{font-size:22px}
.vp-buy p{margin:0;font-size:15px;line-height:1.6}
.vp-buy-cta{display:flex;flex-wrap:wrap;gap:12px}

@media (max-width:900px){
  .vp-plans,.vp-facts{grid-template-columns:1fr}
  .vp-calc{padding:24px}
}
@media (max-width:480px){
  .vp-quotes{grid-template-columns:1fr}
  .vp-num{width:140px}
  .vp-buy-cta,.vp-buy-cta .vp-btn{width:100%}
}
</style>
