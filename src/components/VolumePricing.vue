<template>
  <div class="vp">
    <!-- Calculator and band table share one space: tabs switch between them -->
    <div class="vp-switch">
      <div class="vp-tabs" role="tablist" aria-label="Pricing view">
        <button type="button" role="tab" :aria-selected="view === 'calc'" :aria-controls="`vp-panel-calc-${audience}`" :class="{ 'vp-on': view === 'calc' }" @click="view = 'calc'">Price calculator</button>
        <button type="button" role="tab" :aria-selected="view === 'table'" :aria-controls="`vp-panel-table-${audience}`" :class="{ 'vp-on': view === 'table' }" @click="view = 'table'">All rates</button>
      </div>
    <!-- Price calculator -->
    <section v-show="view === 'calc'" :id="`vp-panel-calc-${audience}`" class="vp-calc" role="tabpanel" aria-label="Price calculator">
      <div class="vp-calc-in">
        <label :for="inputId" class="vp-k">{{ c.askLabel }}</label>
        <div class="vp-count">
          <input :id="inputId" v-model="users" type="number" min="1" :max="m.max * 5" inputmode="numeric" class="vp-num" @blur="users = n" />
          <span>{{ c.people }}</span>
        </div>
        <input type="range" min="0" max="1000" :value="slider" :aria-label="'Number of ' + c.unitPlural" class="vp-range" @input="onSlide" />
        <div class="vp-presets">
          <button v-for="v in m.presets" :key="v" type="button" :class="{ 'vp-on': v === n }" :aria-pressed="v === n" @click="users = v">{{ fmt(v) }}</button>
        </div>
        <p class="vp-note">{{ edgeNote }}</p>
      </div>
      <div class="vp-calc-in">
        <div class="vp-band">
          <span class="vp-k">YOUR BAND</span>
          <b>{{ over ? 'Custom' : band.name }}</b>
          <span>{{ over ? `${fmt(m.max)}+ ${c.unitPlural} · contract` : `${fmt(band.from)}–${fmt(band.to)} ${c.unitPlural} · ${band.discount ? Math.round(band.discount * 100) + '% off list' : 'list price'}` }}</span>
        </div>
        <div class="vp-quotes">
          <div class="vp-q">
            <span class="vp-k">BASIC</span>
            <strong>{{ usd(qBasic.rate) }}</strong>
            <span>{{ c.per }}</span>
            <b>{{ totals(qBasic, m.minYearBasic)[0] }}</b>
            <span>{{ totals(qBasic, m.minYearBasic)[1] }}</span>
          </div>
          <div class="vp-q vp-q-top">
            <span class="vp-k">ADVANCED</span>
            <strong>{{ usd(qAdv.rate) }}</strong>
            <span>{{ c.per }}</span>
            <b>{{ totals(qAdv, m.minYearAdvanced)[0] }}</b>
            <span>{{ totals(qAdv, m.minYearAdvanced)[1] }}</span>
          </div>
        </div>
        <div v-if="!yearly" class="vp-bill">
          <span>Billing:</span>
          <div role="group" aria-label="Billing">
            <button type="button" :class="{ 'vp-on': !annual }" :aria-pressed="!annual" @click="annual = false">Monthly</button>
            <button type="button" :class="{ 'vp-on': annual }" :aria-pressed="annual" @click="annual = true">Annual prepay · save 10%</button>
          </div>
        </div>
        <p class="vp-note">{{ saveLine }}</p>
      </div>
    </section>

      <!-- Volume bands -->
      <section v-show="view === 'table'" :id="`vp-panel-table-${audience}`" class="vp-bands" role="tabpanel" aria-label="Volume bands">
        <span class="vp-k">▼ VOLUME BANDS</span>
        <h3 class="vp-h">Every rate, in one table.</h3>
        <p>{{ c.bandsIntro }}</p>
        <div class="vp-table">
          <table>
            <thead>
              <tr><th scope="col">BAND</th><th scope="col">{{ c.unitPlural.toUpperCase() }}</th><th scope="col">DISCOUNT</th><th scope="col" class="vp-r">BASIC / {{ c.perShort }}</th><th scope="col" class="vp-r">ADVANCED / {{ c.perShort }}</th></tr>
            </thead>
            <tbody>
              <tr v-for="(b, i) in m.bands" :key="b.name" :class="{ 'vp-on': i === idx && !over }">
                <td><b>{{ b.name }}</b></td>
                <td>{{ fmt(b.from) }} – {{ fmt(b.to) }}</td>
                <td>{{ b.discount ? Math.round(b.discount * 100) + '%' : '—' }}</td>
                <td class="vp-r vp-m">{{ usd(bandRate(m.listBasic, i, false, m)) }}</td>
                <td class="vp-r vp-m">{{ usd(bandRate(m.listAdvanced, i, false, m)) }}</td>
              </tr>
              <tr class="vp-custom" :class="{ 'vp-on': over }">
                <td><b>Custom</b></td><td>{{ fmt(m.max) }}+</td><td colspan="3">{{ c.customRow }}, priced at or below the {{ lastBand.name }} rate</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>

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


    <!-- How billing works -->
    <section class="vp-facts" aria-label="How billing works">
      <div v-for="f in c.facts" :key="f[0]"><h4>{{ f[0] }}</h4><p>{{ f[1] }}</p></div>
    </section>

    <!-- Buying -->
    <section class="vp-buy" aria-label="Buying">
      <div>
        <h4>{{ c.buyTitle }}</h4>
        <p>{{ c.buyTerms }}</p>
        <p class="vp-k">PRICES IN US DOLLARS, BEFORE LOCAL TAXES.</p>
      </div>
      <div class="vp-buy-cta">
        <template v-if="policyHref">
          <a v-if="policyHref.startsWith('#')" :href="policyHref" class="vp-btn vp-y">No AI policy? We build it for you →</a>
          <RouterLink v-else :to="policyHref" class="vp-btn vp-y">No AI policy? We build it for you →</RouterLink>
        </template>
        <a :href="'mailto:' + BILLING_EMAIL" class="vp-btn" @click="onTalk">{{ c.talk }}</a>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Volume-band pricing (calculator, plans, band table) for the Companies, Hospitals and Schools
// pages. Design: "AIDL Pricing — Organizations & Hospitals.html"; maths in lib/volumePricing.
// Companies/Hospitals: per user per month. Schools: per student per year, annual only.
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ORG_MODEL, SCHOOL_MODEL,
  bandIndex, bandRate, billedUsers, cleanUsers, quote, sliderPos, usd, usd0, usersFromSlider,
} from '../lib/volumePricing'
import { BILLING_EMAIL } from '../lib/siteContact'
import { openTawkChat } from '../lib/tawk'

type Audience = 'companies' | 'hospitals' | 'schools'

const props = defineProps<{
  audience: Audience
  /** Where the plan buttons go: a '#section' on this page, or a route like '/home#start'. */
  planHref: string
  /** Where "No AI policy? We build it for you" goes. Leave out to hide that button. */
  policyHref?: string
}>()

// Wording per audience. Companies and Hospitals share most of it.
const ORG_FACTS: [string, string][] = [
  ['Adding people never costs more', 'You never pay more than the next band’s minimum. 249 people on Basic cost the same as 250, so growing never puts your bill up unexpectedly.'],
  ['You pay for active users', 'Seats follow channel membership, so leavers stop counting automatically. Your band moves with your active user count each billing period.'],
  ['Admins are always free', 'Admins never count towards your users or your band. Start with the free Trial for up to 5 users and 1 admin.'],
]
const ORG_BUY = 'Billed monthly per active user, or annually up front for 10% off · invoice or card · local currency · security questionnaire and data processing agreement ready for procurement · seats follow channel membership, so leavers stop counting automatically.'

const COPY = {
  companies: {
    askLabel: 'HOW MANY PEOPLE WILL USE AIDL?', people: 'employees', unit: 'user', unitPlural: 'users',
    per: 'per user / month', perShort: 'USER / MO', planUnit: 'PER USER / MONTH',
    bandsIntro: 'Your total number of users picks the band. That band’s rate applies to every user, not just the extra ones.',
    customRow: 'Custom contract', facts: ORG_FACTS, buyTitle: 'Buying the way companies buy', buyTerms: ORG_BUY,
    talk: 'Over 10,000 people? Talk to us →',
  },
  hospitals: {
    askLabel: 'HOW MANY PEOPLE WILL USE AIDL?', people: 'clinical and non-clinical staff', unit: 'user', unitPlural: 'users',
    per: 'per user / month', perShort: 'USER / MO', planUnit: 'PER USER / MONTH',
    bandsIntro: 'Your total number of users picks the band. That band’s rate applies to every user, not just the extra ones.',
    customRow: 'Custom contract', facts: ORG_FACTS, buyTitle: 'Buying the way hospitals buy', buyTerms: ORG_BUY,
    talk: 'Over 10,000 people? Talk to us →',
  },
  schools: {
    askLabel: 'HOW MANY STUDENTS WILL USE AIDL?', people: 'students (staff are free)', unit: 'student', unitPlural: 'students',
    per: 'per student / year', perShort: 'STUDENT / YR', planUnit: 'PER STUDENT / YEAR',
    bandsIntro: 'Your total number of students picks the band. That band’s rate applies to every student, not just the extra ones.',
    customRow: 'Custom national contract',
    facts: [
      ['Adding students never costs more', 'You never pay more than the next band’s minimum, so a growing roll never puts your bill up unexpectedly.'],
      ['Staff are always free', 'Teachers, staff and admins never count. You only pay for students, once a year.'],
      ['Start free with your staff', 'The free Trial covers up to 25 staff and 1 admin, so teachers can try AIDL before you license students.'],
    ] as [string, string][],
    buyTitle: 'Buying the way schools buy',
    buyTerms: 'Billed once a year · invoice, purchase order or bank transfer · local currency · VAT/GST invoices · tender pack with security and accessibility answers · 50% equity discount for low-income public schools.',
    talk: 'Over 50,000 students? Talk to us →',
  },
}

const c = computed(() => COPY[props.audience])
const m = computed(() => (props.audience === 'schools' ? SCHOOL_MODEL : ORG_MODEL))
const yearly = computed(() => props.audience === 'schools') // schools: per year, no monthly/annual switch
const inputId = computed(() => 'vp-users-' + props.audience)

const users = ref<number | string>(props.audience === 'schools' ? 800 : 250)
const annual = ref(false)
const view = ref<'calc' | 'table'>('calc') // the calculator or the full band table, in the same space

const n = computed(() => cleanUsers(users.value))
const billed = computed(() => billedUsers(n.value, m.value))
const idx = computed(() => bandIndex(n.value, m.value))
const band = computed(() => m.value.bands[idx.value]!)
const lastBand = computed(() => m.value.bands[m.value.bands.length - 1]!)
const over = computed(() => n.value > m.value.max)
const under = computed(() => n.value < m.value.min)
const slider = computed(() => sliderPos(n.value, m.value))
const qBasic = computed(() => quote(m.value.listBasic, n.value, annual.value, m.value, m.value.minYearBasic))
const qAdv = computed(() => quote(m.value.listAdvanced, n.value, annual.value, m.value, m.value.minYearAdvanced))

const fmt = (x: number) => x.toLocaleString('en-US')

function onSlide(e: Event) {
  users.value = usersFromSlider(Number((e.target as HTMLInputElement).value), m.value)
}

/** The two lines under a quote: the main total and a second line. */
function totals(q: { rate: number; total: number }, minYear: number): [string, string] {
  if (over.value) return ['Custom contract', 'Rate shown is the most you would pay']
  if (yearly.value) {
    const atMin = minYear > 0 && q.total <= minYear && q.rate * billed.value < minYear
    return [usd0(q.total) + ' per year', atMin ? `Yearly minimum ${usd0(minYear)}` : 'Staff included free']
  }
  return [usd0(q.total) + ' per month', usd0(q.total * 12) + ' per year' + (annual.value ? ', paid up front' : '')]
}

const edgeNote = computed(() => {
  if (yearly.value) {
    if (under.value) return `Under ${fmt(m.value.min)} students? The yearly minimum applies: ${usd0(m.value.minYearBasic)} on Basic, ${usd0(m.value.minYearAdvanced)} on Advanced.`
    if (over.value) return `Over ${fmt(m.value.max)} students? We write a custom national contract. The ${lastBand.value.name} rate below is the most you would pay.`
    return 'Drag, type or pick a size. Prices update for both plans.'
  }
  if (under.value) return 'Under 10 people? Use the free Trial for up to 5 users, or license 10. Prices below are for 10 users.'
  if (over.value) return 'Over 10,000 people? We write a custom contract. The Strategic rate below is the most you would pay.'
  return 'Drag, type or pick a size. Prices update for both plans.'
})

const saveLine = computed(() => {
  if (over.value) return yearly.value ? 'Staff and admins are free and never count.' : 'Admins are free and never count towards your users.'
  if (yearly.value) {
    const saved = m.value.listBasic * billed.value - qBasic.value.total
    return saved > 0.5
      ? `On Basic you save ${usd0(saved)} a year against list price. Staff and admins are always free.`
      : `You are on list price. The rate drops from ${fmt(m.value.bands[1]!.from)} students. Staff and admins are always free.`
  }
  const saved = (m.value.listBasic * billed.value - qBasic.value.total) * 12
  return saved > 0.5
    ? `On Basic you save ${usd0(saved)} a year against list price. Admins are free and never count.`
    : 'You are on list price. The rate drops from 50 users. Admins are free and never count.'
})

function noteFor(list: number, q: { rate: number }) {
  return band.value.discount > 0 && !over.value
    ? `List ${usd(list)} · you save ${Math.round((1 - q.rate / list) * 100)}% at ${fmt(billed.value)} ${c.value.unitPlural}`
    : `From ${usd(list * (1 - lastBand.value.discount))} at ${fmt(lastBand.value.from)}+ ${c.value.unitPlural}`
}

const plans = computed(() => {
  const a = props.audience
  const trial = {
    companies: ['Company AI Policy template', 'Onboarding and licence', '12 learning cards'],
    hospitals: ['Hospital AI Policy template', 'Onboarding and licence', '12 learning cards'],
    schools: ['School AI Policy template', 'Educator onboarding and licence', '12 learning cards'],
  }[a]
  const basic = {
    companies: ['Everything in Trial, for every employee', 'Point-by-point policy agreement and licence for each user', 'Runs in Slack, Microsoft Teams or Google Workspace', '104 learning cards a year', 'Completion dashboard'],
    hospitals: ['Everything in Trial, for every member of staff', 'Point-by-point policy agreement and licence for each user', 'Runs in Slack, Microsoft Teams or Google Workspace', '104 learning cards a year', 'Completion dashboard'],
    schools: ['All staff and all students, staff free', 'Both student bands: Grades 6–8 Learner’s Permit, Grades 9–12 full licence', 'Point-by-point policy agreement and licence for each person', 'Runs in Google Classroom, Moodle, Slack, Teams or Google Workspace', '104 learning cards a year (teacher and student sets)', 'Completion dashboard'],
  }[a]
  const adv = {
    companies: ['Everything in Basic', '208 learning cards a year', 'Oversight dashboards and audit-ready compliance export', 'Single sign-on and directory sync', 'Custom policy rules by team or role', 'Priority support'],
    hospitals: ['Everything in Basic', '208 learning cards a year', 'Oversight dashboards and audit-ready compliance export', 'Single sign-on and directory sync', 'Custom policy rules by department or role', 'Priority support'],
    schools: ['Everything in Basic', '208 learning cards a year', 'Custom policy rules by grade, department or role', 'Parent and guardian notice pack', 'Oversight dashboards and coverage export for the board', 'Single sign-on and roster sync', 'Priority support'],
  }[a]
  return [
    { tag: 'TRY BEFORE YOU BUY', name: 'Trial', price: 'Free', unit: a === 'schools' ? 'UP TO 25 STAFF · 1 ADMIN' : 'UP TO 5 USERS · 1 ADMIN', note: '', cls: 'vp-trial', dark: false, cta: 'Start a trial', features: trial },
    { tag: 'BASIC', name: 'Basic', price: usd(qBasic.value.rate), unit: c.value.planUnit, note: noteFor(m.value.listBasic, qBasic.value), cls: 'vp-basic', dark: false, cta: 'Choose Basic', features: basic },
    { tag: 'MOST POPULAR', name: 'Advanced', price: usd(qAdv.value.rate), unit: c.value.planUnit, note: noteFor(m.value.listAdvanced, qAdv.value), cls: 'vp-top', dark: true, cta: 'Choose Advanced →', features: adv },
  ]
})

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

/* Calculator / band table tabs */
.vp-switch{display:flex;flex-direction:column;gap:16px}
.vp-tabs{display:flex;flex-wrap:wrap;gap:0;align-self:flex-start;border:3px solid var(--vp-ink)}
.vp-tabs button{min-height:44px;padding:0 20px;font:700 13px "JetBrains Mono",monospace;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;border:0;background:var(--vp-cream);color:var(--vp-ink)}
.vp-tabs button+button{border-left:3px solid var(--vp-ink)}
.vp-tabs button.vp-on{background:var(--vp-ink);color:var(--vp-yellow)}
.vp-tabs button:focus-visible{outline:3px solid var(--vp-yellow);outline-offset:2px}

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
