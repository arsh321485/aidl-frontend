<template>
  <div class="av">
    <header class="av-top">
      <img :src="aidlLogo" alt="AIDL" class="av-logo" />
      <div>
        <h1>Your licence avatar</h1>
        <p v-if="info">{{ info.name }} · it goes on your AI Driving Licence</p>
      </div>
    </header>

    <div v-if="loading" class="av-msg">Loading…</div>
    <div v-else-if="error && !info" class="av-msg av-err">{{ error }}</div>

    <template v-else-if="info">
      <section v-if="info.locked && !saved" class="av-box av-done">
        <div v-if="info.config" class="av-preview"><AvatarBuilder :config="info.config" /></div>
        <div>
          <h2>Your avatar is set</h2>
          <p>You've already changed your avatar once, so it can't be changed again.</p>
          <a v-if="info.return_url" class="av-btn av-back" :href="info.return_url" @click="goBack">{{ backLabel }}</a>
          <p v-else class="av-hint">You can close this page now.</p>
        </div>
      </section>

      <section v-else-if="saved" class="av-box av-done">
        <div class="av-preview"><AvatarBuilder :config="saved" /></div>
        <div>
          <h2>✅ Avatar saved</h2>
          <p>{{ message }}</p>
          <p v-if="preparing" class="av-prep" role="status">
            <span class="av-spin" aria-hidden="true"></span>
            <span><b>Preparing your licence…</b> It usually appears in your AIDL class within a minute.</span>
          </p>
          <p v-else-if="licenceReady" class="av-ready" role="status">🪪 <b>Your licence is ready in Google Classroom.</b></p>
          <p v-else-if="slow" class="av-hint">It's taking a little longer than usual. Your licence will appear in your AIDL class shortly.</p>
          <a v-if="info.return_url" class="av-btn av-back" :href="info.return_url" @click="goBack">{{ backLabel }}</a>
          <p v-else class="av-hint">You can close this page now.</p>
          <p v-if="backToGmail" class="av-hint">Opens Gmail: AIDL is in the side panel on the right.</p>
          <p v-if="backToClassroom && !preparing" class="av-hint">Opens Google Classroom: your licence is in Classwork, under “🎓 Your AI Driving Licence”.</p>
          <p v-if="!info.locked" class="av-hint">You can change your avatar once.</p>
          <button v-if="!info.locked" type="button" class="av-btn av-ghost" @click="picking = true">Change it</button>
        </div>
      </section>

      <section v-else class="av-box">
        <h2>Pick the avatar for your licence</h2>
        <p class="av-hint">Choose a ready-made one or build your own.{{ info.return_url ? '' : " Your licence arrives in Slack as soon as it's saved." }}</p>
        <p v-if="info.has_avatar" class="av-hint">You can only change your avatar once. After that, it stays on your licence.</p>
        <p v-if="error" class="av-err-line">{{ error }}</p>
        <button type="button" class="av-btn" :disabled="busy" @click="picking = true">
          {{ busy ? 'Saving…' : 'Choose my avatar →' }}
        </button>
      </section>
    </template>

    <AvatarPickerModal
      v-if="picking"
      confirm-label="Use this avatar"
      @confirm="onPicked"
      @close="picking = false"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import aidlLogo from '../assets/images/aidl-logo-licence.png'
import AvatarBuilder from '../components/AvatarBuilder.vue'
import AvatarPickerModal from '../components/AvatarPickerModal.vue'
import type { AvatarConfig } from '../lib/avatar-parts'
import { AvatarError, avatarPng, getAvatar, hasToken, saveAvatar, saveToken, type AvatarInfo } from '../lib/avatarApi'

const route = useRoute()
const router = useRouter()
const info = ref<AvatarInfo | null>(null)
const loading = ref(true)
const busy = ref(false)
const picking = ref(false)
const error = ref('')
const message = ref('')
const saved = ref<AvatarConfig | null>(null)

// Google Workspace: this page opened in a new tab from the AIDL panel in Gmail, and Gmail is
// still open in the tab before it, so "Back" just closes this tab.
const backToGmail = computed(() => (info.value?.return_url || '').startsWith('https://mail.google.com/'))
// Google Classroom: opened in a new tab from the "Create your licence avatar" item, so the same: close it, or go there.
const backToClassroom = computed(() => (info.value?.return_url || '').startsWith('https://classroom.google.com/'))
const backLabel = computed(() => (backToGmail.value ? 'Continue →'
  : backToClassroom.value ? 'Back to Google Classroom →' : 'Back to AIDL →'))

function goBack(e: MouseEvent) {
  if (!backToGmail.value && !backToClassroom.value) return // Teams: follow the link
  e.preventDefault()
  window.close()
  // A browser only lets a page close a tab that was opened for it; otherwise open Gmail / Classroom here.
  setTimeout(() => { if (!window.closed && info.value?.return_url) window.location.href = info.value.return_url }, 300)
}

// Google Classroom: after the save, the licence is posted to the AIDL class (the server starts that
// at once). Ask every few seconds until it's there, for about 3 minutes.
const preparing = ref(false)
const licenceReady = ref(false)
const slow = ref(false)
let prepTimer: ReturnType<typeof setTimeout> | undefined
function waitForLicence(tries = 0) {
  preparing.value = true
  prepTimer = setTimeout(async () => {
    try {
      const step = (await getAvatar()).classroom_step
      if (step !== 'licence') {
        preparing.value = false
        licenceReady.value = true
        return
      }
    } catch { /* try again */ }
    if (tries >= 45) {
      preparing.value = false
      slow.value = true
      return
    }
    waitForLicence(tries + 1)
  }, 4000)
}
onBeforeUnmount(() => clearTimeout(prepTimer))

async function onPicked(avatar: AvatarConfig & { name?: string }) {
  picking.value = false
  busy.value = true
  error.value = ''
  const { name: _preset, ...cfg } = avatar
  try {
    const r = await saveAvatar(await avatarPng(cfg), cfg)
    saved.value = cfg
    message.value = r.message
    if (info.value) info.value.locked = !!r.locked
    clearTimeout(prepTimer)
    licenceReady.value = slow.value = false
    if (r.classroom_step === 'licence') waitForLicence()
  } catch (e) {
    error.value = e instanceof AvatarError ? e.message : 'Something went wrong. Please try again.'
  } finally {
    busy.value = false
  }
}

onMounted(async () => {
  const token = typeof route.query.token === 'string' ? route.query.token : ''
  if (token) {
    saveToken(token)
    router.replace({ path: '/avatar', query: {} }) // keep the token out of the address bar
  }
  if (route.query.error || !hasToken()) {
    error.value = 'This link has expired. Open “Create my avatar” again.'
    loading.value = false
    return
  }
  try {
    info.value = await getAvatar()
    picking.value = !info.value.has_avatar
  } catch (e) {
    error.value = e instanceof AvatarError ? e.message : 'Something went wrong. Please try again.'
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.av { min-height: 100vh; background: var(--cream, #f5ecd2); color: var(--ink, #14140f); padding: 28px 16px 60px; }
.av-top { max-width: 720px; margin: 0 auto 22px; display: flex; gap: 14px; align-items: center; }
.av-logo { height: 48px; width: auto; }
.av-top h1 { font-family: "Bungee", sans-serif; font-size: clamp(20px, 4vw, 30px); margin: 0; }
.av-top p { margin: 4px 0 0; font-family: "JetBrains Mono", monospace; font-size: 12px; }
.av-msg { max-width: 720px; margin: 40px auto; text-align: center; font-family: "JetBrains Mono", monospace; }
.av-err { color: #c62f24; }
.av-box { max-width: 720px; margin: 0 auto; border: 3px solid var(--ink, #14140f); background: #fff; padding: 20px; }
.av-box h2 { margin: 0 0 6px; font-family: "Bungee", sans-serif; font-size: 18px; }
.av-hint { font-size: 13px; color: #5a5440; margin: 4px 0 14px; }
.av-prep { display: flex; gap: 10px; align-items: center; margin: 6px 0 14px; padding: 10px 12px; background: #fff8d6; border: 2px dashed #d9b400; font-size: 14px; }
.av-spin { flex: none; width: 18px; height: 18px; border: 3px solid #d9c27a; border-top-color: var(--ink, #14140f); border-radius: 50%; animation: av-spin .8s linear infinite; }
@keyframes av-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .av-spin { animation: none; } }
.av-ready { margin: 6px 0 14px; padding: 10px 12px; background: #d6f5e0; border: 2px solid #2ec866; font-size: 14px; }
.av-err-line { color: #c62f24; font-size: 14px; }
.av-done { display: flex; gap: 20px; align-items: center; flex-wrap: wrap; background: #e6f7ec; }
.av-preview { width: 150px; height: 165px; border: 3px solid var(--ink, #14140f); border-radius: 10px; overflow: hidden; flex: none; }
.av-btn { border: 3px solid var(--ink, #14140f); background: #e3342f; color: #fff; padding: 12px 22px; cursor: pointer;
  font-family: "Bungee", sans-serif; font-size: 14px; }
.av-btn:disabled { opacity: 0.6; cursor: wait; }
.av-back { display: inline-block; margin: 0 8px 10px 0; text-decoration: none; }
.av-ghost { background: #fff; color: var(--ink, #14140f); padding: 8px 14px; font-size: 12px; }
</style>
