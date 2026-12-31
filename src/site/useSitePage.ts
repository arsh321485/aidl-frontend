// Links and sign-up buttons of a design page. The markup has plain <a> links: "#section" scrolls,
// "/page" opens in the app, data-signup="slack" starts that platform's sign-up, data-chat opens the chat.
import { useRouter } from 'vue-router'
import { addToPlatform, isPlatformId, notifyComingSoon, savePlatform, SITE_PLATFORMS, type PlatformId } from '../lib/platforms'
import type { SignupKind } from '../lib/orgKind'
import { scrollToSpot } from '../lib/siteNav'
import { openTawkChat } from '../lib/tawk'

export function useSitePage(kind?: () => SignupKind | undefined) {
  const router = useRouter()

  function signUp(id: PlatformId) {
    if (SITE_PLATFORMS.find((p) => p.id === id)?.soon) return notifyComingSoon(id)
    savePlatform(id)
    return addToPlatform(id, kind?.())
  }

  function onClick(e: MouseEvent) {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    const a = (e.target as Element | null)?.closest<HTMLElement>('a[href],[data-signup]')
    if (!a) return
    const platform = a.dataset.signup
    if (platform && isPlatformId(platform)) {
      e.preventDefault()
      signUp(platform)
      return
    }
    // The email address stays as the link when the chat isn't there.
    if (a.dataset.chat !== undefined) {
      if (openTawkChat()) e.preventDefault()
      return
    }
    const href = a.getAttribute('href') || ''
    if (a.getAttribute('target') || a.hasAttribute('download')) return
    if (href.startsWith('#') && document.getElementById(href.slice(1))) {
      e.preventDefault()
      scrollToSpot(href.slice(1))
      history.replaceState(history.state, '', href)
    } else if (href.startsWith('/') && !href.startsWith('//') && router.resolve(href).matched.length) {
      e.preventDefault()
      router.push(href)
    }
  }

  return { signUp, onClick }
}
