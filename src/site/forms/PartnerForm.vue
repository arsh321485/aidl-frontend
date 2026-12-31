<template>
<!-- Partner application (/partners#apply). Sent to the AIDL team; every choice goes out in English. -->
<form v-if="!submitted" class="df" novalidate :dir="dir" @submit.prevent="onSubmit">
  <div class="df-sec">{{ t('ABOUT YOU') }}</div>
  <div class="df-grid">
    <label><span class="df-l">{{ t('FULL NAME *') }}</span><input v-model="form.name" class="df-in" autocomplete="name" :aria-invalid="!!errs.name || undefined"><span v-if="errs.name" class="df-err">{{ t(errs.name) }}</span></label>
    <label><span class="df-l">{{ t('JOB TITLE') }}</span><input v-model="form.jobTitle" class="df-in" autocomplete="organization-title"></label>
    <label><span class="df-l">{{ t('WORK EMAIL *') }}</span><input v-model="form.email" class="df-in" type="email" autocomplete="email" :aria-invalid="!!errs.email || undefined"><span v-if="errs.email" class="df-err">{{ t(errs.email) }}</span></label>
    <label><span class="df-l">{{ t('PHONE (WITH COUNTRY CODE)') }}</span><input v-model="form.phone" class="df-in" type="tel" dir="ltr" autocomplete="tel" placeholder="+1 555 010 0000"></label>
  </div>
  <div class="df-sec">{{ t('ABOUT YOUR BUSINESS') }}</div>
  <div class="df-grid">
    <label><span class="df-l">{{ t('COMPANY NAME *') }}</span><input v-model="form.company" class="df-in" autocomplete="organization" :aria-invalid="!!errs.company || undefined"><span v-if="errs.company" class="df-err">{{ t(errs.company) }}</span></label>
    <label><span class="df-l">{{ t('WEBSITE') }}</span><input v-model="form.website" class="df-in" type="url" dir="ltr" placeholder="https://" :aria-invalid="!!errs.website || undefined"><span v-if="errs.website" class="df-err">{{ t(errs.website) }}</span></label>
    <label><span class="df-l">{{ t('COUNTRY *') }}</span><select v-model="form.countryCode" class="df-in" :aria-invalid="!!errs.countryCode || undefined"><option value="">{{ t('Choose a country') }}</option><option v-for="c in countries" :key="c.code" :value="c.code">{{ c.name }}</option></select><span v-if="errs.countryCode" class="df-err">{{ t(errs.countryCode) }}</span></label>
    <label><span class="df-l">{{ t('BUSINESS TYPE *') }}</span><select v-model="form.businessType" class="df-in" :aria-invalid="!!errs.businessType || undefined"><option value="">{{ t('Choose one') }}</option><option v-for="b in BUSINESS_TYPES" :key="b[0]" :value="b[0]">{{ t(b[1]) }}</option></select><span v-if="errs.businessType" class="df-err">{{ t(errs.businessType) }}</span></label>
    <label><span class="df-l">{{ t('COUNTRIES OR REGIONS YOU SELL INTO') }}</span><input v-model="form.territory" class="df-in"></label>
  </div>
  <fieldset class="df-chips"><legend class="df-l">{{ t('NUMBER OF ACTIVE CUSTOMERS') }}</legend>
    <button v-for="n in ACTIVE" :key="n" type="button" class="df-chip" :aria-pressed="form.activeCustomers === n" @click="form.activeCustomers = form.activeCustomers === n ? '' : n">{{ n }}</button>
  </fieldset>
  <div>
    <fieldset class="df-chips"><legend class="df-l">{{ t('WHAT YOU WANT TO SELL *') }}</legend>
      <button v-for="p in PRODUCTS" :key="p[0]" type="button" class="df-chip" :aria-pressed="form.products.includes(p[0])" @click="toggle(p[0])">{{ t(p[1]) }}</button>
    </fieldset>
    <span v-if="errs.products" class="df-err">{{ t(errs.products) }}</span>
  </div>
  <fieldset class="df-chips"><legend class="df-l">{{ t('LICENSES YOU EXPECT TO SELL IN YEAR ONE') }}</legend>
    <button v-for="x in EXPECTED" :key="x[0]" type="button" class="df-chip" :aria-pressed="form.expectedLicences === x[0]" @click="form.expectedLicences = form.expectedLicences === x[0] ? '' : x[0]">{{ t(x[1]) }}</button>
  </fieldset>
  <label><span class="df-l">{{ t('ANYTHING ELSE WE SHOULD KNOW?') }}</span><textarea v-model="form.message" class="df-in"></textarea></label>
  <div class="df-hp" aria-hidden="true"><label>Leave this field empty<input v-model="form.honeypot" tabindex="-1" autocomplete="off"></label></div>
  <div>
    <label class="df-agree"><input v-model="form.consent" type="checkbox"><span>{{ t('I agree that AIDL may contact me about this application and store these details to process it, as set out in the privacy notice.') }} * <RouterLink to="/privacy">{{ t('Privacy') }}</RouterLink></span></label>
    <span v-if="errs.consent" class="df-err" role="alert">{{ t(errs.consent) }}</span>
  </div>
  <button class="df-go" type="submit" :disabled="sending">{{ sending ? t('Sending…') : t('Submit application →') }}</button>
  <p style="margin:0;font-size:12px">{{ t('Applying is free.') }} {{ t('Fields marked * are required.') }}</p>
</form>
<div v-else ref="doneEl" class="df" tabindex="-1" role="status" :dir="dir">
  <h3 style="margin:0;font:400 26px Bungee,sans-serif">{{ t('Application received.') }}</h3>
  <p style="margin:0;font-size:16px;line-height:1.5">{{ form.name }} · {{ form.company }} · <bdi>{{ form.email }}</bdi></p>
  <p style="margin:0;font-size:16px;line-height:1.5">{{ t('Thank you. We review your application and reply by email. Next step: a call to agree products, territory and margins.') }}</p>
</div>
</template>

<script setup lang="ts">
import { computed, nextTick, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { submitPartnerApplication } from '../../lib/partnerApi'

defineProps<{ t: (s: string) => string; dir?: string }>()

const ACTIVE = ['1-10', '11-50', '51-200', '200+']
const PRODUCTS: [string, string][] = [
  ['organisations', 'AIDL for organisations'], ['hospitals', 'AIDL for hospitals'], ['schools', 'AIDL for Schools'],
  ['course', 'AI Driving License course'], ['policy-service', 'AI policy-building service'],
]
const EXPECTED: [string, string][] = [['<500', 'Under 500'], ['500-2000', '500-2,000'], ['2000-10000', '2,000-10,000'], ['10000+', 'Over 10,000']]
const BUSINESS_TYPES: [string, string][] = [
  ['msp', 'IT and managed service providers'], ['cyber-grc', 'Cybersecurity and GRC consultancies'],
  ['training', 'Training and L&D providers'], ['hr', 'HR and people-ops consultancies'],
  ['edtech', 'Education technology resellers'], ['health-it', 'Healthcare IT suppliers'],
  ['saas', 'Software and SaaS resellers'], ['agency', 'Business and digital agencies'],
  ['association', 'Professional associations'], ['other', 'Other'],
]
const CODES = 'AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI CV KH CM CA CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI XK KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PS PA PG PY PE PH PL PT PR QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW'.split(' ')
const countries = computed(() => {
  try {
    const dn = new Intl.DisplayNames(['en'], { type: 'region' })
    return CODES.map((c) => ({ code: c, name: dn.of(c) || c })).sort((a, b) => a.name.localeCompare(b.name))
  } catch {
    return CODES.map((c) => ({ code: c, name: c }))
  }
})

const form = reactive({
  name: '', jobTitle: '', email: '', phone: '', company: '', website: '', countryCode: '', businessType: '',
  activeCustomers: '', territory: '', products: [] as string[], expectedLicences: '', message: '', consent: false, honeypot: '',
})
const errs = reactive<Record<string, string>>({})
const sending = ref(false)
const submitted = ref(false)
const doneEl = ref<HTMLElement | null>(null)

function toggle(key: string) {
  form.products = form.products.includes(key) ? form.products.filter((k) => k !== key) : [...form.products, key]
}

async function finish() {
  submitted.value = true
  await nextTick()
  doneEl.value?.focus({ preventScroll: true })
  doneEl.value?.scrollIntoView?.({ block: 'center' })
}

async function onSubmit() {
  if (sending.value) return
  Object.keys(errs).forEach((k) => { errs[k] = '' })
  if (!form.name.trim()) errs.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = 'Please enter a valid work email.'
  if (!form.company.trim()) errs.company = 'Enter your company name.'
  if (!form.countryCode) errs.countryCode = 'Choose your country.'
  if (!form.businessType) errs.businessType = 'Choose your business type.'
  if (form.website.trim() && !/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(form.website.trim())) errs.website = 'Enter a full address starting with https://'
  if (!form.products.length) errs.products = 'Choose at least one product.'
  if (!form.consent) errs.consent = 'Please agree so we can contact you.'
  if (Object.values(errs).some(Boolean)) return
  if (form.honeypot) return finish()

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
      country: countries.value.find((c) => c.code === form.countryCode)?.name || form.countryCode,
      businessType: form.businessType,
      businessTypeLabel: BUSINESS_TYPES.find((b) => b[0] === form.businessType)?.[1] || form.businessType,
      activeCustomers: form.activeCustomers,
      territory: form.territory.trim(),
      products: [...form.products],
      productNames: form.products.map((k) => PRODUCTS.find((p) => p[0] === k)?.[1] || k),
      expectedYearOneLicences: form.expectedLicences,
      message: form.message.trim(),
      consent: true,
    })
    await finish()
  } catch {
    errs.consent = 'We couldn’t send your application. Please try again.'
  } finally {
    sending.value = false
  }
}
</script>
