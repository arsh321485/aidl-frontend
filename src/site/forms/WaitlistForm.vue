<template>
<!-- "Not a company? Join the waitlist" (individuals) -->
<form class="wl" novalidate :dir="dir" @submit.prevent="submit">
  <p v-if="state === 'done'" class="wl-ok" role="status">{{ t(DONE) }}</p>
  <template v-else>
    <label for="wl-email" class="wl-l">{{ t('NOT A COMPANY? JOIN THE WAITLIST') }}</label>
    <span class="wl-box">
      <input id="wl-email" v-model="email" type="email" autocomplete="email" maxlength="200" :placeholder="t('you@email.com')" :disabled="state === 'sending'" :aria-invalid="!!msg || undefined">
      <button type="submit" :disabled="state === 'sending'">{{ state === 'sending' ? t('Sending…') : t('Join') }}</button>
    </span>
    <p v-if="msg" class="wl-err" role="alert">{{ t(msg) }}</p>
  </template>
</form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { joinWaitlist } from '../../lib/waitlistApi'

defineProps<{ t: (s: string) => string; dir?: string }>()
const DONE = 'You’re on the list — we’ll email you when personal licenses open.'
const email = ref('')
const state = ref<'idle' | 'sending' | 'done'>('idle')
const msg = ref('')

async function submit() {
  if (state.value !== 'idle') return
  const v = email.value.trim()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { msg.value = 'Please enter a valid email address.'; return }
  msg.value = ''
  state.value = 'sending'
  try {
    await joinWaitlist(v)
    state.value = 'done'
  } catch (e) {
    state.value = 'idle'
    msg.value = e instanceof Error ? e.message : 'Could not join the waitlist. Please try again later.'
  }
}
</script>

<style scoped>
.wl{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;margin-top:22px;padding-top:18px;border-top:3px dashed #14140f}
.wl.wl *{box-sizing:border-box}
.wl-l{font:700 12px "JetBrains Mono",monospace;letter-spacing:.12em}
.wl-box{display:flex;max-width:100%;border:3px solid #14140f;border-radius:999px;background:#fff;overflow:hidden}
.wl-box:focus-within{outline:3px solid #2c6fd1;outline-offset:2px}
.wl-box input{flex:1;min-width:0;width:210px;padding:10px 16px;border:0;background:transparent;color:#14140f;font:500 14px "Space Grotesk",system-ui,sans-serif;outline:none}
.wl-box input::placeholder{color:#6f6857}
.wl-box button{padding:10px 18px;border:0;border-inline-start:3px solid #14140f;background:#e5402b;color:#fff;font:400 15px Bungee,sans-serif;cursor:pointer}
.wl-box button:disabled{opacity:.6;cursor:default}
.wl-err{flex-basis:100%;margin:0;font-size:14px;font-weight:700;color:#8f1f12}
.wl-ok{margin:0;font-size:16px;font-weight:700}
</style>
