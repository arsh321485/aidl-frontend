import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { currentHash, siteNavHeight } from '../lib/siteNav'
// The landing page loads with the app; every other page is its own file,
// downloaded only when someone opens it.
const ClassicHomeView = () => import('../views/ClassicHomeView.vue')
const SeniorPortalView = () => import('../views/SeniorPortalView.vue')
const JuniorDriverPortalView = () => import('../views/JuniorDriverPortalView.vue')
const SeniorLessonPlayerView = () => import('../views/SeniorLessonPlayerView.vue')
const JuniorLessonPlayerView = () => import('../views/JuniorLessonPlayerView.vue')
const RoadTestView = () => import('../views/RoadTestView.vue')
const SignInView = () => import('../views/SignInView.vue')
const SignUpView = () => import('../views/SignUpView.vue')
const FleetOfficeView = () => import('../views/FleetOfficeView.vue')
const TeamsCallbackView = () => import('../views/TeamsCallbackView.vue')
const AvatarView = () => import('../views/AvatarView.vue')
const RewardsView = () => import('../views/RewardsView.vue')
const PlansView = () => import('../views/PlansView.vue')
const BrandKitView = () => import('../views/BrandKitView.vue')
const TeamView = () => import('../views/TeamView.vue')
const PrivacyView = () => import('../views/PrivacyView.vue')
const TermsView = () => import('../views/TermsView.vue')
const AiRequirementsView = () => import('../views/AiRequirementsView.vue')
const SupportView = () => import('../views/SupportView.vue')
const SchoolsView = () => import('../views/SchoolsView.vue')
const HospitalsView = () => import('../views/HospitalsView.vue')
const PartnersView = () => import('../views/PartnersView.vue')
const ContactView = () => import('../views/ContactView.vue')
const ExperienceView = () => import('../views/ExperienceView.vue')

// Site pages that always open at the top.
const TOP_PAGES = new Set(['privacy', 'terms', 'support', 'brand-kit', 'team', 'ai-requirements', 'schools', 'hospitals', 'partners', 'contact', 'experience', 'rewards'])

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // Section links like /home#how (from the Privacy / Support nav) jump to that
  // section; Privacy, Support and the other site pages always open at the top. Other routes keep
  // the old behaviour (no scrolling).
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    // Land just below the sticky SiteNav (its height changes with screen width).
    if (to.hash) return { el: currentHash(to.path, to.hash), top: siteNavHeight() + 6 }
    if (TOP_PAGES.has(String(to.name))) return { top: 0 }
    return false
  },
  routes: [
    {
      // The site opens straight on the website (no sign-in page first).
      path: '/',
      redirect: '/home',
    },
    {
      // Old local "Fleet Office" admin sign-in — kept reachable for the
      // /fleet-office guard, no longer the landing page.
      path: '/admin/signin',
      name: 'signin',
      component: SignInView,
      meta: { public: true, authRole: 'admin' },
    },
    {
      path: '/signin',
      name: 'user-signin',
      component: SignInView,
      meta: { public: true, authRole: 'user' },
    },
    {
      path: '/signup',
      name: 'user-signup',
      component: SignUpView,
      meta: { public: true, authRole: 'user' },
    },
    {
      path: '/admin/signup',
      name: 'admin-signup',
      component: SignUpView,
      meta: { public: true, authRole: 'admin' },
    },
    {
      path: '/home',
      name: 'home',
      component: HomeView,
      meta: { public: true },
    },
    {
      // Previous landing page (individual / junior enroll, license sign-in,
      // verify) — kept running for individuals, but deliberately not linked
      // from the new B2B landing page; reachable by direct link only.
      path: '/classic',
      name: 'classic',
      component: ClassicHomeView,
      meta: { public: true },
    },
    {
      path: '/senior-portal',
      name: 'senior-portal',
      component: SeniorPortalView,
      meta: { requiresPermit: true, track: 'senior' },
    },
    {
      path: '/portal',
      redirect: '/senior-portal',
    },
    {
      path: '/junior-portal',
      name: 'junior-driver-portal',
      component: JuniorDriverPortalView,
      meta: { requiresPermit: true, track: 'junior' },
    },
    {
      path: '/senior-player',
      name: 'senior-lesson-player',
      component: SeniorLessonPlayerView,
      meta: { requiresPermit: true, track: 'senior' },
    },
    {
      path: '/lesson',
      redirect: '/senior-player',
    },
    {
      path: '/junior-player',
      name: 'junior-lesson-player',
      component: JuniorLessonPlayerView,
      meta: { requiresPermit: true, track: 'junior' },
    },
    {
      path: '/road-test',
      name: 'road-test',
      component: RoadTestView,
      meta: { requiresPermit: true },
    },
    {
      path: '/jobs',
      name: 'jobs',
      // Renders ClassicHomeView itself (not a redirect) — Vue Router reuses the
      // same component instance across /classic <-> /jobs since it's the
      // identical import, so the nav/enroll-modal/sign-in state and DOM never
      // remount. It swaps only the section below the nav based on route.path.
      component: ClassicHomeView,
      meta: { public: true },
    },
    {
      path: '/fleet-office',
      name: 'fleet-office',
      component: FleetOfficeView,
      meta: { requiresAdmin: true },
    },
    {
      // License avatar — opened from Slack ("Create my avatar") with ?token=
      path: '/avatar',
      name: 'avatar',
      component: AvatarView,
      meta: { public: true },
    },
    {
      // Rewards for license holders — opened from the license message ("🎁 See your rewards") with ?token=
      path: '/rewards',
      name: 'rewards',
      component: RewardsView,
      meta: { public: true },
    },
    {
      // Plan upgrades — opened from Slack (Admin Center → Upgrade plan) with ?token=
      path: '/plans',
      name: 'plans',
      component: PlansView,
      meta: { public: true },
    },
    {
      // Partner brand kit: logo rules and logo downloads ("Brandkit" in the top nav).
      path: '/brand-kit',
      name: 'brand-kit',
      component: BrandKitView,
      meta: { public: true },
    },
    {
      // "Meet the crew": the AIDL team ("Team" in the top nav).
      path: '/team',
      name: 'team',
      component: TeamView,
      meta: { public: true },
    },
    {
      // The old /pricing page is gone: pricing lives on each audience page. Old links land on Companies pricing.
      path: '/pricing',
      redirect: { path: '/home', hash: '#pricing' },
    },
    {
      // Privacy policy + Support pages — also the URLs given to the Slack Marketplace.
      path: '/privacy',
      name: 'privacy',
      component: PrivacyView,
      meta: { public: true },
    },
    {
      // Terms of Service — the URL given to the Slack Marketplace.
      path: '/terms',
      name: 'terms',
      component: TermsView,
      meta: { public: true },
    },
    {
      // Global AI literacy / training requirements ("See all 15 jurisdictions" on /home).
      path: '/ai-requirements',
      name: 'ai-requirements',
      component: AiRequirementsView,
      meta: { public: true },
    },
    {
      // AIDL for Schools / Hospitals landing pages — the two buttons in the /home navbar.
      path: '/schools',
      name: 'schools',
      component: SchoolsView,
      meta: { public: true },
    },
    {
      path: '/hospitals',
      name: 'hospitals',
      component: HospitalsView,
      meta: { public: true },
    },
    {
      path: '/partners',
      name: 'partners',
      component: PartnersView,
      meta: { public: true },
    },
    {
      // "Contact" in the top nav: book a call, policy help, partners.
      path: '/contact',
      name: 'contact',
      component: ContactView,
      meta: { public: true },
    },
    {
      // "Drive the car": try AIDL on the website, no sign-up. Nothing is saved.
      path: '/experience',
      name: 'experience',
      component: ExperienceView,
      meta: { public: true },
    },
    {
      path: '/support',
      name: 'support',
      component: SupportView,
      meta: { public: true },
    },
    {
      path: '/auth/callback',
      name: 'teams-auth-callback',
      component: TeamsCallbackView,
      // Backend's AUTH_SUCCESS_REDIRECT target after Microsoft/Teams OAuth —
      // must stay public since aidl_user_auth isn't set until this page runs.
      meta: { public: true },
    },
  ],
})

const SENIOR_CLASSES = ['L', 'O', 'S']
const JUNIOR_CLASSES = ['J', 'T']

router.beforeEach((to) => {
  console.log('[Router] navigating to', to.path, 'matched routes:', to.matched.length, 'meta:', to.meta)
  // aidl_auth is the org-admin login (see SignInView). It is a separate
  // identity from aidl-session below, which is the driver/user identity —
  // an admin is also a user, and signs into their own driver dashboard the
  // same way any driver does (license ID or the enroll flow on /home).
  const isAdmin = localStorage.getItem('aidl_auth') === 'true'
  const isUserAuth = localStorage.getItem('aidl_user_auth') === 'true'

  if ((to.name === 'signin' || to.name === 'admin-signup') && isAdmin) {
    return { name: 'fleet-office' }
  }

  if ((to.name === 'user-signin' || to.name === 'user-signup') && isUserAuth) {
    return { path: '/home' }
  }

  if (to.meta.public) {
    return
  }

  if (to.meta.requiresAdmin) {
    if (!isAdmin) {
      return { name: 'signin', query: { redirect: to.fullPath } }
    }
    return
  }

  // Dashboards and lessons are only reachable after finishing the
  // enroll-form -> avatar-picker flow, or signing in with a valid license ID —
  // and only for the track (senior/junior) that license was actually issued for.
  if (to.meta.requiresPermit) {
    let session: { classCode?: string } | null = null
    try { session = JSON.parse(localStorage.getItem('aidl-session') || 'null') } catch (e) {}

    if (!session?.classCode) {
      return { path: '/classic' }
    }
    const track = to.meta.track as 'senior' | 'junior' | undefined
    if (track === 'senior' && !SENIOR_CLASSES.includes(session.classCode)) {
      return { path: '/classic' }
    }
    if (track === 'junior' && !JUNIOR_CLASSES.includes(session.classCode)) {
      return { path: '/classic' }
    }
    return
  }
})

export default router
