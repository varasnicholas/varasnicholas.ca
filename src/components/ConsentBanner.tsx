import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { BarChart3 } from 'lucide-react'
import { analyticsEnabled, setConsent, useConsent } from '@/lib/analytics'
import { Button } from '@/components/ui/button'

/** Opens the banner again so a visitor can change their choice (used by the footer link). */
export const openConsentSettings = () => window.dispatchEvent(new Event('consent:open'))

export function ConsentBanner() {
  const consent = useConsent()
  const [reopened, setReopened] = useState(false)

  useEffect(() => {
    const open = () => setReopened(true)
    window.addEventListener('consent:open', open)
    return () => window.removeEventListener('consent:open', open)
  }, [])

  const visible = analyticsEnabled && (consent === 'pending' || reopened)
  const choose = (allow: boolean) => {
    setConsent(allow)
    setReopened(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Analytics consent"
          className="fixed bottom-4 left-4 z-50 max-w-sm rounded-xl border bg-card/95 p-4 shadow-xl backdrop-blur max-sm:right-20 sm:bottom-6 sm:left-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="flex items-center gap-2 text-sm font-semibold">
            <BarChart3 className="size-4 text-primary" /> Analytics
          </p>
          <p className="mt-1.5 text-sm text-muted-foreground">
            I use PostHog to see how people use this site. Allow cookies for full analytics, or decline and you&rsquo;ll only be counted anonymously.
          </p>
          <div className="mt-3 flex gap-2">
            <Button size="default" onClick={() => choose(true)}>
              Allow
            </Button>
            <Button size="default" variant="outline" onClick={() => choose(false)}>
              Decline
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
