import type { PostHog } from 'posthog-js'
import { useSyncExternalStore } from 'react'

/**
 * PostHog analytics.
 *
 * Runs in "cookieless unless accepted" mode: nothing is stored in the visitor's browser until they
 * choose. Visitors who accept get full analytics (session replay, location, return visits);
 * visitors who decline are still counted with PostHog's privacy-preserving server-side hash.
 * Analytics is off during local development. The library is loaded after the page has rendered,
 * so it never slows down the first paint; events tracked before then are queued.
 *
 * The project token is a public key, meant to be embedded in the site.
 */
const TOKEN = 'phc_uN2tTcDsWwZghTku6GfP5r4yA5i9rtwUqC7yTFHKx8ea'
// Analytics is relayed through this site's own domain (see worker/index.js), so privacy extensions
// that block PostHog's domains don't drop it. The PostHog app itself lives at UI_HOST.
const HOST = '/lumen'
const UI_HOST = 'https://us.posthog.com'

export type Consent = 'granted' | 'denied' | 'pending'

const isLocal = () => /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname)
export const analyticsEnabled =
  typeof window !== 'undefined' && (import.meta.env.VITE_ANALYTICS === 'on' || (import.meta.env.PROD && !isLocal()))

/**
 * Tags my own browsers as internal so those visits can be filtered out in PostHog. Visiting any
 * page with ?internal=<VITE_INTERNAL_CODE> turns it on for that browser, and ?internal=off turns
 * it off. The code is set at build time, so it isn't in the repository.
 */
const INTERNAL_KEY = 'va_internal'
const INTERNAL_CODE = import.meta.env.VITE_INTERNAL_CODE as string | undefined
function readInternalFlag() {
  try {
    const url = new URL(window.location.href)
    const value = url.searchParams.get('internal')
    if (INTERNAL_CODE && value === INTERNAL_CODE) localStorage.setItem(INTERNAL_KEY, '1')
    if (value === 'off') localStorage.removeItem(INTERNAL_KEY)
    if (value !== null) {
      url.searchParams.delete('internal')
      window.history.replaceState(window.history.state, '', url)
    }
    return localStorage.getItem(INTERNAL_KEY) === '1'
  } catch {
    return false
  }
}

const listeners = new Set<() => void>()
const notify = () => listeners.forEach((l) => l())
let ph: PostHog | null = null
let queue: [string, Record<string, unknown> | undefined][] = []
let errorQueue: [Error, Record<string, unknown> | undefined][] = []

export function initAnalytics() {
  if (!analyticsEnabled || ph) return
  const internal = readInternalFlag()
  const load = () =>
    import('posthog-js').then(({ default: posthog }) => {
      posthog.init(TOKEN, {
        api_host: HOST,
        ui_host: UI_HOST,
        defaults: '2026-08-30',
        cookieless_mode: 'on_reject',
        person_profiles: 'identified_only',
        // Error tracking: capture uncaught errors and unhandled promise rejections as $exception events.
        capture_exceptions: true,
        debug: import.meta.env.VITE_ANALYTICS_DEBUG === 'on',
      })
      // Sent with every event from this browser (re-registered on each load, so it also works cookieless).
      if (internal) posthog.register({ is_internal: true })
      ph = posthog
      queue.forEach(([e, p]) => posthog.capture(e, p))
      queue = []
      errorQueue.forEach(([e, c]) => posthog.captureException(e, c))
      errorQueue = []
      notify()
    })
  if (document.readyState === 'complete') load()
  else window.addEventListener('load', load, { once: true })
}

/** Reports an error to PostHog Error Tracking (queued until the library has loaded). */
export function captureError(error: unknown, context?: Record<string, unknown>) {
  if (!analyticsEnabled) return
  const err = error instanceof Error ? error : new Error(String(error))
  if (ph) ph.captureException(err, context)
  else errorQueue.push([err, context])
}

/** Records a named event. Safe to call before consent; PostHog holds or anonymises it as needed. */
export function track(event: string, properties?: Record<string, unknown>) {
  if (!analyticsEnabled) return
  if (ph) ph.capture(event, properties)
  else queue.push([event, properties])
}

/** 'loading' until the library has loaded (the banner waits for it). */
export function getConsent(): Consent | 'loading' {
  if (!analyticsEnabled) return 'granted'
  return ph ? (ph.get_explicit_consent_status() as Consent) : 'loading'
}

export function setConsent(allow: boolean) {
  if (!ph) return
  if (allow) ph.opt_in_capturing()
  else ph.opt_out_capturing()
  notify()
}

/** Current consent choice; re-renders when it changes. */
export function useConsent() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    getConsent,
    () => 'granted' as Consent | 'loading',
  )
}
