<template>
<!-- Language of the design pages (src/site): the choice is kept in this browser. -->
<div ref="rootEl" class="lg" @keydown.esc="close(true)">
  <button ref="btnEl" type="button" class="lg-btn" aria-haspopup="true" :aria-expanded="open" :aria-label="`${ct('Language')}: ${now.name}`" @click.stop="toggle">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9.5" /><path d="M2.5 12h19M12 2.5c3 3 4 6 4 9.5s-1 6.5-4 9.5c-3-3-4-6-4-9.5s1-6.5 4-9.5" /></svg>
    <span>{{ now.short }}</span><span class="lg-car" aria-hidden="true">▾</span>
  </button>
  <ul v-if="open" class="lg-list">
    <li v-for="l in LANGS" :key="l.id"><button type="button" :lang="l.id" :aria-pressed="l.id === shown" @click="pick(l.id)"><span>{{ l.name }}</span><small aria-hidden="true">{{ l.short }}</small></button></li>
  </ul>
</div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { LANGS, pickLang, shown, type LangId } from '../site/lang'
import { ct } from '../site/chrome'

const open = ref(false)
const rootEl = ref<HTMLElement | null>(null)
const btnEl = ref<HTMLButtonElement | null>(null)
const now = computed(() => LANGS.find((l) => l.id === shown.value) ?? LANGS[0])

function toggle() {
  open.value = !open.value
  if (open.value) document.dispatchEvent(new CustomEvent('su-open', { detail: 'lang' })) // closes the Sign up menu
}
function close(refocus = false) {
  if (!open.value) return
  open.value = false
  if (refocus) btnEl.value?.focus()
}
function pick(id: LangId) {
  pickLang(id)
  close(true)
}
function onDocClick(e: Event) {
  if (open.value && !rootEl.value?.contains(e.target as Node)) close()
}
function onOtherOpen(e: Event) {
  if ((e as CustomEvent).detail !== 'lang') close()
}
onMounted(() => {
  document.addEventListener('click', onDocClick)
  document.addEventListener('su-open', onOtherOpen)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('su-open', onOtherOpen)
})
</script>

<style scoped>
.lg{position:relative;flex:0 0 auto}
.lg-btn{display:inline-flex;align-items:center;gap:7px;min-height:40px;padding:7px 12px;background:transparent;color:#f6f0dc;border:2px solid #f6f0dc;border-radius:999px;font:700 14px "Space Grotesk",system-ui,sans-serif;cursor:pointer;white-space:nowrap}
.lg-btn:hover,.lg-btn[aria-expanded="true"]{background:#ffd21f;border-color:#ffd21f;color:#14140f}
.lg-btn:focus-visible,.lg-list button:focus-visible{outline:3px solid #ffd21f;outline-offset:2px}
.lg-car{transition:transform .15s}
.lg-btn[aria-expanded="true"] .lg-car{transform:rotate(180deg)}
.lg-list{position:absolute;top:calc(100% + 10px);inset-inline-end:0;z-index:125;min-width:180px;margin:0;padding:8px;list-style:none;background:#14140f;border:3px solid #ffd21f;border-radius:12px;box-shadow:6px 6px 0 #e5402b}
.lg-list button{display:flex;width:100%;justify-content:space-between;align-items:center;gap:14px;padding:10px 12px;border:0;border-radius:8px;background:transparent;color:#f6f0dc;font:600 15px "Space Grotesk",system-ui,sans-serif;text-align:start;cursor:pointer}
.lg-list button:hover{background:#3a3a30}
.lg-list button[aria-pressed="true"]{background:#ffd21f;color:#14140f}
.lg-list small{font:700 12px "JetBrains Mono",monospace;opacity:.75}
@media(max-width:480px){.lg-btn{gap:5px;padding:6px 9px;font-size:13px}.lg-btn svg{display:none}}
</style>
