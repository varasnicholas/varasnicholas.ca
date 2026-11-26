import { Component, type ErrorInfo, type ReactNode } from 'react'
import { captureError } from '@/lib/analytics'

/**
 * Catches rendering errors in part of the page, reports them to PostHog Error Tracking, and shows
 * `fallback` instead of a blank screen. `area` labels the report (e.g. "3d-backdrop").
 */
export class ErrorBoundary extends Component<{ area: string; fallback?: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    captureError(error, { area: this.props.area, component_stack: info.componentStack ?? undefined })
  }

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children
  }
}

/** Full-page fallback if the whole app fails to render. */
export function CrashScreen() {
  return (
    <main className="grid min-h-svh place-items-center px-4 text-center">
      <div>
        <p className="text-sm font-semibold tracking-[0.16em] text-highlight uppercase">Something broke</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tighter sm:text-6xl">This part needs a fix.</h1>
        <p className="mt-4 text-muted-foreground">The error has been reported. Reloading usually sorts it out.</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-8 h-11 cursor-pointer rounded-lg bg-primary px-6 font-medium text-primary-foreground"
        >
          Reload
        </button>
      </div>
    </main>
  )
}
