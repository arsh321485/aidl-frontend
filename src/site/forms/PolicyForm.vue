<template>
<!-- "Build my AI policy" (Companies and Hospitals pages). Choices are sent in English whatever the page language. -->
<form class="df rr" novalidate :dir="dir" @submit.prevent="submit">
  <div class="df-grid">
    <label v-for="f in fields" :key="f.key"><span class="df-l">{{ f.label }}</span><input
      v-model="form[f.key]" class="df-in" :type="f.type" :autocomplete="f.auto" :disabled="locked" maxlength="200"></label>
  </div>
  <fieldset class="df-chips" :disabled="locked"><legend class="df-l">{{ labels.role }}</legend>
    <button v-for="r in set.roles" :key="r" type="button" class="df-chip" :aria-pressed="form.role === r" @click="form.role = r">{{ t(r) }}</button>
  </fieldset>
  <fieldset class="df-chips" :disabled="locked"><legend class="df-l">{{ labels.size }}</legend>
    <button v-for="s in set.sizes" :key="s" type="button" class="df-chip" :aria-pressed="form.employees === s" @click="form.employees = s">{{ t(s) }}</button>
  </fieldset>
  <fieldset class="df-chips" :disabled="locked"><legend class="df-l">{{ labels.needs }}</legend>
    <button v-for="n in set.needs" :key="n" type="button" class="df-chip" :aria-pressed="form.needs.includes(n)" @click="toggle(n)">{{ t(n) }}</button>
  </fieldset>
  <p v-if="state === 'done'" class="df-ok" role="status">{{ t(set.done) }}</p>
  <template v-else>
    <p v-if="msg" class="df-err" role="alert">{{ t(msg) }}</p>
    <button type="submit" class="df-go" :disabled="locked">{{ state === 'sending' ? t('Sending…') : labels.send }}</button>
  </template>
</form>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { sendPolicyRequest } from '../../lib/policyRequestApi'

const props = defineProps<{ kind: 'company' | 'hospital'; t: (s: string) => string; dir?: string }>()

const SETS = {
  company: {
    source: 'companies-page' as const,
    org: 'COMPANY', size: 'EMPLOYEES',
    roles: ['CEO / founder', 'CIO / CTO', 'CISO / IT security', 'Legal / compliance', 'HR / people', 'Operations', 'Other'],
    sizes: ['Under 50', '50–249', '250–999', '1,000–4,999', '5,000+'],
    needs: ['A new AI policy', 'A review of our current policy', 'AIDL licenses for our employees'],
    missing: 'Please fill in your name and company.',
    done: 'Thanks — we’ve got your request. We’ll be in touch within two working days to start your policy.',
  },
  hospital: {
    source: 'hospitals-page' as const,
    org: 'HOSPITAL OR HEALTH SYSTEM', size: 'NUMBER OF STAFF',
    roles: ['Chief medical or nursing information officer', 'Chief nursing or medical officer', 'AI governance lead', 'Privacy or compliance officer', 'CISO or IT lead', 'Education or training lead', 'Other'],
    sizes: ['Under 500', '500–1,999', '2,000–9,999', '10,000+', 'Several hospitals'],
    needs: ['A new Hospital AI Policy', 'A review of our current policy', 'AIDL licenses for our staff'],
    missing: 'Please fill in your name and hospital.',
    done: 'Thanks — we’ve got your request. We’ll be in touch within two working days to start your Hospital AI Policy.',
  },
}
const set = SETS[props.kind]

const form = reactive({ name: '', email: '', role: set.roles[0]!, company: '', country: '', employees: set.sizes[0]!, needs: [set.needs[0]!] })
const state = ref<'idle' | 'sending' | 'done' | 'error'>('idle')
const msg = ref('')
const locked = computed(() => state.value === 'sending' || state.value === 'done')

const fields = computed(() => [
  { key: 'name' as const, label: props.t('YOUR NAME'), type: 'text', auto: 'name' },
  { key: 'email' as const, label: props.t('WORK EMAIL'), type: 'email', auto: 'email' },
  { key: 'company' as const, label: props.t(set.org), type: 'text', auto: 'organization' },
  { key: 'country' as const, label: props.t('COUNTRY'), type: 'text', auto: 'country-name' },
])
const labels = computed(() => ({
  role: props.t('YOUR ROLE'), size: props.t(set.size), needs: props.t('WHAT DO YOU NEED?'), send: props.t('Build my policy →'),
}))

function toggle(n: string) {
  form.needs = form.needs.includes(n) ? form.needs.filter((x) => x !== n) : [...form.needs, n]
}

async function submit() {
  if (locked.value) return
  const name = form.name.trim(), company = form.company.trim(), email = form.email.trim()
  if (!name || !company) { state.value = 'error'; msg.value = set.missing; return }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { state.value = 'error'; msg.value = 'Please enter a valid work email.'; return }
  state.value = 'sending'
  msg.value = ''
  try {
    await sendPolicyRequest({ name, email, role: form.role, company, country: form.country.trim(), employees: form.employees, needs: [...form.needs] }, set.source)
    state.value = 'done'
  } catch (e) {
    state.value = 'error'
    msg.value = e instanceof Error ? e.message : 'Could not send your request. Please try again later.'
  }
}
</script>
