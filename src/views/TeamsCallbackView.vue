<template>
  <div class="teams-callback">
    <img :src="aidlLogo" alt="AIDL" class="teams-callback__logo" />
    <AvatarPickerModal
      v-if="pickAvatar"
      confirm-label="Confirm & continue →"
      @confirm="onAvatarPicked"
      @close="continueToWorkspace"
    />
    <template v-if="slackUrl">
      <h1 class="teams-callback__title">You're signed in with Slack</h1>
      <p class="teams-callback__text">Your AIDL Admin Center is ready in Slack.</p>
      <button type="button" class="teams-callback__btn" @click="openSlack">Open Slack</button>
      <button type="button" class="teams-callback__link" @click="router.replace('/home')">Continue to AIDL</button>
    </template>
    <template v-else-if="googleChatUrl">
      <h1 class="teams-callback__title">You're signed in with Google Chat</h1>
      <p class="teams-callback__text">Your AIDL Admin Center is ready in Google Chat.</p>
      <button type="button" class="teams-callback__btn" @click="openGoogleChat">Open Google Chat</button>
      <button type="button" class="teams-callback__link" @click="router.replace('/home')">Continue to AIDL</button>
    </template>
    <template v-else-if="adminCenterUrl">
      <h1 class="teams-callback__title">You're signed in with Google Classroom</h1>
      <p class="teams-callback__text">Your AIDL Admin Center is ready: choose classes, approve cards and start the programme.</p>
      <button type="button" class="teams-callback__btn" @click="openAdminCenter">Open Admin Center</button>
      <button type="button" class="teams-callback__link" @click="router.replace('/home')">Continue to AIDL</button>
    </template>
    <template v-else>
      <div class="teams-callback__spinner" aria-hidden="true"></div>
      <p class="teams-callback__text">{{ statusText }}</p>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import aidlLogo from '../assets/images/aidl-logo-licence.png'
import { notifyError } from '../lib/notify.js'
import { consumeTeamsAuthCallback, getCurrentTeamsUser } from '../lib/msTeamsAuth'
import { googleChatErrorMessage } from '../lib/googleChatAuth'
import { isAdminCenterUrl } from '../lib/googleClassroomAuth'
import AvatarPickerModal from '../components/AvatarPickerModal.vue'
import type { AvatarConfig } from '../lib/avatar-parts'
import { avatarPng, saveAvatar, saveToken } from '../lib/avatarApi'

const router = useRouter()
// Slack sign-in lands here too (backend adds mode=slack); it carries the
// same token params, minus the Teams-specific ones.
// Google Chat (mode=google_chat) and Google Classroom (mode=google_classroom)
// land here the same way.
const mode = new URLSearchParams(window.location.search).get('mode')
const isSlack = mode === 'slack'
const isGoogleChat = mode === 'google_chat'
const providerName = isSlack ? 'Slack' : isGoogleChat ? 'Google Chat'
  : mode === 'google_classroom' ? 'Google Classroom' : 'Microsoft Teams'
const failTitle = `${isSlack ? 'Slack' : isGoogleChat ? 'Google Chat'
  : mode === 'google_classroom' ? 'Google Classroom' : 'Teams'} Sign-In Failed`
const statusText = ref(`Finishing ${providerName} sign-in…`)
// Set when the browser blocked the automatic new tab — the page then shows
// an "Open Slack" button, since a tab opened from a click is never blocked.
const slackUrl = ref('')
const googleChatUrl = ref('')
const adminCenterUrl = ref('')

// Returns false when the popup blocker stopped the tab. ('noopener' is not
// passed to window.open because it makes window.open always return null.)
function openInNewTab(url: string): boolean {
  const tab = window.open(url, '_blank')
  if (!tab) return false
  tab.opener = null
  return true
}

// AI-C-005: organization admins get an avatar too. It's picked here, after
// Slack / Teams sign-in, and saved like an individual's (aidl-avatars, keyed
// by email). Opening the workspace from that click also means the browser
// never blocks the new tab.
const pickAvatar = ref(false)
let avatarEmail = ''
let workspace: { kind: 'slack' | 'teams' | 'gchat' | 'gclassroom'; url: string } | null = null

function hasAvatar(email: string): boolean {
  try {
    return !!JSON.parse(localStorage.getItem('aidl-avatars') || '{}')[email.trim().toLowerCase()]
  } catch (e) {
    return false
  }
}

function onAvatarPicked(avatar: AvatarConfig) {
  try {
    const all = JSON.parse(localStorage.getItem('aidl-avatars') || '{}')
    all[avatarEmail.trim().toLowerCase()] = avatar
    localStorage.setItem('aidl-avatars', JSON.stringify(all))
  } catch (e) {}
  continueToWorkspace()
}

// Google Classroom admin: go straight on in this tab (a new tab can be popup-blocked,
// which showed an extra "You're signed in" screen). The AIDL sign-in is already saved.
async function goToGoogleClassroom(url: string) {
  if (classroom.avatarToken) {
    statusText.value = 'Opening Google Classroom…'
    // Never keep the admin waiting on a slow save: it's tried again at the next sign-in.
    await Promise.race([keepClassroomAvatar(), new Promise((done) => setTimeout(done, 8000))])
  }
  window.location.assign(url)
}

// Google Classroom admins are asked for an avatar once. It's saved on their AIDL account, not just
// in this browser: the backend sends has_avatar=1 when there is one, else a token to save it with.
const classroom = { email: '', avatarToken: '' }
const AVATAR_SKIPPED = 'aidl-classroom-avatar-skipped'

function skippedAvatar(email: string): boolean {
  try {
    return JSON.parse(localStorage.getItem(AVATAR_SKIPPED) || '[]').includes(email.trim().toLowerCase())
  } catch (e) {
    return false
  }
}

// The avatar just picked (or picked here before avatars were kept on the account) goes to the
// account. None: they closed the picker, so this browser doesn't ask again.
async function keepClassroomAvatar() {
  const email = classroom.email.trim().toLowerCase()
  try {
    const picked = JSON.parse(localStorage.getItem('aidl-avatars') || '{}')[email]
    if (picked) {
      const { name: _preset, ...cfg } = picked as AvatarConfig & { name?: string }
      saveToken(classroom.avatarToken)
      await saveAvatar(await avatarPng(cfg), cfg)
    } else if (!skippedAvatar(email)) {
      const all = JSON.parse(localStorage.getItem(AVATAR_SKIPPED) || '[]')
      localStorage.setItem(AVATAR_SKIPPED, JSON.stringify([...all, email]))
    }
  } catch (e) {
    console.error('[TeamsCallback] the avatar was not saved on the account', e)
  }
}

function continueToWorkspace() {
  pickAvatar.value = false
  if (workspace?.kind === 'gclassroom') {
    goToGoogleClassroom(workspace.url)
    return
  }
  if (workspace && !openInNewTab(workspace.url)) {
    if (workspace.kind === 'slack') {
      slackUrl.value = workspace.url
      return
    }
    if (workspace.kind === 'gchat') {
      googleChatUrl.value = workspace.url
      return
    }
  }
  router.replace('/home')
}

function openSlack() {
  openInNewTab(slackUrl.value)
  router.replace('/home')
}

function openGoogleChat() {
  openInNewTab(googleChatUrl.value)
  router.replace('/home')
}

function openAdminCenter() {
  openInNewTab(adminCenterUrl.value)
  router.replace('/home')
}

// Google Chat organization login worked but the AIDL space wasn't created.
const GCHAT_NO_SPACE = 'You are signed in. The AIDL space could not be opened. Try organization sign-in again.'

// Backend's AUTH_SUCCESS_REDIRECT lands here after /api/auth/teams/callback/
// does the code exchange (see AIDL_MS_TEAMS_API_RESPONSE.docx). This page
// never talks to that callback endpoint itself — it only reads the tokens
// the backend already appended to this URL.
onMounted(async () => {
  console.log('[TeamsCallback] mounted. pathname =', window.location.pathname)
  const params = new URLSearchParams(window.location.search)
  const oauthError = params.get('error')
  console.log('[TeamsCallback] oauthError param =', oauthError)

  const result = consumeTeamsAuthCallback()
  console.log('[TeamsCallback] consumeTeamsAuthCallback result =', result ? { ...result, accessToken: '[present]', refreshToken: '[present]' } : null)

  if (!result) {
    console.warn('[TeamsCallback] no result — treating as sign-in failure, redirecting to /')
    statusText.value = `${providerName} sign-in failed.`
    notifyError(
      isGoogleChat ? googleChatErrorMessage(oauthError, params.get('error_description'))
        : params.get('error_description') || (oauthError ? `Error: ${oauthError}` : 'No tokens were returned by the sign-in redirect.'),
      failTitle
    )
    window.history.replaceState({}, document.title, window.location.pathname)
    router.replace('/')
    return
  }

  // AIDL identity used by the router guard (see router/index.ts) — same flag
  // license/password sign-in sets, so a Teams user is treated as signed in.
  try {
    localStorage.setItem('aidl_user_auth', 'true')
    console.log('[TeamsCallback] aidl_user_auth set to true')
  } catch (e) {
    console.error('[TeamsCallback] failed to set aidl_user_auth', e)
  }

  // Best-effort profile hydration; don't block entry into the app if it fails.
  try {
    console.log('[TeamsCallback] calling getCurrentTeamsUser()')
    await getCurrentTeamsUser()
    console.log('[TeamsCallback] getCurrentTeamsUser() finished')
  } catch (e) {
    console.error('[TeamsCallback] getCurrentTeamsUser() threw', e)
  }

  // Slack organization login: open Slack on the #aidl channel with the
  // Admin cards (guide 7.1). landed_on=chat means the channel couldn't be
  // created, so the workspace opens instead.
  // Google Chat organization login: open the AIDL space (google_chat_url can be
  // '' — then stay in AIDL and say why). Individuals never open Google Chat.
  if (isGoogleChat && result.openGoogleChat && result.landedOn !== 'space') {
    notifyError(GCHAT_NO_SPACE, 'Google Chat')
  }
  const target = result.openSlack && result.slackUrl ? { kind: 'slack' as const, url: result.slackUrl }
    : isGoogleChat && result.openGoogleChat && result.googleChatUrl ? { kind: 'gchat' as const, url: result.googleChatUrl }
    // Google Classroom admin: open the Admin Center (the backend already signed them in to it).
    : mode === 'google_classroom' && result.openAdminCenter && isAdminCenterUrl(result.adminCenterUrl)
      ? { kind: 'gclassroom' as const, url: result.adminCenterUrl }
    : result.openTeams && result.teamsUrl ? { kind: 'teams' as const, url: result.teamsUrl } : null
  if (target?.kind === 'gclassroom') {
    classroom.email = result.email
    classroom.avatarToken = params.get('avatar_token') || ''
    if (params.get('has_avatar') === '1' || skippedAvatar(result.email)) {
      goToGoogleClassroom(target.url)
      return
    }
  }
  if (target && result.email && !hasAvatar(result.email)) {
    if (target.kind === 'slack' && result.landedOn !== 'channel') {
      notifyError('AIDL could not create the #aidl channel. Ask your Slack admin to allow the AIDL app.', 'Slack Channel')
    }
    workspace = target
    avatarEmail = result.email
    statusText.value = 'Pick your avatar, then we open your workspace.'
    pickAvatar.value = true
    return
  }

  if (result.openSlack && result.slackUrl) {
    if (result.landedOn !== 'channel') {
      notifyError('AIDL could not create the #aidl channel. Ask your Slack admin to allow the AIDL app.', 'Slack Channel')
    }
    if (!openInNewTab(result.slackUrl)) {
      slackUrl.value = result.slackUrl
      return
    }
  } else if (target?.kind === 'gchat') {
    if (!openInNewTab(target.url)) {
      googleChatUrl.value = target.url
      return
    }
  } else if (target?.kind === 'gclassroom') {
    goToGoogleClassroom(target.url)
    return
  } else if (result.openTeams && result.teamsUrl) {
    console.log('[TeamsCallback] opening Teams directly, landedOn =', result.landedOn)
    window.open(result.teamsUrl, '_blank', 'noopener,noreferrer')
  }

  router.replace('/home')
  console.log('[TeamsCallback] router.replace(/home) called')
})
</script>

<style scoped>
.teams-callback {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.25rem;
  background: #f5ecd2;
  color: #14140f;
  font-family: inherit;
  text-align: center;
  padding: 1.5rem;
}

.teams-callback__logo {
  height: 48px;
  width: auto;
}

.teams-callback__spinner {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 4px solid rgba(20, 20, 15, 0.15);
  border-top-color: #ffcc00;
  animation: teams-callback-spin 0.8s linear infinite;
}

.teams-callback__title {
  font-size: 1.4rem;
  font-weight: 800;
}

.teams-callback__btn {
  font: inherit;
  font-weight: 800;
  font-size: 1rem;
  padding: 0.75rem 1.75rem;
  border-radius: 8px;
  border: 2px solid #14140f;
  background: #ffcc00;
  color: #14140f;
  cursor: pointer;
}

.teams-callback__btn:hover {
  background: #ffd83d;
}

.teams-callback__link {
  font: inherit;
  font-size: 0.9rem;
  background: none;
  border: 0;
  color: #14140f;
  text-decoration: underline;
  cursor: pointer;
}

.teams-callback__text {
  font-size: 0.95rem;
  opacity: 0.8;
}

@keyframes teams-callback-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
