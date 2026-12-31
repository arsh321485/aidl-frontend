// Every platform AIDL can be added to — one place for the navbar picker
// (components/PlatformPicker.vue) and the "Add to …" buttons.
//
// To add a platform (Canvas, Schoology, Brightspace, Blackboard, Google
// Workspace for Education, …):
//   1. create src/lib/<name>Auth.ts with a start<Name>Login(enrollAs) function
//      (copy moodleAuth.ts and change the endpoint path);
//   2. add its id to PlatformId and one entry to PLATFORMS below.
// It then shows up in the picker automatically. Set `soon: true` until the
// backend is ready, and remove it when the platform is live.

import { startSlackLogin } from './slackAuth'
import { startTeamsLogin, type EnrollAs } from './msTeamsAuth'
import { startGoogleChatLogin } from './googleChatAuth'
import { startMoodleLogin } from './moodleAuth'
import { startGoogleClassroomLogin } from './googleClassroomAuth'
import { startGoogleWorkspaceLogin } from './googleWorkspaceAuth'
import { askOrgKind, type OrgKind, type SignupKind } from './orgKind'
import { notifyError, notifyInfo, notifyLoading, notifyClose } from './notify.js'

// Platforms put on hold for a deployment: VITE_PLATFORMS_ON_HOLD="slack,teams" (comma-separated platform ids).
// Set it only in the Vercel *Production* environment, so the live website shows "Coming soon" for them while
// dev / preview builds and local runs keep working. It is read at build time, so redeploy after changing it.
// Nothing here touches the backend: the hold is only in the website's buttons.
const ON_HOLD = new Set(
  String((import.meta.env.VITE_PLATFORMS_ON_HOLD as string | undefined) ?? '')
    .split(',').map((x) => x.trim().toLowerCase()).filter(Boolean))

export function isOnHold(id: string): boolean {
  return ON_HOLD.has(id)
}

export type PlatformId = 'slack' | 'teams' | 'gchat' | 'moodle' | 'gclassroom' | 'gworkspace'

// Chat apps have a themed preview on the landing page (.lp-pf-* classes and
// .lp-v-* text spans); learning platforms don't.
export type ChatPlatformId = 'slack' | 'teams' | 'gchat'

export type PlatformGroup = 'chat' | 'google' | 'lms'

export interface PlatformInfo {
  id: PlatformId
  name: string // full name, e.g. "Microsoft Teams"
  short: string // fits the picker button, e.g. "Teams"
  group: PlatformGroup
  soon?: boolean // shows a SOON badge in the picker
  color: string
  icon: string // inline 24×24 SVG (trusted constant, rendered with v-html)
  asksKind?: boolean // company or hospital? asked before the sign-in opens (lib/orgKind.ts)
  start: (enrollAs: EnrollAs, kind?: OrgKind) => Promise<void>
  startSchool?: () => Promise<void> // platforms with a school version of their own
}

export const PLATFORM_GROUPS: { id: PlatformGroup; label: string }[] = [
  { id: 'chat', label: 'Chat apps' },
  { id: 'google', label: 'Google' },
  { id: 'lms', label: 'Learning platforms' },
]

export const PLATFORMS: PlatformInfo[] = [
  {
    id: 'slack',
    name: 'Slack',
    short: 'Slack',
    group: 'chat',
    soon: isOnHold('slack'),
    color: '#4a154b',
    icon: '<svg viewBox="0 0 256 256" aria-hidden="true"><path fill="#e01e5a" d="M53.841 161.32c0 14.832-11.987 26.82-26.819 26.82S.203 176.152.203 161.32c0-14.831 11.987-26.818 26.82-26.818H53.84zm13.41 0c0-14.831 11.987-26.818 26.819-26.818s26.819 11.987 26.819 26.819v67.047c0 14.832-11.987 26.82-26.82 26.82c-14.83 0-26.818-11.988-26.818-26.82z"/><path fill="#36c5f0" d="M94.07 53.638c-14.832 0-26.82-11.987-26.82-26.819S79.239 0 94.07 0s26.819 11.987 26.819 26.819v26.82zm0 13.613c14.832 0 26.819 11.987 26.819 26.819s-11.987 26.819-26.82 26.819H26.82C11.987 120.889 0 108.902 0 94.069c0-14.83 11.987-26.818 26.819-26.818z"/><path fill="#2eb67d" d="M201.55 94.07c0-14.832 11.987-26.82 26.818-26.82s26.82 11.988 26.82 26.82s-11.988 26.819-26.82 26.819H201.55zm-13.41 0c0 14.832-11.988 26.819-26.82 26.819c-14.831 0-26.818-11.987-26.818-26.82V26.82C134.502 11.987 146.489 0 161.32 0s26.819 11.987 26.819 26.819z"/><path fill="#ecb22e" d="M161.32 201.55c14.832 0 26.82 11.987 26.82 26.818s-11.988 26.82-26.82 26.82c-14.831 0-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831 0-26.818-11.988-26.818-26.82c0-14.831 11.987-26.818 26.819-26.818h67.25c14.832 0 26.82 11.987 26.82 26.819s-11.988 26.819-26.82 26.819z"/></svg>',
    asksKind: true,
    start: (enrollAs, kind) => startSlackLogin(enrollAs, undefined, kind),
  },
  {
    id: 'teams',
    name: 'Microsoft Teams',
    short: 'Teams',
    group: 'chat',
    soon: isOnHold('teams'),
    color: '#5b5fc7',
    icon: '<svg viewBox="0 0 256 239" aria-hidden="true"><defs><linearGradient id="aidl-teams-bg" x1="17.372%" x2="82.628%" y1="-6.51%" y2="106.51%"><stop offset="0%" stop-color="#5a62c3"/><stop offset="50%" stop-color="#4d55bd"/><stop offset="100%" stop-color="#3940ab"/></linearGradient><path id="aidl-teams-shade" d="M136.93 64.476v12.8a32.7 32.7 0 0 1-5.953-.952a38.7 38.7 0 0 1-26.79-22.742h21.848c6.008.022 10.872 4.887 10.895 10.894"/></defs><path fill="#5059c9" d="M178.563 89.302h66.125c6.248 0 11.312 5.065 11.312 11.312v60.231c0 22.96-18.613 41.574-41.573 41.574h-.197c-22.96.003-41.576-18.607-41.579-41.568V95.215a5.91 5.91 0 0 1 5.912-5.913"/><circle cx="223.256" cy="50.605" r="26.791" fill="#5059c9"/><circle cx="139.907" cy="38.698" r="38.698" fill="#7b83eb"/><path fill="#7b83eb" d="M191.506 89.302H82.355c-6.173.153-11.056 5.276-10.913 11.449v68.697c-.862 37.044 28.445 67.785 65.488 68.692c37.043-.907 66.35-31.648 65.489-68.692v-68.697c.143-6.173-4.74-11.296-10.913-11.449"/><path d="M142.884 89.302v96.268a10.96 10.96 0 0 1-6.787 10.062c-1.3.55-2.697.833-4.108.833H76.68c-.774-1.965-1.488-3.93-2.084-5.953a72.5 72.5 0 0 1-3.155-21.076v-68.703c-.143-6.163 4.732-11.278 10.895-11.43z" opacity=".1"/><path d="M136.93 89.302v102.222c0 1.411-.283 2.808-.833 4.108a10.96 10.96 0 0 1-10.062 6.787H79.48c-1.012-1.965-1.965-3.93-2.798-5.954a59 59 0 0 1-2.084-5.953a72.5 72.5 0 0 1-3.155-21.076v-68.703c-.143-6.163 4.732-11.278 10.895-11.43z" opacity=".2"/><path d="M136.93 89.302v90.315c-.045 5.998-4.896 10.85-10.895 10.895H74.597a72.5 72.5 0 0 1-3.155-21.076v-68.703c-.143-6.163 4.732-11.278 10.895-11.43z" opacity=".2"/><path d="M130.977 89.302v90.315c-.046 5.998-4.897 10.85-10.895 10.895H74.597a72.5 72.5 0 0 1-3.155-21.076v-68.703c-.143-6.163 4.732-11.278 10.895-11.43z" opacity=".2"/><path d="M142.884 58.523v18.753c-1.012.06-1.965.12-2.977.12s-1.965-.06-2.977-.12a32.7 32.7 0 0 1-5.953-.952a38.7 38.7 0 0 1-26.791-22.742a33 33 0 0 1-1.905-5.954h29.708c6.007.023 10.872 4.887 10.895 10.895" opacity=".1"/><use href="#aidl-teams-shade" opacity=".2"/><use href="#aidl-teams-shade" opacity=".2"/><path d="M130.977 64.476v11.848a38.7 38.7 0 0 1-26.791-22.743h15.896c6.008.023 10.872 4.888 10.895 10.895" opacity=".2"/><path fill="url(#aidl-teams-bg)" d="M10.913 53.581h109.15c6.028 0 10.914 4.886 10.914 10.913v109.151c0 6.027-4.886 10.913-10.913 10.913H10.913C4.886 184.558 0 179.672 0 173.645V64.495C0 58.466 4.886 53.58 10.913 53.58"/><path fill="#fff" d="M94.208 95.125h-21.82v59.416H58.487V95.125H36.769V83.599h57.439z"/></svg>',
    asksKind: true,
    start: startTeamsLogin,
  },
  {
    id: 'gchat',
    // Old placeholder, no longer shown on the website ('gworkspace' is the live one).
    name: 'Google Workspace',
    short: 'Google Workspace',
    group: 'chat',
    soon: true,
    color: '#00ac47',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00AC47" d="M4 2.5h16A2.5 2.5 0 0 1 22.5 5v11a2.5 2.5 0 0 1-2.5 2.5H9.5L4.5 22v-3.5H4A2.5 2.5 0 0 1 1.5 16V5A2.5 2.5 0 0 1 4 2.5z"/><rect x="6.5" y="7.5" width="11" height="2.2" rx="1.1" fill="#fff"/><rect x="6.5" y="11.5" width="7" height="2.2" rx="1.1" fill="#fff"/></svg>',
    start: (enrollAs) => startGoogleChatLogin(enrollAs),
  },
  {
    id: 'moodle',
    name: 'Moodle',
    short: 'Moodle',
    group: 'lms',
    soon: true,
    color: '#f98012',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="5" fill="#F98012"/><path fill="#fff" d="M5 18v-6.2C5 9.7 6.3 8.6 8 8.6c1 0 1.8.4 2.3 1.1.6-.7 1.4-1.1 2.4-1.1 1.8 0 3 1.1 3 3.2V18h-2.6v-5.8c0-.8-.4-1.2-1-1.2s-1 .4-1 1.2V18H8.5v-5.8c0-.8-.4-1.2-1-1.2s-1 .4-1 1.2V18z"/><circle cx="18.6" cy="16.6" r="1.4" fill="#fff"/></svg>',
    start: startMoodleLogin,
  },
  {
    id: 'gclassroom',
    name: 'Google Classroom',
    short: 'Classroom',
    group: 'lms',
    color: '#1e8e3e',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="5" fill="#1E8E3E"/><rect x="4" y="5" width="16" height="12" rx="1.2" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="12" cy="10" r="1.8" fill="#FBBC04"/><path fill="#FBBC04" d="M8.8 15.2c.4-1.5 1.7-2.4 3.2-2.4s2.8.9 3.2 2.4z"/><rect x="13.5" y="18.4" width="5" height="1.6" rx=".8" fill="#fff"/></svg>',
    start: startGoogleClassroomLogin,
  },
  {
    // Companies on Google Workspace (backend: integrations/google_workspace).
    id: 'gworkspace',
    name: 'Google Workspace',
    short: 'Google Workspace',
    group: 'google',
    color: '#4285f4',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="aidl-gws-clip"><rect width="24" height="24" rx="3"/></clipPath></defs><g clip-path="url(#aidl-gws-clip)"><path fill="#4285f4" d="M0 0h17v7H0z"/><path fill="#ea4335" d="M17 0h7v17h-7z"/><path fill="#fbbc04" d="M7 17h17v7H7z"/><path fill="#34a853" d="M0 7h7v17H0z"/><path fill="#188038" d="M0 7h7l-7 7z"/><path fill="#f29900" d="M7 17v7l7-7z"/><path fill="#fff" d="M7 7h10v10H7z"/></g></svg>',
    asksKind: true,
    start: startGoogleWorkspaceLogin,
    startSchool: () => startGoogleWorkspaceLogin('organization', 'school'),
  },
]

// What the website offers (Sign up ▾ and the "Add to …" buttons): Slack, Teams,
// Google Workspace and Google Classroom (schools). The other learning platforms
// stay registered for their sign-in callbacks but aren't shown for now.
// The real Google Workspace sign-up ('gworkspace') replaces the old placeholder
// ('gchat') everywhere on the website.
export const SITE_PLATFORMS: PlatformInfo[] = PLATFORMS.filter(
  (p) => (p.group === 'chat' && p.id !== 'gchat') || p.id === 'gworkspace' || p.id === 'gclassroom')

const BY_ID = new Map(PLATFORMS.map((p) => [p.id, p]))

export function getPlatform(id: PlatformId): PlatformInfo {
  return BY_ID.get(id) ?? PLATFORMS[0]!
}

export function isPlatformId(v: unknown): v is PlatformId {
  return typeof v === 'string' && BY_ID.has(v as PlatformId)
}

export function isChatPlatform(id: PlatformId): id is ChatPlatformId {
  return getPlatform(id).group === 'chat'
}

// The "Coming soon" popup for a platform that is on hold (or not built yet).
export function notifyComingSoon(id: PlatformId): void {
  const { name } = getPlatform(id)
  const live = SITE_PLATFORMS.filter((p) => !p.soon && p.id !== id).map((p) => p.name)
  const rest = live.length ? ` ${live.join(' and ')} ${live.length === 1 ? 'is' : 'are'} available today.` : ''
  notifyInfo(`AIDL for ${name} is coming soon.${rest}`, 'Coming soon')
}

// "Add to …" — organization sign-in for any platform, with the loading /
// error popups. The backend redirects back to /auth/callback.
// `kind`: who the page is for (its Companies / Hospitals / Schools tab); without it the person is asked.
// A school's staff drive in Google Workspace (its own version there), its students in Google Classroom.
export async function addToPlatform(id: PlatformId, kind?: SignupKind): Promise<void> {
  const { name, start, startSchool, soon, asksKind } = getPlatform(id)
  if (soon) {
    notifyComingSoon(id)
    return
  }
  const answer = asksKind ? kind ?? await askOrgKind(!!startSchool) : undefined
  if (answer === null) return
  notifyLoading(`Opening ${name}…`, 'One moment')
  try {
    if (answer === 'school' && startSchool) await startSchool()
    else await start('organization', answer === 'school' ? undefined : answer)
  } catch (e) {
    notifyClose()
    notifyError(e instanceof Error ? e.message : `Could not start ${name} sign-in.`, `${name} Sign-In Failed`)
  }
}

// The navbar picker's choice, shared by /home and the other site pages.
const TARGET_KEY = 'aidl-v2-target'

export function loadSavedPlatform(fallback: PlatformId): PlatformId {
  try {
    const saved = localStorage.getItem(TARGET_KEY)
    if (isPlatformId(saved)) return saved
  } catch (e) {}
  return fallback
}

export function savePlatform(id: PlatformId): void {
  try { localStorage.setItem(TARGET_KEY, id) } catch (e) {}
}
