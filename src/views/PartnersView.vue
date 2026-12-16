<template>
<div class="pp" @click="onAnchorClick">
<SiteNav audience="partners" />

<!-- Hero -->
<section class="pp-hero" id="overview">
  <div class="pp-wrap">
    <div>
      <span class="pp-eb" style="background:var(--pp-y);color:var(--pp-ink)">AIDL partner programme</span>
      <h1>Add a new lane to your revenue.</h1>
      <p>Resell the AI Driving Licence to the customers you already serve. Four products, one partnership: AIDL for organisations and hospitals, AIDL for Schools, and the AI Driving Licence course for individual learners.</p>
      <p>Every organisation now has staff using AI. You bring the customer, AIDL brings the policy, the training and a licence anyone can verify — and you earn on every seat.</p>
      <div class="pp-row"><a class="pp-btn" href="#apply">Apply to partner</a><a class="pp-btn pp-ghost" href="#sell">See what you sell</a></div>
    </div>
    <div class="pp-art">
      <svg viewBox="0 0 560 420" role="img" aria-label="A four-lane motorway under an overhead sign. The lanes are labelled Companies, Hospitals, Schools and Individuals, and all lead to a sign reading Your revenue.">
        <rect width="560" height="170" fill="#ffcc00"/>
        <circle cx="280" cy="58" r="34" fill="#fff3b0"/>
        <rect y="56" width="560" height="364" fill="#14140f"/>
        <path d="M0 420 L250 56 L310 56 L560 420Z" fill="#3a3a32"/>
        <path d="M0 420 L250 56 M560 420 L310 56" stroke="#f5ecd2" stroke-width="5"/>
        <g stroke="#f5ecd2" stroke-width="4" stroke-dasharray="22 18"><path d="M140 420 L265 56"/><path d="M280 420 L280 56"/><path d="M420 420 L295 56"/></g>
        <rect x="226" y="28" width="108" height="28" rx="3" fill="#14140f"/>
        <text x="280" y="47" text-anchor="middle" font-family="Bungee,sans-serif" font-size="10" fill="#ffcc00">YOUR REVENUE</text>
        <rect x="52" y="150" width="10" height="180" fill="#5a5646"/><rect x="498" y="150" width="10" height="180" fill="#5a5646"/>
        <rect x="40" y="132" width="480" height="12" fill="#5a5646"/>
        <g text-anchor="middle" fill="#fff" font-family="Bungee,sans-serif">
          <rect x="44" y="146" width="114" height="78" rx="6" fill="#1f6b3a" stroke="#fff" stroke-width="3"/>
          <text x="101" y="178" font-size="12">COMPANIES</text><text x="101" y="210" font-size="22">↓</text>
          <rect x="164" y="146" width="114" height="78" rx="6" fill="#1f6b3a" stroke="#fff" stroke-width="3"/>
          <text x="221" y="178" font-size="12">HOSPITALS</text><text x="221" y="210" font-size="22">↓</text>
          <rect x="284" y="146" width="114" height="78" rx="6" fill="#1f6b3a" stroke="#fff" stroke-width="3"/>
          <text x="341" y="178" font-size="12">SCHOOLS</text><text x="341" y="210" font-size="22">↓</text>
          <rect x="404" y="146" width="114" height="78" rx="6" fill="#1f6b3a" stroke="#fff" stroke-width="3"/>
          <text x="461" y="178" font-size="11">INDIVIDUALS</text><text x="461" y="210" font-size="22">↓</text>
        </g>
        <g transform="translate(186 318)">
          <rect x="0" y="22" width="112" height="44" rx="10" fill="#ffcc00" stroke="#14140f" stroke-width="4"/>
          <path d="M16 22 L30 0 L82 0 L96 22Z" fill="#ffcc00" stroke="#14140f" stroke-width="4"/>
          <rect x="34" y="6" width="44" height="14" rx="3" fill="#14140f"/>
          <rect x="34" y="34" width="44" height="16" rx="2" fill="#f5ecd2" stroke="#14140f" stroke-width="2"/>
          <text x="56" y="46" text-anchor="middle" font-family="JetBrains Mono,monospace" font-weight="700" font-size="10" fill="#14140f">PARTNER</text>
          <circle cx="14" cy="36" r="6" fill="#d62828"/><circle cx="98" cy="36" r="6" fill="#d62828"/>
          <rect x="6" y="64" width="20" height="14" rx="3" fill="#14140f"/><rect x="86" y="64" width="20" height="14" rx="3" fill="#14140f"/>
        </g>
      </svg>
    </div>
  </div>
  <div class="pp-road" aria-hidden="true"></div>
</section>

<!-- Facts strip -->
<section class="pp-facts" aria-label="Programme at a glance"><div class="pp-wrap">
  <div><b>4</b><span>products to sell: organisations, hospitals, schools and individual learners</span></div>
  <div><b>25%</b><span>partner margin on every AI Driving Licence course you sell</span></div>
  <div><b>Recurring</b><span>monthly and annual subscriptions that renew with your customer</span></div>
  <div><b>2 platforms</b><span>Slack, Microsoft Teams or Google Workspace for organisations and hospitals; the AIDL Student &amp; Learner Driver platform for schools and individuals</span></div>
</div></section>

<!-- What you sell -->
<section class="pp-band pp-sell" id="sell">
  <div class="pp-wrap">
    <span class="pp-eb">What you sell</span>
    <h2>Four lanes. One licence everyone recognises.</h2>
    <p>Each product ends the same way: people learn, they're tested, and they earn an AI Driving Licence that anyone can verify. Pick the lanes that match your customers, or sell all four.</p>
    <div class="pp-pgrid">
      <article v-for="p in PRODUCTS" :key="p.key" class="pp-pc">
        <header><h3>{{ p.name }}</h3><small>{{ p.tag }}</small></header>
        <div class="pp-bd">
          <ul><li v-for="(pt, i) in p.pts" :key="i">{{ pt }}</li></ul>
          <div class="pp-price">
            <div v-for="(r, i) in p.price" :key="i"><span>{{ r[0] }}</span><span>{{ r[1] }}</span></div>
            <div class="pp-earn">You earn: {{ p.earn }}</div>
          </div>
        </div>
      </article>
    </div>
    <div class="pp-addon">
      <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="4" width="52" height="56" rx="6" fill="#ffcc00"/><path d="M16 20h32M16 30h32M16 40h20" stroke="#14140f" stroke-width="5"/><circle cx="46" cy="44" r="9" fill="#1f6b3a"/><path d="M41 44l4 4 6-7" stroke="#fff" stroke-width="3" fill="none"/></svg>
      <div><h3>Door-opener: "Don't have an AI policy? We build it for you."</h3><p>Many prospects stall because they don't have an AI policy yet. Offer AIDL's policy-building service to companies, hospitals and schools: a short questionnaire or 30-minute call, a tailored draft, revisions until the customer signs off, then it goes live in AIDL with a licence for every person. Quoted per customer.</p></div>
    </div>
  </div>
</section>

<!-- Earnings estimator -->
<section class="pp-band pp-calc" id="earn">
  <div class="pp-wrap">
    <span class="pp-eb" style="background:var(--pp-y);color:var(--pp-ink)">Earnings estimator</span>
    <h2>See what a year on the road is worth.</h2>
    <p>Enter the customers you could bring on in your first year. The estimate uses AIDL's live prices, including volume bands for organisations and hospitals and the 10% saving on annual billing.</p>
    <div class="pp-cgrid">
      <div class="pp-inp">
        <div class="pp-grp"><h4>Companies</h4><div class="pp-gi2">
          <label class="pp-fl">Company customers<input type="number" v-model.number="est.coN" min="0" max="1000" inputmode="numeric"></label>
          <label class="pp-fl">Average users per company<input type="number" v-model.number="est.coU" min="0" max="20000" inputmode="numeric"></label>
          <label class="pp-fl">Plan<select v-model="est.coP"><option value="basic">Basic (USD 5 list)</option><option value="advanced">Advanced (USD 15 list)</option></select></label>
          <label class="pp-fl">Billing<select v-model="est.coB"><option value="monthly">Monthly</option><option value="annual">Annual upfront (10% off)</option></select></label>
        </div></div>
        <div class="pp-grp"><h4>Hospitals</h4><div class="pp-gi2">
          <label class="pp-fl">Hospital customers<input type="number" v-model.number="est.hoN" min="0" max="1000" inputmode="numeric"></label>
          <label class="pp-fl">Average staff per hospital<input type="number" v-model.number="est.hoU" min="0" max="20000" inputmode="numeric"></label>
          <label class="pp-fl">Plan<select v-model="est.hoP"><option value="basic">Basic (USD 5 list)</option><option value="advanced">Advanced (USD 15 list)</option></select></label>
          <label class="pp-fl">Billing<select v-model="est.hoB"><option value="monthly">Monthly</option><option value="annual">Annual upfront (10% off)</option></select></label>
        </div></div>
        <div class="pp-grp"><h4>Schools</h4><div class="pp-gi2">
          <label class="pp-fl">School customers<input type="number" v-model.number="est.scN" min="0" max="5000" inputmode="numeric"></label>
          <label class="pp-fl">Students and teachers per school<input type="number" v-model.number="est.scU" min="0" max="20000" inputmode="numeric"></label>
        </div></div>
        <div class="pp-grp"><h4>Individual course</h4><div class="pp-gi2">
          <label class="pp-fl">Learners<input type="number" v-model.number="est.inU" min="0" max="100000" inputmode="numeric"></label>
        </div></div>
        <div class="pp-grp"><h4>Your subscription margin <span style="font:500 14px var(--pp-fb);color:#b9b5a3">(example rate)</span></h4>
          <div class="pp-mg"><input type="range" min="5" max="40" step="1" v-model.number="est.margin"><output>{{ est.margin }}%</output></div>
          <p class="pp-hint">Applies to companies, hospitals and schools. Your actual rate is set in your partner agreement. The course margin is always 25%.</p>
        </div>
      </div>
      <div class="pp-out" aria-live="polite">
        <h3>Your estimated first-year earnings</h3>
        <div class="pp-big">USD {{ fmt(totalEarn) }}</div>
        <div style="font-weight:600">on USD {{ fmt(totalSales) }} of AIDL sales</div>
        <div class="pp-lines">
          <div v-for="r in estRows" :key="r.name"><span>{{ r.name }}<small v-if="r.note"> · {{ r.note }}</small></span><b>USD {{ fmt(r.earn) }}</b><span class="pp-bar"><i :style="{ width: (r.earn / maxEarn * 100).toFixed(1) + '%' }"></i></span></div>
        </div>
        <p class="pp-note">An estimate, not an offer. The course margin is fixed at 25%. Subscription margins for companies, hospitals and schools are set in your partner agreement; the slider shows an example rate. Prices in US dollars, before local taxes; admins are free and not counted.</p>
      </div>
    </div>
  </div>
</section>

<!-- How it works -->
<section class="pp-band" id="how">
  <div class="pp-wrap">
    <span class="pp-eb">How it works</span>
    <h2>From application to first sale.</h2>
    <div class="pp-steps">
      <div v-for="(s, i) in STEPS" :key="i" class="pp-st"><span>{{ i + 1 }}</span><h3>{{ s[0] }}</h3><p>{{ s[1] }}</p></div>
    </div>
  </div>
</section>

<!-- What you get -->
<section class="pp-band pp-get" id="get">
  <div class="pp-wrap">
    <span class="pp-eb">What you get</span>
    <h2>Everything you need to sell from day one.</h2>
    <div class="pp-ggrid">
      <div v-for="g in GETS" :key="g[0]" class="pp-gi">
        <div v-html="ICONS[g[0]]"></div>
        <h3>{{ g[1] }}</h3>
        <p>{{ g[2] }}</p>
      </div>
    </div>
  </div>
</section>

<!-- Who it's for -->
<section class="pp-band pp-who" id="who">
  <div class="pp-wrap">
    <div>
      <span class="pp-eb">Who it's for</span>
      <h2>Already in the room? Then you're the right partner.</h2>
      <p>AIDL fits businesses that already advise, supply or train organisations. If your customers ask "what are we doing about AI?", you have the answer in your bag.</p>
    </div>
    <div class="pp-chips">
      <span v-for="t in BUSINESS_TYPES" :key="t[0]">{{ t[1] }}</span>
    </div>
  </div>
</section>

<!-- Apply form -->
<section class="pp-band pp-apply" id="apply">
  <div class="pp-wrap pp-agrid">
    <div>
      <span class="pp-eb">Apply</span>
      <h2>Get your partner licence.</h2>
      <p>Tell us about your business and your customers. It takes about three minutes.</p>
      <p style="font-weight:700;margin-bottom:8px">What happens next</p>
      <ul>
        <li>We review your application and reply by email.</li>
        <li>We book a call to agree territory, products and margins.</li>
        <li>You sign the partner agreement and get the AIDL brand kit.</li>
      </ul>
      <p style="margin-top:18px">Prefer to talk first? <a href="https://bookings.cloud.microsoft/book/ClientMeeting@secureitlabservices.com/" style="font-weight:700">Book a call with our team</a>.</p>
    </div>
    <div>
      <form v-if="!submitted" @submit.prevent="onSubmit" novalidate>
        <fieldset><legend>About you</legend></fieldset>
        <label class="pp-f"><span>Full name <i>*</i></span><input v-model="form.name" autocomplete="name" :aria-invalid="!!errs.name || undefined"><span class="pp-err">{{ errs.name }}</span></label>
        <label class="pp-f"><span>Job title</span><input v-model="form.jobTitle" autocomplete="organization-title"></label>
        <label class="pp-f"><span>Work email <i>*</i></span><input v-model="form.email" type="email" autocomplete="email" :aria-invalid="!!errs.email || undefined"><span class="pp-err">{{ errs.email }}</span></label>
        <label class="pp-f"><span>Phone (with country code)</span><input v-model="form.phone" type="tel" autocomplete="tel" placeholder="+1 555 010 0000"></label>

        <fieldset style="margin-top:8px"><legend>About your business</legend></fieldset>
        <label class="pp-f"><span>Company name <i>*</i></span><input v-model="form.company" autocomplete="organization" :aria-invalid="!!errs.company || undefined"><span class="pp-err">{{ errs.company }}</span></label>
        <label class="pp-f"><span>Website</span><input v-model="form.website" type="url" placeholder="https://" :aria-invalid="!!errs.website || undefined"><span class="pp-err">{{ errs.website }}</span></label>
        <label class="pp-f"><span>Country <i>*</i></span><select v-model="form.countryCode" :aria-invalid="!!errs.countryCode || undefined"><option value="">Choose a country</option><option v-for="c in countries" :key="c.code" :value="c.code">{{ c.name }}</option></select><span class="pp-err">{{ errs.countryCode }}</span></label>
        <label class="pp-f"><span>Business type <i>*</i></span><select v-model="form.businessType" :aria-invalid="!!errs.businessType || undefined"><option value="">Choose one</option><option v-for="t in ALL_BUSINESS_TYPES" :key="t[0]" :value="t[0]">{{ t[1] }}</option></select><span class="pp-err">{{ errs.businessType }}</span></label>
        <label class="pp-f"><span>Number of active customers</span><select v-model="form.activeCustomers"><option value="">Choose a range</option><option value="1-10">1-10</option><option value="11-50">11-50</option><option value="51-200">51-200</option><option value="200+">200+</option></select></label>
        <label class="pp-f"><span>Countries or regions you sell into</span><input v-model="form.territory" placeholder="e.g. United Kingdom, Ireland"></label>

        <fieldset style="margin-top:8px"><legend>What you want to sell <span class="pp-req">*</span></legend>
          <div class="pp-opts">
            <label v-for="p in PRODUCT_OPTIONS" :key="p.key" class="pp-opt">
              <input type="checkbox" :value="p.key" v-model="form.products">
              <span><b>{{ p.tag }}</b>{{ p.name }}</span>
            </label>
          </div>
          <span class="pp-err">{{ errs.products }}</span>
        </fieldset>
        <label class="pp-f pp-w"><span>Licences you expect to sell in year one</span><select v-model="form.expectedLicences"><option value="">Choose a range</option><option value="<500">Under 500</option><option value="500-2000">500-2,000</option><option value="2000-10000">2,000-10,000</option><option value="10000+">Over 10,000</option></select></label>
        <label class="pp-f pp-w"><span>Anything else we should know?</span><textarea v-model="form.message" placeholder="Your customers, sectors you focus on, deals already in view"></textarea></label>
        <div class="pp-hp" aria-hidden="true"><label>Leave this field empty<input v-model="form.honeypot" tabindex="-1" autocomplete="off"></label></div>

        <label class="pp-agree"><input type="checkbox" v-model="form.consent"><span>I agree that AIDL may contact me about this application and store these details to process it, as set out in the <router-link to="/privacy">privacy notice</router-link>. <span class="pp-req">*</span></span></label>
        <span class="pp-err" style="grid-column:1/-1">{{ errs.consent }}</span>
        <div class="pp-sub"><button class="pp-btn pp-dk" type="submit" :disabled="sending">{{ sending ? 'Sending...' : 'Submit application →' }}</button><span style="font-size:14px;color:var(--pp-mut)">Fields marked * are required.</span></div>
      </form>
      <div v-else class="pp-done" tabindex="-1" role="status">
        <h3>Application received.</h3>
        <p>Thanks, {{ form.name }}. We'll review {{ form.company }}'s application and reply to {{ form.email }}. Next step: a call to agree products, territory and margins.</p>
        <router-link class="pp-btn" to="/home">Back to AIDL</router-link>
      </div>
    </div>
  </div>
</section>

<!-- FAQ -->
<section class="pp-band pp-faq" id="faq">
  <div class="pp-wrap">
    <span class="pp-eb">FAQ</span>
    <h2>Questions partners ask.</h2>
    <details v-for="(f, i) in FAQS" :key="i"><summary>{{ f[0] }}</summary><p>{{ f[1] }}</p></details>
  </div>
</section>

<!-- Footer -->
<footer class="pp-footer">
  <div class="pp-wrap">
    <div class="pp-fg">
      <div><div class="pp-lg"><span class="pp-bm" aria-hidden="true"></span>AIDL</div><p style="color:#e8e2cf;max-width:42ch">AI policy, training and a verifiable AI Driving Licence for organisations, hospitals, schools and individual learners.</p></div>
      <div><h4>Partners</h4><a href="#sell">What you sell</a><a href="#earn">Earnings</a><a href="#how">How it works</a><a href="#apply">Apply</a><a href="#faq">FAQ</a></div>
      <div><h4>AIDL</h4><router-link to="/home">Companies</router-link><router-link to="/hospitals">Hospitals</router-link><router-link to="/brand-kit">Brand kit</router-link></div>
      <div><h4>Legal</h4><router-link to="/privacy">Privacy</router-link><router-link to="/support">Support</router-link></div>
    </div>
    <div class="pp-cp"><span>&copy; 2026 AI Driving Licence, a product of Secureitlabservices Inc, a Delaware corporation.</span><span>Slack &middot; Microsoft Teams &middot; Google Workspace &middot; Student &amp; Learner Driver platform</span></div>
  </div>
</footer>
</div>
</template>

<script setup lang="ts">
import { reactive, computed, ref } from 'vue'
import SiteNav from '@/components/SiteNav.vue'
import { scrollToSpot, siteNavHeight } from '@/lib/siteNav'
import { submitPartnerApplication } from '@/lib/partnerApi'
import aidlLogo from '@/assets/aidl-logo.webp'

const BANDS: [number, string, number, number][] = [
  [10, 'Team', 5, 15], [50, 'Growth', 4.5, 13.5], [250, 'Business', 4, 12],
  [500, 'Scale', 3.5, 10.5], [1000, 'Enterprise', 3, 9], [2500, 'Enterprise Plus', 2.5, 7.5],
  [5000, 'Strategic', 2, 6],
]
const CUSTOM_ABOVE = 10000
const ANNUAL_DISCOUNT = 0.10
const SCHOOL_PRICE_YEAR = 2
const COURSE_PRICE = 30
const COURSE_MARGIN = 0.25

const PRODUCTS = [
  { key: 'organisations', tag: 'For companies', name: 'AIDL for organisations',
    pts: ['Your AI policy, agreed by every employee point by point', 'A verifiable AI Driving Licence for each person in about 10 minutes', 'Learning cards after the licence: 104 a year on Basic, 208 on Advanced', 'Advanced adds oversight dashboards, audit-ready compliance export, single sign-on and directory sync', 'Runs inside Slack, Microsoft Teams or Google Workspace, for 10 to 10,000+ users'],
    price: [['Trial', 'Free - up to 5 users and 1 admin'], ['Basic', 'USD 5 list, down to USD 2 per user / month'], ['Advanced', 'USD 15 list, down to USD 6 per user / month'], ['Billing', 'Monthly per active user, or annual upfront at 10% off'], ['Admins', 'Always free']],
    earn: 'Recurring margin on every paid seat, for as long as the customer renews.' },
  { key: 'hospitals', tag: 'For hospitals', name: 'AIDL for hospitals',
    pts: ['Two lanes: a Clinical Licence for doctors, nurses and pharmacists, and a Hospital Staff Licence for non-clinical teams', 'One Hospital AI Policy and one clear rule for patient data', 'A dated licence record for every member of staff', 'AIDL never asks for patient data and never sees what anyone types into AI', 'Runs inside Slack, Microsoft Teams or Google Workspace, fitted around shifts'],
    price: [['Trial', 'Free - up to 5 users and 1 admin'], ['Basic', 'USD 5 list, down to USD 2 per user / month'], ['Advanced', 'USD 15 list, down to USD 6 per user / month'], ['Billing', 'Monthly per active user, or annual upfront at 10% off'], ['Admins', 'Always free']],
    earn: 'Recurring margin on every paid seat, for as long as the hospital renews.' },
  { key: 'schools', tag: 'For schools', name: 'AIDL for Schools',
    pts: ['Runs on the AIDL Student & Learner Driver platform', 'Teachers and staff, plus students in grades 6 to 12', 'Students open AIDL from a link in Google Classroom, which signs them in', 'Each school gets its own instance; the portal shows only a student\'s name and class code', 'Learn, test and earn the licence, with individual gamification'],
    price: [['Plan', 'One plan for every school, no free tier'], ['Price', 'USD 2 per student or teacher / year'], ['Billing', 'Annual or multi-year term, paid upfront'], ['Adding users', 'Any time, prorated for the rest of the term'], ['Reducing users', 'At renewal']],
    earn: 'Margin on every seat, renewing each school year.' },
  { key: 'course', tag: 'For individuals', name: 'AI Driving Licence course',
    pts: ['The Road Edition course, on the AIDL Student & Learner Driver platform', 'Every lesson mapped to driving, with graphics on every slide', 'Starts by asking each learner about their AI experience and language, then frames questions to suit', 'Ends with an AI Driving Licence anyone can verify', 'Sell to professionals, job seekers, students and training cohorts'],
    price: [['Price', 'USD 30 per learner'], ['Billing', 'One-time purchase']],
    earn: 'Fixed 25% partner margin: USD 7.50 on every licence you sell.' },
]

const PRODUCT_OPTIONS = [
  ...PRODUCTS.map(p => ({ key: p.key, tag: p.tag, name: p.name })),
  { key: 'policy-service', tag: 'Add-on', name: 'AI policy-building service' },
]

const STEPS: [string, string][] = [
  ['Apply', 'Fill in the form on this page. It takes about three minutes.'],
  ['Talk to us', 'We call you to agree products, territory and margins.'],
  ['Sign', 'Sign the partner agreement that sets out those terms.'],
  ['Get set up', 'Receive the AIDL brand kit and build your partner page.'],
  ['Sell and earn', 'Start customers on a trial, get them licensed and earn on every renewal.'],
]

const ICONS: Record<string, string> = {
  kit: '<svg viewBox="0 0 46 46" aria-hidden="true"><rect x="3" y="10" width="40" height="30" rx="4" fill="#ffcc00" stroke="#14140f" stroke-width="3"/><circle cx="16" cy="25" r="6" fill="#14140f"/><path d="M27 21h11M27 29h8" stroke="#14140f" stroke-width="3"/></svg>',
  page: '<svg viewBox="0 0 46 46" aria-hidden="true"><rect x="4" y="5" width="38" height="36" rx="4" fill="#fff" stroke="#14140f" stroke-width="3"/><rect x="4" y="5" width="38" height="9" fill="#14140f"/><rect x="10" y="20" width="26" height="6" fill="#ffcc00"/><path d="M10 32h18" stroke="#14140f" stroke-width="3"/></svg>',
  demo: '<svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="19" fill="#ffcc00" stroke="#14140f" stroke-width="3"/><path d="M19 14l12 9-12 9z" fill="#14140f"/></svg>',
  code: '<svg viewBox="0 0 46 46" aria-hidden="true"><path d="M4 14h30l8 9-8 9H4z" fill="#ffcc00" stroke="#14140f" stroke-width="3"/><circle cx="34" cy="23" r="3" fill="#14140f"/><path d="M10 20h14M10 26h10" stroke="#14140f" stroke-width="3"/></svg>',
  pol: '<svg viewBox="0 0 46 46" aria-hidden="true"><rect x="8" y="3" width="30" height="40" rx="3" fill="#fff" stroke="#14140f" stroke-width="3"/><path d="M14 13h18M14 21h18M14 29h10" stroke="#14140f" stroke-width="3"/><circle cx="33" cy="34" r="8" fill="#1f6b3a"/><path d="M29 34l3 3 5-6" stroke="#fff" stroke-width="2.5" fill="none"/></svg>',
  team: '<svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="16" cy="16" r="7" fill="#ffcc00" stroke="#14140f" stroke-width="3"/><circle cx="31" cy="18" r="6" fill="#fff" stroke="#14140f" stroke-width="3"/><path d="M4 40c1-9 6-13 12-13s11 4 12 13M24 40c1-7 4-10 8-10s8 3 9 10" fill="none" stroke="#14140f" stroke-width="3"/></svg>',
}

const GETS: [string, string, string][] = [
  ['kit', 'The AIDL brand kit', 'Logo, colours, type and usage rules, so everything you send looks like AIDL.'],
  ['page', 'Your own AIDL partner page', 'A page for your customers, built to the aidrivinglicence.ai brand guidelines.'],
  ['demo', 'A free trial to close with', 'Start organisations and hospitals on the free Trial for up to 5 users and 1 admin, with a policy template and 12 learning cards.'],
  ['code', 'Discount codes for your country', 'Partner-sourced promo codes that reward people who hold an AIDL licence.'],
  ['pol', 'The policy-building offer', 'Lead with "we\'ll build your AI policy" for prospects that don\'t have one yet.'],
  ['team', 'A direct line to our team', 'Book calls for deal support, product questions and customer onboarding.'],
]

const BUSINESS_TYPES: [string, string][] = [
  ['msp', 'IT and managed service providers'],
  ['cyber-grc', 'Cybersecurity and GRC consultancies'],
  ['training', 'Training and L&D providers'],
  ['hr', 'HR and people-ops consultancies'],
  ['edtech', 'Education technology resellers'],
  ['health-it', 'Healthcare IT suppliers'],
  ['saas', 'Software and SaaS resellers'],
  ['agency', 'Business and digital agencies'],
  ['association', 'Professional associations'],
]
const ALL_BUSINESS_TYPES: [string, string][] = [...BUSINESS_TYPES, ['other', 'Other']]

const FAQS: [string, string][] = [
  ['How much can I earn?', 'On the AI Driving Licence course you keep a fixed 25% margin: USD 7.50 on every USD 30 licence. Margins on subscriptions for companies, hospitals and schools are agreed in your partner agreement, and you keep earning each time the customer renews. Use the estimator above to size your first year.'],
  ['What do my customers pay?', 'Companies and hospitals: Basic is USD 5 and Advanced USD 15 per user per month at list price. The price per person drops with volume, down to USD 2 and USD 6 at 5,000 users or more, and annual upfront billing saves another 10%. Admins are always free. Schools pay USD 2 per student or teacher per year. The course is USD 30 per learner. Prices are in US dollars, before local taxes.'],
  ['Do I need to sell all four products?', 'No. Choose the products that fit your customers. Many partners start with one audience and add others later.'],
  ['Where does each product run?', 'AIDL for organisations and AIDL for hospitals run inside Slack, Microsoft Teams or Google Workspace, so there is no new app to roll out. AIDL for Schools and the AI Driving Licence course run on the AIDL Student & Learner Driver platform; school students open it from Google Classroom.'],
  ['Can customers try before they buy?', 'Yes. Organisations and hospitals can start on the free Trial for up to 5 users and 1 admin. It includes an AI policy template, onboarding and the licence, and 12 learning cards.'],
  ['What if a customer has no AI policy?', 'Sell the policy-building service. Our team writes the policy with the customer through a short questionnaire or a 30-minute call, revises it until they approve it, then AIDL turns it into point-by-point agreements and a licence for every person.'],
  ['Can I sell to organisations with more than 10,000 people?', 'Yes. Above 10,000 users AIDL offers a custom contract, priced at or below the lowest volume rate. Bring the opportunity to us and we will quote it with you.'],
  ['Can I put my own brand on it?', 'You sell under the AIDL brand. You build your own AIDL partner page to the aidrivinglicence.ai brand guidelines, using the brand kit we give you.'],
  ['Is there a fee to apply?', 'No. Applying is free. Commercial terms are agreed with you on a call before you sign anything.'],
  ['What happens after I apply?', 'We review your application and reply by email. If your business is a fit, we book a call to agree products, territory and margins, then send the partner agreement.'],
]

// Country list from browser
const countries = computed(() => {
  const CODES = 'AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI CV KH CM CA CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI XK KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PS PA PG PY PE PH PL PT PR QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW'.split(' ')
  try {
    const dn = new Intl.DisplayNames(['en'], { type: 'region' })
    return CODES.map(c => ({ code: c, name: dn.of(c) || c })).sort((a, b) => a.name.localeCompare(b.name))
  } catch {
    return CODES.map(c => ({ code: c, name: c }))
  }
})

// Estimator
const est = reactive({ coN: 4, coU: 150, coP: 'basic', coB: 'monthly', hoN: 2, hoU: 600, hoP: 'basic', hoB: 'monthly', scN: 5, scU: 800, inU: 200, margin: 20 })

function monthly(users: number, adv: boolean) {
  if (users <= 0) return { cost: 0, band: '' }
  let i = BANDS.length - 1
  while (i > 0 && users < BANDS[i]![0]) i--
  const b = BANDS[i]!, k = adv ? 3 : 2
  let cost = users * b[k]
  if (i < BANDS.length - 1) { const n = BANDS[i + 1]!; cost = Math.min(cost, n[0] * n[k]) }
  const band = users > CUSTOM_ABOVE ? 'Custom contract' : `${b[1]} band`
  return { cost, band }
}

const estRows = computed(() => {
  const m = est.margin / 100
  const sub = (n: number, u: number, adv: boolean, bill: string) => {
    const r = monthly(u, adv)
    return { yr: r.cost * 12 * (bill === 'annual' ? 1 - ANNUAL_DISCOUNT : 1) * n, band: n ? r.band : '' }
  }
  const co = sub(est.coN, est.coU, est.coP === 'advanced', est.coB)
  const ho = sub(est.hoN, est.hoU, est.hoP === 'advanced', est.hoB)
  return [
    { name: 'Companies', sales: co.yr, earn: co.yr * m, note: co.band },
    { name: 'Hospitals', sales: ho.yr, earn: ho.yr * m, note: ho.band },
    { name: 'Schools', sales: est.scN * est.scU * SCHOOL_PRICE_YEAR, earn: est.scN * est.scU * SCHOOL_PRICE_YEAR * m, note: '' },
    { name: 'Individual course', sales: est.inU * COURSE_PRICE, earn: est.inU * COURSE_PRICE * COURSE_MARGIN, note: '25% margin' },
  ]
})

const totalSales = computed(() => estRows.value.reduce((a, r) => a + r.sales, 0))
const totalEarn = computed(() => estRows.value.reduce((a, r) => a + r.earn, 0))
const maxEarn = computed(() => Math.max(1, ...estRows.value.map(r => r.earn)))

function fmt(n: number) { return Math.round(n).toLocaleString('en-US') }

// Form
const form = reactive({
  name: '', jobTitle: '', email: '', phone: '', company: '', website: '',
  countryCode: '', businessType: '', activeCustomers: '', territory: '',
  products: [] as string[], expectedLicences: '', message: '', consent: false,
  honeypot: '',
})
const errs = reactive<Record<string, string>>({})
const sending = ref(false)
const submitted = ref(false)

async function onSubmit() {
  Object.keys(errs).forEach(k => { errs[k] = '' })
  if (!form.name.trim()) errs.name = 'Enter your full name.'
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid work email.'
  if (!form.company.trim()) errs.company = 'Enter your company name.'
  if (!form.countryCode) errs.countryCode = 'Choose your country.'
  if (!form.businessType) errs.businessType = 'Choose your business type.'
  if (form.website && !/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(form.website)) errs.website = 'Enter a full address starting with https://'
  if (!form.products.length) errs.products = 'Choose at least one product.'
  if (!form.consent) errs.consent = 'Please agree so we can contact you.'
  if (Object.values(errs).some(v => v)) return

  if (form.honeypot) { submitted.value = true; return }

  const countryName = countries.value.find(c => c.code === form.countryCode)?.name || form.countryCode
  const allProducts = PRODUCT_OPTIONS
  const productNames = form.products.map(k => allProducts.find(p => p.key === k)?.name || k)

  sending.value = true
  try {
    await submitPartnerApplication({
      submittedAt: new Date().toISOString(),
      language: 'en',
      source: location.href,
      name: form.name.trim(),
      jobTitle: form.jobTitle.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      company: form.company.trim(),
      website: form.website.trim(),
      countryCode: form.countryCode,
      country: countryName,
      businessType: form.businessType,
      businessTypeLabel: ALL_BUSINESS_TYPES.find(t => t[0] === form.businessType)?.[1] || form.businessType,
      activeCustomers: form.activeCustomers,
      territory: form.territory.trim(),
      products: form.products,
      productNames,
      expectedYearOneLicences: form.expectedLicences,
      message: form.message.trim(),
      consent: true,
    })
    submitted.value = true
  } catch {
    errs.consent = 'We couldn\'t send your application. Please try again.'
  } finally {
    sending.value = false
  }
}

function onAnchorClick(e: MouseEvent) {
  const a = (e.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement | null
  if (!a) return
  e.preventDefault()
  const id = a.getAttribute('href')!.slice(1)
  scrollToSpot(id)
  history.replaceState(history.state, '', '#' + id)
}
</script>

<style scoped>
.pp { --pp-ink: #14140f; --pp-ink2: #24231b; --pp-y: #ffcc00; --pp-cream: #f5ecd2; --pp-cream2: #f0e3bd; --pp-line: #d9cba0; --pp-mut: #5a5646; --pp-red: #d62828; --pp-green: #1f6b3a; --pp-road: #2a2a24;
  --pp-fh: Bungee, "Arial Black", sans-serif; --pp-fb: "Space Grotesk", system-ui, sans-serif; --pp-fm: "JetBrains Mono", ui-monospace, monospace;
  background: var(--pp-cream); color: var(--pp-ink); font: 17px/1.55 var(--pp-fb); }
.pp h1, .pp h2, .pp h3 { font-family: var(--pp-fh); font-weight: 400; line-height: 1.05; margin: 0 0 .45em; }
.pp h2 { font-size: clamp(28px, 4.4vw, 46px); } .pp h3 { font-size: 19px; }
.pp p { margin: 0 0 1em; max-width: 66ch; }
.pp-wrap { max-width: 1240px; margin: 0 auto; padding: 0 20px; }
.pp-band { padding: 80px 0; }
.pp-eb { display: inline-block; font: 700 12px var(--pp-fm); letter-spacing: .16em; text-transform: uppercase; background: var(--pp-ink); color: var(--pp-y); padding: 6px 10px; margin-bottom: 18px; }
.pp-btn { display: inline-flex; align-items: center; gap: 8px; min-height: 46px; padding: 10px 20px; border-radius: 7px; background: var(--pp-y); color: var(--pp-ink); border: 2px solid var(--pp-ink); box-shadow: 3px 3px 0 var(--pp-ink); font: 15px var(--pp-fh); text-decoration: none; cursor: pointer; }
.pp-btn:hover { transform: translate(-1px, -1px); box-shadow: 4px 4px 0 var(--pp-ink); }
.pp-btn.pp-dk { background: var(--pp-ink); color: var(--pp-y); box-shadow: 3px 3px 0 var(--pp-y); }
.pp-bm { display: inline-block; width: 40px; height: 40px; flex: none; background: url() center/contain no-repeat; }

/* Hero */
.pp-hero { background: var(--pp-ink); color: var(--pp-cream); overflow: hidden; }
.pp-hero .pp-wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 48px; align-items: center; padding-top: 64px; padding-bottom: 72px; }
.pp-hero h1 { font-size: clamp(38px, 5.8vw, 66px); color: var(--pp-y); }
.pp-hero p { font-size: 19px; color: #e8e2cf; }
.pp-row { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 26px; }
.pp-ghost { background: transparent; color: var(--pp-cream); border-color: var(--pp-cream); box-shadow: 3px 3px 0 var(--pp-y); }
.pp-art { border: 5px solid var(--pp-cream); border-radius: 14px; overflow: hidden; box-shadow: 10px 10px 0 var(--pp-y); background: var(--pp-y); }
.pp-art svg { display: block; width: 100%; height: auto; }
.pp-road { height: 40px; background: repeating-linear-gradient(90deg, var(--pp-cream) 0 56px, transparent 56px 104px) center/100% 5px no-repeat, var(--pp-road); }
@media (max-width: 880px) { .pp-hero .pp-wrap { grid-template-columns: 1fr; gap: 36px; } }

/* Facts */
.pp-facts { background: var(--pp-cream2); border-bottom: 2px solid var(--pp-ink); }
.pp-facts .pp-wrap { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; padding-top: 36px; padding-bottom: 36px; }
.pp-facts b { display: block; font: clamp(28px, 3vw, 38px)/1.1 var(--pp-fh); margin-bottom: 8px; white-space: nowrap; }
.pp-facts span { font-size: 15px; color: var(--pp-mut); }
@media (max-width: 760px) { .pp-facts .pp-wrap { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

/* Products */
.pp-sell h2 { max-width: 20ch; }
.pp-pgrid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px; margin-top: 30px; }
.pp-pc { background: #fff; border: 3px solid var(--pp-ink); border-radius: 12px; box-shadow: 6px 6px 0 var(--pp-ink); display: flex; flex-direction: column; overflow: hidden; }
.pp-pc header { background: var(--pp-ink); color: var(--pp-cream); padding: 16px 22px; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.pp-pc header h3 { margin: 0; color: var(--pp-y); font-size: 21px; }
.pp-pc header small { font: 700 11px var(--pp-fm); letter-spacing: .1em; text-transform: uppercase; opacity: .8; text-align: end; }
.pp-bd { padding: 20px 22px; flex: 1; display: flex; flex-direction: column; }
.pp-bd ul { margin: 0 0 16px; padding-inline-start: 20px; } .pp-bd li { margin-bottom: 5px; }
.pp-price { margin-top: auto; border-top: 2px dashed var(--pp-line); padding-top: 14px; display: grid; gap: 6px; }
.pp-price div { display: grid; grid-template-columns: minmax(6.5em, max-content) minmax(0, 1fr); gap: 4px 16px; font-size: 15.5px; align-items: baseline; }
.pp-price div span:first-child { color: var(--pp-mut); }
.pp-price div span:last-child { font-weight: 700; text-align: end; }
.pp-earn { background: var(--pp-y); border: 2px solid var(--pp-ink); border-radius: 8px; padding: 10px 12px; margin-top: 8px; font-weight: 600; font-size: 15px; }
.pp-addon { margin-top: 26px; background: var(--pp-ink); color: var(--pp-cream); border-radius: 12px; padding: 22px 26px; display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 20px; align-items: center; }
.pp-addon h3 { color: var(--pp-y); margin-bottom: 6px; }
.pp-addon p { margin: 0; color: #e8e2cf; }
@media (max-width: 860px) { .pp-pgrid { grid-template-columns: 1fr; } .pp-addon { grid-template-columns: 1fr; } }

/* Estimator */
.pp-calc { background: var(--pp-ink); color: var(--pp-cream); }
.pp-calc h2 { color: var(--pp-y); }
.pp-cgrid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: 32px; margin-top: 28px; align-items: start; }
.pp-inp { display: grid; gap: 14px; }
.pp-grp { background: var(--pp-ink2); border: 2px solid #3a392e; border-radius: 10px; padding: 16px 18px; }
.pp-grp h4 { font: 16px var(--pp-fh); color: var(--pp-y); margin: 0 0 12px; }
.pp-gi2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 16px; }
.pp-fl { display: grid; gap: 6px; font-weight: 600; font-size: 14.5px; }
.pp-fl input, .pp-fl select { font: 600 16px var(--pp-fb); min-height: 44px; padding: 8px 10px; border-radius: 7px; border: 2px solid var(--pp-y); background: var(--pp-cream); color: var(--pp-ink); width: 100%; }
.pp-mg { display: flex; align-items: center; gap: 14px; }
.pp-mg input[type=range] { flex: 1; accent-color: var(--pp-y); min-height: 44px; }
.pp-mg output { font: 24px Bungee, sans-serif; color: var(--pp-y); min-width: 3.2em; text-align: end; }
.pp-hint { color: #b9b5a3; font-size: 13.5px; margin: 6px 0 0; }
.pp-out { background: var(--pp-y); color: var(--pp-ink); border-radius: 12px; padding: 24px; border: 3px solid var(--pp-cream); box-shadow: 8px 8px 0 var(--pp-cream); position: sticky; top: 130px; }
.pp-out h3 { font-size: 16px; margin-bottom: 12px; }
.pp-big { font: clamp(40px, 5vw, 58px)/1 Bungee, sans-serif; margin: 4px 0 6px; }
.pp-lines { display: grid; gap: 8px; margin: 18px 0 0; border-top: 2px solid var(--pp-ink); padding-top: 14px; }
.pp-lines div { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 10px; font-size: 15px; }
.pp-lines small { font-weight: 500; color: #3d3a2c; }
.pp-bar { grid-column: 1/-1; height: 8px; background: rgba(20,20,15,.15); border-radius: 4px; overflow: hidden; }
.pp-bar i { display: block; height: 100%; background: var(--pp-ink); }
.pp-note { font-size: 13.5px; margin: 14px 0 0; color: #3d3a2c; }
@media (max-width: 880px) { .pp-cgrid { grid-template-columns: 1fr; } .pp-out { position: static; } }
@media (max-width: 520px) { .pp-gi2 { grid-template-columns: 1fr; } }

/* Steps */
.pp-steps { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0; margin-top: 34px; position: relative; }
.pp-steps::before { content: ""; position: absolute; inset-inline: 0; top: 34px; height: 22px; background: repeating-linear-gradient(90deg, var(--pp-cream) 0 34px, transparent 34px 60px) center/100% 4px no-repeat, var(--pp-road); border-radius: 4px; }
.pp-st { position: relative; padding: 0 12px; }
.pp-st span { display: grid; place-items: center; width: 68px; height: 68px; border-radius: 50%; background: var(--pp-y); border: 4px solid var(--pp-ink); font: 28px Bungee, sans-serif; margin-bottom: 16px; position: relative; }
.pp-st h3 { font-size: 17px; margin-bottom: 6px; }
.pp-st p { font-size: 15.5px; margin: 0; }
@media (max-width: 900px) { .pp-steps { grid-template-columns: 1fr; gap: 18px; } .pp-steps::before { inset-inline-start: 26px; inset-inline-end: auto; width: 16px; top: 0; bottom: 0; height: auto; background: repeating-linear-gradient(180deg, var(--pp-cream) 0 24px, transparent 24px 44px) center/4px 100% no-repeat, var(--pp-road); } .pp-st { display: grid; grid-template-columns: 68px minmax(0, 1fr); gap: 4px 18px; padding: 0; } .pp-st span { grid-row: span 2; margin: 0; } }

/* What you get */
.pp-get { background: var(--pp-cream2); border-block: 2px solid var(--pp-ink); }
.pp-ggrid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; margin-top: 28px; }
.pp-gi { background: #fff; border: 2px solid var(--pp-ink); border-radius: 10px; padding: 20px; }
.pp-gi :deep(svg) { width: 46px; height: 46px; margin-bottom: 10px; }
.pp-gi h3 { font-size: 17px; }
.pp-gi p { font-size: 15.5px; margin: 0; }
@media (max-width: 900px) { .pp-ggrid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 560px) { .pp-ggrid { grid-template-columns: 1fr; } }

/* Who */
.pp-who .pp-wrap { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: 40px; align-items: center; }
.pp-chips { display: flex; flex-wrap: wrap; gap: 10px; }
.pp-chips span { border: 2px solid var(--pp-ink); border-radius: 999px; padding: 8px 16px; font-weight: 600; background: #fff; }
.pp-chips span:nth-child(3n+1) { background: var(--pp-y); }
@media (max-width: 860px) { .pp-who .pp-wrap { grid-template-columns: 1fr; } }

/* Apply form */
.pp-apply { background: var(--pp-y); }
.pp-agrid { display: grid; grid-template-columns: minmax(0, .75fr) minmax(0, 1.25fr); gap: 40px; align-items: start; }
.pp-agrid ul { padding-inline-start: 20px; margin: 0; } .pp-agrid li { margin-bottom: 8px; }
.pp form { background: #fff; border: 3px solid var(--pp-ink); border-radius: 12px; box-shadow: 8px 8px 0 var(--pp-ink); padding: 26px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 18px; }
.pp fieldset { grid-column: 1/-1; border: 0; padding: 0; margin: 0; }
.pp legend { font: 16px var(--pp-fh); margin-bottom: 10px; padding: 0; }
.pp-f { display: grid; gap: 6px; font-weight: 600; font-size: 15px; align-content: start; }
.pp-f.pp-w { grid-column: 1/-1; }
.pp-f i, .pp-req { font-style: normal; color: var(--pp-red); }
.pp-f input, .pp-f select, .pp-f textarea { font: 16px var(--pp-fb); padding: 10px 12px; min-height: 46px; border: 2px solid var(--pp-ink); border-radius: 7px; background: var(--pp-cream); color: var(--pp-ink); width: 100%; }
.pp-f textarea { min-height: 96px; resize: vertical; }
.pp-f input[aria-invalid=true], .pp-f select[aria-invalid=true] { border-color: var(--pp-red); background: #fde8e8; }
.pp-err { color: var(--pp-red); font-size: 13.5px; font-weight: 600; min-height: 1px; }
.pp-err:empty { display: none; }
.pp-opts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.pp-opt { display: flex; gap: 10px; align-items: flex-start; border: 2px solid var(--pp-ink); border-radius: 8px; padding: 10px 12px; cursor: pointer; background: var(--pp-cream); font-weight: 500; font-size: 15px; }
.pp-opt:has(input:checked) { background: var(--pp-ink); color: var(--pp-y); }
.pp-opt input { width: 20px; height: 20px; margin: 2px 0 0; accent-color: var(--pp-y); flex: none; }
.pp-opt b { display: block; font-weight: 700; }
.pp-agree { grid-column: 1/-1; display: flex; gap: 10px; align-items: flex-start; font-size: 15px; }
.pp-agree input { width: 22px; height: 22px; flex: none; accent-color: var(--pp-ink); margin-top: 1px; }
.pp-hp { position: absolute; inset-inline-start: -9999px; width: 1px; height: 1px; overflow: hidden; }
.pp-sub { grid-column: 1/-1; display: flex; gap: 16px; align-items: center; flex-wrap: wrap; }
.pp-done { background: var(--pp-ink); color: var(--pp-cream); border-radius: 12px; padding: 28px; box-shadow: 8px 8px 0 #fff; }
.pp-done h3 { color: var(--pp-y); font-size: 26px; }
@media (max-width: 900px) { .pp-agrid { grid-template-columns: 1fr; } }
@media (max-width: 600px) { .pp form { grid-template-columns: 1fr; padding: 18px; } .pp-opts { grid-template-columns: 1fr; } }

/* FAQ */
.pp-faq .pp-wrap { max-width: 900px; }
.pp details { border-bottom: 2px solid var(--pp-ink); padding: 16px 0; }
.pp summary { cursor: pointer; font-weight: 700; font-size: 18px; list-style: none; display: flex; justify-content: space-between; gap: 16px; }
.pp summary::-webkit-details-marker { display: none; }
.pp summary::after { content: "+"; font: 22px Bungee, sans-serif; line-height: 1; flex: none; }
.pp details[open] summary::after { content: "\2212"; }
.pp details p { margin: 10px 0 0; }

/* Footer */
.pp-footer { background: var(--pp-ink); color: var(--pp-cream); padding: 48px 0 28px; font-size: 15px; }
.pp-fg { display: grid; grid-template-columns: minmax(0, 1.4fr) repeat(3, minmax(0, 1fr)); gap: 28px; }
.pp-footer h4 { font: 700 12px var(--pp-fm); letter-spacing: .12em; text-transform: uppercase; color: var(--pp-y); margin: 0 0 10px; }
.pp-footer a { display: block; text-decoration: none; opacity: .85; padding: 3px 0; } .pp-footer a:hover { color: var(--pp-y); opacity: 1; }
.pp-lg { display: flex; align-items: center; gap: 10px; font: 22px Bungee, sans-serif; margin-bottom: 10px; }
.pp-cp { border-top: 1px solid #3a392e; margin-top: 32px; padding-top: 18px; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; color: #b9b5a3; font-size: 13.5px; }
@media (max-width: 760px) { .pp-fg { grid-template-columns: repeat(2, minmax(0, 1fr)); } .pp-fg > div:first-child { grid-column: 1/-1; } }
</style>
