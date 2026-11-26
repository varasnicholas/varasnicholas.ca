import { lazy, Suspense } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useIsDark } from '@/lib/theme'
import { ErrorBoundary } from './ErrorBoundary'

const BackdropScene = lazy(() => import('./BackdropScene'))

/**
 * Fixed, full-viewport background that stays alive for the whole page:
 * a parallax blueprint grid, two colour glows that trade places as you scroll,
 * and the 3D gear train, which travels across the screen with the scroll.
 */
export function Backdrop() {
  const dark = useIsDark()
  const reduce = useReducedMotion()
  const { scrollY, scrollYProgress } = useScroll()

  const gridY = useTransform(scrollY, (v) => `0px ${-v * 0.12}px`)
  const sceneOpacity = useTransform(scrollY, [0, 700], [0.8, 0.24])
  const glowA = useTransform(scrollYProgress, [0, 0.5, 1], ['70vw', '5vw', '60vw'])
  const glowAY = useTransform(scrollYProgress, [0, 1], ['-10vh', '55vh'])
  const glowB = useTransform(scrollYProgress, [0, 0.5, 1], ['-10vw', '65vw', '0vw'])
  const glowBY = useTransform(scrollYProgress, [0, 1], ['60vh', '5vh'])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <motion.div className="bg-grid absolute inset-0" style={reduce ? undefined : { backgroundPosition: gridY }} />
      <motion.div
        className="absolute size-[42vw] min-h-80 min-w-80 rounded-full bg-primary/15 blur-[110px]"
        style={{ x: glowA, y: glowAY }}
      />
      <motion.div
        className="absolute size-[36vw] min-h-72 min-w-72 rounded-full bg-highlight/12 blur-[110px]"
        style={{ x: glowB, y: glowBY }}
      />
      <div className="absolute inset-0 max-lg:opacity-50">
        <motion.div className="size-full" style={{ opacity: sceneOpacity }}>
          {/* If WebGL fails (old GPU, blocked context), drop the 3D scene and keep the rest of the page. */}
          <ErrorBoundary area="3d-backdrop">
            <Suspense fallback={null}>
              <BackdropScene dark={dark} animate={!reduce} />
            </Suspense>
          </ErrorBoundary>
        </motion.div>
      </div>
    </div>
  )
}
