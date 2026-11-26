import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/geist'
import './index.css'
import App from './App'
import { captureError, initAnalytics } from './lib/analytics'
import { CrashScreen, ErrorBoundary } from './components/ErrorBoundary'

initAnalytics()

createRoot(document.getElementById('root')!, {
  // Errors React recovered from (e.g. hydration mismatches) are still worth knowing about.
  onRecoverableError: (error, info) => {
    console.error(error)
    captureError(error, { area: 'react-recoverable', component_stack: info.componentStack })
  },
}).render(
  <StrictMode>
    <ErrorBoundary area="app" fallback={<CrashScreen />}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
)
