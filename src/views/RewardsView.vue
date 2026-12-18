<template>
  <div class="rw">
    <header class="rw-bar">
      <div class="rw-bar-in">
        <a class="rw-brand" href="/" aria-label="AI Driving Licence home">
          <img :src="aidlLogo" alt="" class="rw-logo" />
          <span class="rw-brand-text">AI DRIVING<br />LICENCE<small>LICENCE HOLDER PERKS</small></span>
        </a>
        <span class="rw-spacer"></span>
        <span v-if="info?.licence_number" class="rw-chip">
          <span class="rw-dot" :class="{ off: !active }"></span>
          {{ info.licence_number }} · {{ active ? 'Valid' : 'Not valid' }}
        </span>
      </div>
    </header>

    <main class="rw-main">
      <div v-if="loading" class="rw-state">Loading your rewards…</div>

      <section v-else-if="error" class="rw-gate">
        <div class="rw-gate-head"><span>REWARDS</span></div>
        <b>We couldn't open your rewards</b>
        <p>{{ error }}</p>
      </section>

      <section v-else-if="info && !active" class="rw-gate">
        <div class="rw-gate-head"><span>🔒 REWARDS ARE LOCKED</span></div>
        <b>Hi {{ info.name }}</b>
        <p>{{ info.message }}</p>
      </section>

      <template v-else-if="info">
        <div class="rw-head">
          <div>
            <h1>🎁 Your rewards</h1>
            <p>
              Hi {{ info.name }}. Thanks for driving AI safely: copy a code and use it on the shop's site.
              <template v-if="info.country_name"><br />Codes for shops in <b>{{ info.country_name }}</b></template>
              <template v-if="validUntil"> · Licence valid until {{ validUntil }}</template>
            </p>
          </div>
          <div class="rw-stats">
            <div class="rw-stat"><b>{{ info.offers.length }}</b><span>codes</span></div>
            <div class="rw-stat"><b>{{ shopCount }}</b><span>shops</span></div>
            <div class="rw-stat"><b>{{ endingSoon }}</b><span>end within 7 days</span></div>
          </div>
        </div>

        <div v-if="info.offers.length" class="rw-tools">
          <label class="rw-sr" for="rw-q">Search shops and offers</label>
          <input id="rw-q" v-model="query" class="rw-search" type="search"
            placeholder="Search a shop or offer, e.g. electronics, 10%" />
          <label class="rw-sr" for="rw-sort">Sort</label>
          <select id="rw-sort" v-model="sort" class="rw-sel">
            <option value="soon">Ending soonest</option>
            <option value="shop">Shop A–Z</option>
          </select>
        </div>

        <div v-if="!info.offers.length" class="rw-empty">
          <b>No codes for {{ info.country_name || 'your country' }} yet</b>
          <p>New codes are added from time to time. Check back soon<template v-if="info.deal_sites?.length">, and find
            more deals on the sites below</template>.</p>
        </div>
        <div v-else-if="!list.length" class="rw-empty">
          <b>No codes match</b>
          <p>Try another search word.</p>
        </div>

        <p v-if="list.length" class="rw-count">Showing {{ Math.min(shown, list.length) }} of {{ list.length }} codes</p>
        <div class="rw-grid" aria-live="polite">
          <article v-for="o in list.slice(0, shown)" :key="o.id" class="rw-card">
            <div class="rw-card-top">
              <div class="rw-shop">
                <a v-if="o.link" :href="o.link" target="_blank" rel="noopener noreferrer">{{ o.brand }}</a>
                <template v-else>{{ o.brand }}</template>
              </div>
              <span class="rw-b rw-b-type">Code</span>
            </div>
            <div class="rw-disc">{{ o.title }}</div>
            <p v-if="o.description" class="rw-desc">{{ o.description }}</p>
            <div v-if="o.ends_at" class="rw-badges">
              <span v-if="daysLeft(o.ends_at) === 0" class="rw-b rw-b-today">Ends today</span>
              <span v-else-if="daysLeft(o.ends_at) <= 7" class="rw-b rw-b-soon">
                Ends in {{ daysLeft(o.ends_at) }} day{{ daysLeft(o.ends_at) === 1 ? '' : 's' }}</span>
              <span v-else class="rw-b rw-b-type">Ends {{ day(o.ends_at) }}</span>
            </div>
            <div class="rw-code-row">
              <code class="rw-code" :data-id="o.id">{{ o.code }}</code>
              <button type="button" class="rw-copy" :class="{ done: copied === o.id }"
                :aria-label="`Copy code ${o.code} for ${o.brand}`" @click="copy(o)">
                {{ copied === o.id ? 'Copied ✓' : 'Copy' }}</button>
            </div>
            <a v-if="o.link" class="rw-go" :href="o.link" target="_blank" rel="noopener noreferrer">Use it on {{ o.brand }} →</a>
          </article>
        </div>
        <div v-if="shown < list.length" class="rw-more">
          <button type="button" class="rw-btn" @click="shown += PAGE">Show more</button>
        </div>

        <section v-if="info.deal_sites?.length" class="rw-deals">
          <h2>More ways to save<template v-if="info.country_name"> in {{ info.country_name }}</template></h2>
          <p>Free coupon and deal websites<template v-if="info.country_name"> for {{ info.country_name }}, then sites
            that work everywhere</template>.</p>
          <div class="rw-grid">
            <article v-for="d in info.deal_sites" :key="d.name" class="rw-card rw-deal">
              <div class="rw-card-top">
                <div class="rw-shop">{{ d.name }}</div>
                <span class="rw-b rw-b-type">{{ d.type }}</span>
              </div>
              <p class="rw-desc">{{ d.note }}</p>
              <a class="rw-btn rw-btn-go" :href="d.link" target="_blank" rel="noopener noreferrer">Visit {{ d.name }} →</a>
            </article>
          </div>
        </section>
      </template>
    </main>
    <footer class="rw-foot">Codes and deals come from AIDL's partners and other websites and can change or end without
      notice. Each shop's own terms apply: always check them at checkout.</footer>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import aidlLogo from '../assets/images/aidl-logo-licence.png'
import { EXPIRED_LINK, RewardsError, getRewards, hasToken, saveToken, type RewardOffer, type RewardsInfo } from '../lib/rewardsApi'

const PAGE = 24
const route = useRoute()
const router = useRouter()
const info = ref<RewardsInfo | null>(null)
const loading = ref(true)
const error = ref('')
const copied = ref('')
const query = ref('')
const sort = ref<'soon' | 'shop'>('soon')
const shown = ref(PAGE)

const active = computed(() => info.value?.licence_status === 'ACTIVE')
const day = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
const validUntil = computed(() => (info.value?.expires_at ? day(info.value.expires_at) : ''))
const daysLeft = (iso: string) => Math.max(0, Math.floor((new Date(iso).getTime() - Date.now()) / 864e5))
const shopCount = computed(() => new Set(info.value?.offers.map((o) => o.brand)).size)
const endingSoon = computed(() => info.value?.offers.filter((o) => o.ends_at && daysLeft(o.ends_at) <= 7).length || 0)

const list = computed(() => {
  const q = query.value.trim().toLowerCase()
  const offers = (info.value?.offers || []).filter((o) =>
    !q || `${o.brand} ${o.title} ${o.description} ${o.code}`.toLowerCase().includes(q))
  if (sort.value === 'shop') return [...offers].sort((a, b) => a.brand.localeCompare(b.brand, undefined, { sensitivity: 'base' }))
  return [...offers].sort((a, b) => (a.ends_at || '9999').localeCompare(b.ends_at || '9999') || a.brand.localeCompare(b.brand))
})
watch([query, sort], () => { shown.value = PAGE })

async function copy(o: RewardOffer) {
  try {
    await navigator.clipboard.writeText(o.code)
  } catch (e) {
    // Older browsers / no clipboard permission: select the code so people can copy it themselves.
    const el = document.querySelector<HTMLElement>(`.rw-code[data-id="${CSS.escape(o.id)}"]`)
    if (el) window.getSelection()?.selectAllChildren(el)
    return
  }
  copied.value = o.id
  setTimeout(() => { if (copied.value === o.id) copied.value = '' }, 1800)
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
.rw { --ink: #14140f; --asphalt-3: #3a382c; --cream: #f5ecd2; --line: #d8c98f; --line-white: #f6f1de; --muted: #6a624a;
  --yellow: #ffcc00; --red: #e23a2e; --green: #2ec866; --sky: #6fb3e0;
  min-height: 100vh; background: var(--cream); color: var(--ink); font-family: "Space Grotesk", system-ui, sans-serif;
  line-height: 1.45; }
.rw-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }

/* top bar */
.rw-bar { background: var(--ink); color: var(--cream); border-bottom: 6px solid var(--yellow); }
.rw-bar-in { max-width: 1180px; margin: 0 auto; padding: 14px 20px; display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
.rw-brand { display: flex; align-items: center; gap: 12px; text-decoration: none; color: inherit; }
.rw-logo { width: 44px; height: 44px; border-radius: 50%; border: 3px solid var(--ink); background: var(--yellow);
  box-shadow: 3px 3px 0 var(--asphalt-3); object-fit: contain; }
.rw-brand-text { font-family: "Bungee", sans-serif; font-size: 16px; line-height: 1.05; }
.rw-brand-text small { display: block; font-size: 10px; letter-spacing: .08em; color: var(--yellow); }
.rw-spacer { flex: 1; }
.rw-chip { display: inline-flex; align-items: center; gap: 8px; border: 2px solid var(--line-white); border-radius: 999px;
  padding: 5px 12px; font-size: 13px; font-weight: 600; font-family: "JetBrains Mono", monospace; }
.rw-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--green); }
.rw-dot.off { background: var(--red); }

.rw-main { max-width: 1180px; margin: 0 auto; padding: 28px 20px 40px; }
.rw-state { text-align: center; padding: 60px 0; font-family: "JetBrains Mono", monospace; }

/* locked / error card */
.rw-gate { max-width: 560px; margin: 24px auto; background: linear-gradient(135deg, #fff6d6 0%, #ffe27a 60%, #ffcc00 100%);
  border: 3px solid var(--ink); border-radius: 18px; padding: 22px; box-shadow: 6px 6px 0 var(--ink); }
.rw-gate-head { font-family: "Bungee", sans-serif; font-size: 13px; border-bottom: 2px dashed var(--ink); padding-bottom: 10px;
  margin-bottom: 14px; }
.rw-gate b { display: block; font-size: 18px; }
.rw-gate p { margin: 6px 0 0; }

/* heading + stats */
.rw-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; margin-bottom: 16px; }
.rw-head h1 { font-family: "Bungee", sans-serif; font-size: clamp(24px, 3.4vw, 34px); margin: 0; }
.rw-head p { margin: 4px 0 0; color: var(--muted); max-width: 640px; }
.rw-head p b { color: var(--ink); }
.rw-stats { display: flex; gap: 10px; flex-wrap: wrap; }
.rw-stat { background: #fff; border: 2px solid var(--ink); border-radius: 10px; padding: 6px 12px; text-align: center; min-width: 92px; }
.rw-stat b { display: block; font-family: "Bungee", sans-serif; font-size: 20px; }
.rw-stat span { font-size: 12px; color: var(--muted); }

/* search + sort */
.rw-tools { position: sticky; top: 0; z-index: 5; background: var(--cream); padding: 12px 0; border-bottom: 2px dashed var(--line);
  margin-bottom: 14px; display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
.rw-search { flex: 1 1 260px; padding: 10px 14px; border: 3px solid var(--ink); border-radius: 10px; background: #fff; font: inherit; }
.rw-sel { padding: 9px 12px; border: 3px solid var(--ink); border-radius: 10px; background: #fff; font: inherit; font-weight: 600; }
.rw-search:focus-visible, .rw-sel:focus-visible { outline: 3px solid var(--sky); outline-offset: 2px; }
.rw-count { margin: 0 0 10px; font-size: 13px; color: var(--muted); }

/* cards */
.rw-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 16px; }
.rw-card { background: #fff; border: 3px solid var(--ink); border-radius: 14px; padding: 14px; display: flex; flex-direction: column;
  gap: 8px; box-shadow: 4px 4px 0 var(--ink); }
.rw-card-top { display: flex; justify-content: space-between; gap: 8px; align-items: flex-start; }
.rw-shop { font-weight: 700; font-size: 15px; }
.rw-shop a { color: inherit; text-decoration: none; border-bottom: 2px solid var(--yellow); }
.rw-disc { font-family: "Bungee", sans-serif; font-size: 20px; line-height: 1.1; }
.rw-desc { margin: 0; font-size: 14px; color: #3d3a2c; white-space: pre-line; }
.rw-badges { display: flex; gap: 6px; flex-wrap: wrap; }
.rw-b { font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px; border: 2px solid var(--ink); white-space: nowrap; }
.rw-b-type { background: var(--line-white); }
.rw-b-soon { background: #ffe1b3; }
.rw-b-today { background: #fde0dd; border-color: var(--red); }
.rw-code-row { display: flex; gap: 8px; align-items: stretch; margin-top: auto; }
.rw-code { flex: 1; min-width: 0; font-family: "JetBrains Mono", monospace; font-weight: 700; font-size: 16px; border: 2px dashed var(--ink);
  border-radius: 8px; padding: 8px 10px; background: #fffbe8; overflow-wrap: anywhere; user-select: all; }
.rw-copy { border: 2px solid var(--ink); background: var(--yellow); border-radius: 8px; font: inherit; font-weight: 700; padding: 0 14px;
  cursor: pointer; }
.rw-copy.done { background: var(--green); }
.rw-go { font-size: 13px; font-weight: 700; color: var(--ink); }
.rw-copy:focus-visible, .rw-go:focus-visible, .rw-shop a:focus-visible, .rw-btn:focus-visible { outline: 3px solid var(--sky); outline-offset: 2px; }

.rw-btn { display: inline-block; border: 3px solid var(--ink); background: var(--yellow); color: var(--ink); font: inherit; font-weight: 700;
  padding: 10px 18px; border-radius: 10px; cursor: pointer; box-shadow: 3px 3px 0 var(--ink); text-decoration: none;
  transition: transform .08s, box-shadow .08s; }
.rw-btn:hover { transform: translate(-1px, -1px); box-shadow: 4px 4px 0 var(--ink); }
.rw-btn:active { transform: translate(2px, 2px); box-shadow: 1px 1px 0 var(--ink); }
.rw-btn-go { margin-top: auto; text-align: center; padding: 8px 12px; font-size: 14px; }
.rw-more { display: flex; justify-content: center; margin-top: 22px; }
.rw-empty { text-align: center; padding: 36px 10px; border: 3px dashed var(--line); border-radius: 14px; }
.rw-empty p { margin: 6px 0 0; color: var(--muted); }

/* deal sites */
.rw-deals { margin-top: 36px; }
.rw-deals h2 { font-family: "Bungee", sans-serif; font-size: 22px; margin: 0; }
.rw-deals > p { margin: 4px 0 14px; color: var(--muted); }
.rw-deal { box-shadow: 3px 3px 0 var(--ink); }

.rw-foot { max-width: 1180px; margin: 0 auto; padding: 0 20px 40px; font-size: 12px; color: var(--muted); }
</style>
