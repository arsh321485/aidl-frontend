<template>
<!-- "Sign up ▾" (design: AIDL-new-content/aidl-signup.html): one menu, every
     platform. Platforms come from lib/platforms.ts; picking one emits `pick`
     and the page starts that platform's sign-up. `align` places the panel
     under the button (left / right / center); `up` opens it above. -->
<div ref="rootEl" class="su" :class="[`su-${align}`, { 'su-up': up }]" @keydown.esc="close(true)">
  <button
    ref="btnEl"
    type="button"
    class="lp-btn lp-y su-btn"
    aria-haspopup="true"
    :aria-expanded="open"
    :aria-controls="panelId"
    @click.stop="toggle"
  >{{ ct('Sign up') }} <span class="su-car" aria-hidden="true">▼</span></button>

  <div v-if="open" :id="panelId" ref="panelEl" class="su-panel" role="dialog" :aria-label="ct('Sign up with')" :dir="shown === 'ar' ? 'rtl' : undefined" @click.stop>
    <p class="su-hd">{{ ct('Sign up with') }}</p>
    <p class="su-sub">{{ ct('Pick where your team works. Admins are always free.') }}</p>
    <template v-for="g in groups" :key="g.id">
      <p class="su-g">{{ ct(g.label.toUpperCase()) }}</p>
      <ul class="su-list">
        <li v-for="p in g.items" :key="p.id">
          <button type="button" class="su-item" :disabled="p.soon" @click="choose(p.id)">
            <span class="su-ic" v-html="p.icon"></span>
            <span><b>{{ p.name }}</b><small>{{ p.soon ? ct('Coming soon') : ct(note(p.id) || `Sign up with ${p.short}`) }}</small></span><i class="su-go" aria-hidden="true">→</i>
          </button>
        </li>
      </ul>
    </template>
    <div class="su-ft"><span>{{ ct('Not sure which?') }}</span><RouterLink :to="{ path: '/home', hash: '#pricing' }">{{ ct('Compare plans →') }}</RouterLink></div>
  </div>
</div>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import '../assets/lp.css'
import { ct } from '../site/chrome'
import { shown } from '../site/lang'
import { PLATFORM_GROUPS, SITE_PLATFORMS, type PlatformId } from '../lib/platforms'
import { googleWorkspaceSignedIn } from '../lib/googleWorkspaceAuth'
import type { SignupKind } from '../lib/orgKind'

// `kind`: who the page is for, when it is one of them. A school's Google sign-up opens Google Classroom.
const props = withDefaults(defineProps<{ align?: 'left' | 'right' | 'center'; up?: boolean; kind?: SignupKind }>(), { align: 'left', up: false })
const emit = defineEmits<{ pick: [id: PlatformId] }>()

const NOTES: Partial<Record<PlatformId, string>> = {
  slack: 'Add AIDL to your workspace',
  teams: 'Add AIDL to your organisation',
  // Google's sign-in branding: next to the Google "G", say "Sign up with Google".
  gworkspace: 'Sign up with Google',
  gclassroom: 'Add AIDL to your school’s Classroom',
}
// Someone who already has an AIDL account for Google Workspace signs in (same button, same Google step).
const gwSignedIn = ref(false)
const note = (id: PlatformId) => {
  return id === 'gworkspace' && gwSignedIn.value ? 'Sign in with Google' : NOTES[id]
}
const groups = PLATFORM_GROUPS
  .map((g) => ({ ...g, items: SITE_PLATFORMS.filter((p) => p.group === g.id) }))
  .filter((g) => g.items.length)

let seq = 0
const panelId = `su-panel-${++seq}-${Math.random().toString(36).slice(2, 7)}`
const open = ref(false)
const rootEl = ref<HTMLElement | null>(null)
const btnEl = ref<HTMLButtonElement | null>(null)
const panelEl = ref<HTMLElement | null>(null)

async function toggle() {
  const opening = !open.value
  if (opening) document.dispatchEvent(new CustomEvent('su-open', { detail: panelId })) // one menu open at a time
  open.value = opening
  if (opening) {
    await nextTick()
    panelEl.value?.querySelector<HTMLButtonElement>('.su-item:not(:disabled)')?.focus()
  }
}
function close(refocus = false) {
  if (!open.value) return
  open.value = false
  if (refocus) btnEl.value?.focus()
}
function choose(id: PlatformId) {
  close()
  emit('pick', id)
}

function onDocClick(e: Event) {
  if (open.value && rootEl.value && !rootEl.value.contains(e.target as Node)) close()
}
function onOtherOpen(e: Event) {
  if ((e as CustomEvent).detail !== panelId) close()
}
onMounted(() => {
  if (SITE_PLATFORMS.some(p => p.id === 'gworkspace')) googleWorkspaceSignedIn().then(v => { gwSignedIn.value = v })
  document.addEventListener('click', onDocClick)
  document.addEventListener('su-open', onOtherOpen)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('su-open', onOtherOpen)
})
</script>

<style scoped>
.su{position:relative;display:inline-block}
.su-btn{cursor:pointer}
.su-car{display:inline-block;font-size:.7em;transition:transform .15s}
.su-btn[aria-expanded="true"] .su-car{transform:rotate(180deg)}
.su-panel{position:absolute;top:calc(100% + 14px);left:0;z-index:80;width:330px;max-width:calc(100vw - 32px);background:#f6f0dc;color:#14140f;border:4px solid #14140f;border-radius:16px;box-shadow:10px 10px 0 #ffd21f;padding:18px;text-align:start;animation:su-in .22s cubic-bezier(.2,.9,.3,1.2)}
@keyframes su-in{from{opacity:0;transform:translateY(-8px)}}
.su-right .su-panel{left:auto;right:0}
.su-center .su-panel{left:50%;right:auto;transform:translateX(-50%);animation:none}
.su-up .su-panel{top:auto;bottom:calc(100% + 14px)}
.su-hd{font-family:"Bungee",sans-serif;font-size:20px;line-height:1.2;margin:0 0 4px}
.su-sub{font-size:13px;color:#4d4736;margin:0 0 12px;line-height:1.4}
.su-g{font:700 10px "JetBrains Mono",monospace;letter-spacing:.12em;color:#6b6553;margin:12px 0 4px}
.su-list{list-style:none;margin:0;padding:0;display:grid;gap:2px}
.su-item{display:flex;width:100%;align-items:center;gap:12px;padding:9px 10px;border:0;border-radius:10px;color:#14140f;font:inherit;font-size:14px;line-height:1.25;background:transparent;text-align:start;cursor:pointer}
.su-item:hover:not(:disabled),.su-item:focus-visible{background:#ffd21f}
.su-item:focus-visible{outline:3px solid #14140f;outline-offset:-3px}
.su-item:disabled{opacity:.55;cursor:not-allowed}
.su-item b{display:block;font-size:15px}
.su-item small{display:block;font-size:12.5px;color:#4d4736}
.su-ic{flex:0 0 30px;height:30px;display:grid;place-items:center}
.su-ic :deep(svg){width:28px;height:28px}
.su-go{margin-inline-start:auto;font-style:normal;font-weight:700;opacity:0;transform:translateX(-6px);transition:opacity .15s,transform .15s}
.su-item:hover:not(:disabled) .su-go,.su-item:focus-visible .su-go{opacity:1;transform:none}
[dir="rtl"] .su-go{scale:-1 1}
.su-ft{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px 12px;margin-top:12px;padding-top:12px;border-top:2px dashed #14140f;font-size:13px;color:#4d4736}
.su-ft a{color:#14140f;font-weight:700}
.su-ft a:hover{color:#b8321f}
@media(prefers-reduced-motion:reduce){.su-panel{animation:none}}
</style>
