<template>
  <div class="rw">
    <header class="rw-top">
      <img :src="aidlLogo" alt="AIDL" class="rw-logo" />
      <div>
        <h1>🎁 Your rewards</h1>
        <p v-if="info">{{ info.name }}<template v-if="info.licence_number"> · Licence {{ info.licence_number }}</template></p>
      </div>
    </header>

    <div v-if="loading" class="rw-msg">Loading…</div>
    <div v-else-if="error" class="rw-msg rw-err">{{ error }}</div>

    <template v-else-if="info">
      <section v-if="info.licence_status !== 'ACTIVE'" class="rw-box rw-locked">
        <h2>🔒 Rewards are locked</h2>
        <p>{{ info.message }}</p>
      </section>

      <template v-else>
        <p class="rw-lede">
          Thanks for driving AI safely. These offers are for AI Driving Licence holders: copy a code and use it on the
          partner's site.<template v-if="validUntil"> Your licence is valid until {{ validUntil }}.</template>
        </p>

        <div v-if="info.countries?.length" class="rw-country">
          <label for="rw-country">Your country</label>
          <select id="rw-country" :value="info.country || ''" :disabled="switching" @change="pickCountry">
            <option value="">Choose your country</option>
            <option v-for="c in info.countries" :key="c.code" :value="c.code">{{ c.name }}</option>
          </select>
          <span class="rw-country-hint">Codes and deals for shops in {{ countryName || 'your country' }}.</span>
        </div>

        <section v-if="!info.offers.length" class="rw-box">
          <h2>No codes for {{ countryName || 'your country' }} yet</h2>
          <p>New codes are added from time to time. Check back soon<template v-if="info.deal_sites?.length">, and
            find more deals on the sites below</template>.</p>
        </section>

        <ul v-else class="rw-list">
          <li v-for="o in info.offers" :key="o.id" class="rw-card">
            <span class="rw-brand">{{ o.brand }}</span>
            <h2>{{ o.title }}</h2>
            <p v-if="o.description" class="rw-desc">{{ o.description }}</p>
            <div class="rw-code-row">
              <code class="rw-code" :aria-label="`Code for ${o.brand}`">{{ o.code }}</code>
              <button type="button" class="rw-btn" @click="copy(o)">{{ copied === o.id ? '✓ Copied' : 'Copy code' }}</button>
            </div>
            <div class="rw-foot">
              <a v-if="o.link" class="rw-link" :href="o.link" target="_blank" rel="noopener noreferrer">Use it on {{ o.brand }} →</a>
              <span v-if="o.ends_at" class="rw-ends">Ends {{ day(o.ends_at) }}</span>
            </div>
          </li>
        </ul>
        <section v-if="info.deal_sites?.length" class="rw-deals">
          <h2>More ways to save<template v-if="countryName"> in {{ countryName }}</template></h2>
          <p class="rw-deals-lede">Free coupon and deal websites<template v-if="countryName"> for {{ countryName }}, then
            sites that work everywhere</template>.</p>
          <ul class="rw-deal-list">
            <li v-for="d in info.deal_sites" :key="d.name">
              <a :href="d.link" target="_blank" rel="noopener noreferrer">{{ d.name }} →</a>
              <span class="rw-deal-type">{{ d.type }}</span>
              <p>{{ d.note }}</p>
            </li>
          </ul>
        </section>
        <p class="rw-note">Codes and deals come from AIDL's partners and other websites and can change. Each shop's own
          terms apply.</p>
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import aidlLogo from '../assets/images/aidl-logo-licence.png'
import { EXPIRED_LINK, RewardsError, getRewards, hasToken, saveCountry, saveToken, type RewardOffer, type RewardsInfo } from '../lib/rewardsApi'

const route = useRoute()
const router = useRouter()
const info = ref<RewardsInfo | null>(null)
const loading = ref(true)
const error = ref('')
const copied = ref('')

const day = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
const validUntil = computed(() => (info.value?.expires_at ? day(info.value.expires_at) : ''))
const countryName = computed(() => info.value?.countries?.find((c) => c.code === info.value?.country)?.name || '')
const switching = ref(false)

// Another country: remembered in this browser, and its codes and deal sites load.
async function pickCountry(e: Event) {
  const code = (e.target as HTMLSelectElement).value
  saveCountry(code)
  switching.value = true
  try {
    info.value = await getRewards(code)
  } catch (err) {
    error.value = err instanceof RewardsError ? err.message : 'Something went wrong. Please try again.'
  } finally {
    switching.value = false
  }
}

async function copy(o: RewardOffer) {
  try {
    await navigator.clipboard.writeText(o.code)
  } catch (e) {
    // Older browsers / no clipboard permission: select the code so people can copy it themselves.
    const el = document.querySelector<HTMLElement>(`[aria-label="Code for ${CSS.escape(o.brand)}"]`)
    if (el) window.getSelection()?.selectAllChildren(el)
    return
  }
  copied.value = o.id
  setTimeout(() => { if (copied.value === o.id) copied.value = '' }, 2000)
}

onMounted(async () => {
  const token = typeof route.query.token === 'string' ? route.query.token : ''
  if (token) {
    saveToken(token)
    router.replace({ path: '/rewards', query: {} }) // keep the token out of the address bar
  }
  if (route.query.error || !hasToken()) {
    error.value = EXPIRED_LINK
    loading.value = false
    return
  }
  try {
    info.value = await getRewards()
  } catch (e) {
    error.value = e instanceof RewardsError ? e.message : 'Something went wrong. Please try again.'
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.rw { min-height: 100vh; background: var(--cream, #f5ecd2); color: var(--ink, #14140f); padding: 28px 16px 60px;
  font-family: "Space Grotesk", system-ui, sans-serif; }
.rw-top { max-width: 820px; margin: 0 auto 18px; display: flex; gap: 14px; align-items: center; }
.rw-logo { height: 48px; width: auto; }
.rw-top h1 { font-family: "Bungee", sans-serif; font-size: clamp(22px, 4vw, 32px); margin: 0; }
.rw-top p { margin: 4px 0 0; font-family: "JetBrains Mono", monospace; font-size: 12px; }
.rw-lede { max-width: 820px; margin: 0 auto 18px; font-size: 15px; line-height: 1.5; }
.rw-msg { max-width: 820px; margin: 40px auto; text-align: center; font-family: "JetBrains Mono", monospace; }
.rw-err { color: #c62f24; }
.rw-box { max-width: 820px; margin: 0 auto; border: 3px solid var(--ink, #14140f); background: #fff; padding: 20px; }
.rw-box h2 { margin: 0 0 6px; font-family: "Bungee", sans-serif; font-size: 18px; }
.rw-box p { margin: 0; }
.rw-locked { background: #fff6d6; }
.rw-list { list-style: none; padding: 0; max-width: 820px; margin: 0 auto; display: grid; gap: 16px;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); }
.rw-card { border: 3px solid var(--ink, #14140f); background: #fff; padding: 18px; box-shadow: 4px 4px 0 var(--ink, #14140f);
  display: flex; flex-direction: column; gap: 8px; }
.rw-brand { align-self: flex-start; font-family: "JetBrains Mono", monospace; font-size: 11px; font-weight: 700; letter-spacing: .1em;
  text-transform: uppercase; background: var(--ink, #14140f); color: #ffcc00; padding: 3px 8px; }
.rw-card h2 { margin: 0; font-family: "Bungee", sans-serif; font-size: 17px; line-height: 1.25; }
.rw-desc { margin: 0; font-size: 14px; color: #5a5440; line-height: 1.45; }
.rw-code-row { display: flex; gap: 8px; align-items: center; margin-top: auto; padding-top: 6px; }
.rw-code { flex: 1; min-width: 0; white-space: nowrap; overflow-x: auto; font-family: "JetBrains Mono", monospace; font-size: 16px; font-weight: 700;
  letter-spacing: .06em; border: 2px dashed var(--ink, #14140f); background: #fffbea; padding: 9px 10px; user-select: all; }
.rw-btn { flex: none; border: 3px solid var(--ink, #14140f); background: #e3342f; color: #fff; padding: 8px 14px; cursor: pointer;
  font-family: "Bungee", sans-serif; font-size: 13px; }
.rw-btn:focus-visible, .rw-link:focus-visible { outline: 3px solid #ffcc00; outline-offset: 2px; }
.rw-foot { display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; font-size: 13px; }
.rw-link { color: var(--ink, #14140f); font-weight: 700; }
.rw-ends { font-family: "JetBrains Mono", monospace; font-size: 11.5px; color: #8a4a00; }
.rw-country { max-width: 820px; margin: 0 auto 18px; display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: center; }
.rw-country label { font-family: "JetBrains Mono", monospace; font-size: 12px; font-weight: 700; letter-spacing: .08em;
  text-transform: uppercase; }
.rw-country select { border: 3px solid var(--ink, #14140f); background: #fff; padding: 7px 10px; font: inherit; font-size: 15px;
  min-width: 220px; }
.rw-country select:focus-visible { outline: 3px solid #ffcc00; outline-offset: 2px; }
.rw-country-hint { font-size: 13px; color: #5a5440; }
.rw-deals { max-width: 820px; margin: 28px auto 0; }
.rw-deals h2 { margin: 0 0 4px; font-family: "Bungee", sans-serif; font-size: 18px; }
.rw-deals-lede { margin: 0 0 12px; font-size: 14px; color: #5a5440; }
.rw-deal-list { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr)); }
.rw-deal-list li { border: 2px solid var(--ink, #14140f); background: #fff; padding: 12px 14px; display: flex;
  flex-direction: column; gap: 4px; }
.rw-deal-list a { color: var(--ink, #14140f); font-weight: 700; font-size: 15px; }
.rw-deal-list a:focus-visible { outline: 3px solid #ffcc00; outline-offset: 2px; }
.rw-deal-type { align-self: flex-start; font-family: "JetBrains Mono", monospace; font-size: 10.5px; font-weight: 700;
  letter-spacing: .06em; text-transform: uppercase; background: #fff6d6; border: 1px solid #d9cfb1; padding: 2px 6px; }
.rw-deal-list p { margin: 0; font-size: 13px; color: #5a5440; line-height: 1.4; }
.rw-note { max-width: 820px; margin: 22px auto 0; font-size: 12px; color: #5a5440; }
</style>
