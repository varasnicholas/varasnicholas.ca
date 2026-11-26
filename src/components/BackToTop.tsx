import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ArrowUp } from 'lucide-react'

/** Floating button that appears once you scroll down; the ring around it shows page progress. */
export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll()
  const [visible, setVisible] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > 500))

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0 })}
          className="group fixed right-4 bottom-4 z-40 grid size-12 cursor-pointer place-items-center rounded-full border bg-background/80 shadow-lg backdrop-blur outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring sm:right-6 sm:bottom-6"
          initial={{ opacity: 0, y: 16, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg className="absolute inset-0 size-full -rotate-90" viewBox="0 0 48 48" aria-hidden>
            <motion.circle cx="24" cy="24" r="22.5" fill="none" stroke="var(--primary)" strokeWidth="2" style={{ pathLength: scrollYProgress }} />
          </svg>
          <ArrowUp className="size-5 transition-transform group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
