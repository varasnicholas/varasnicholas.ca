import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowDown, ArrowRight, Bot, Rocket, User } from 'lucide-react'
import { site } from '@/data/site'
import { cn, noWidow } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'

const ease = [0.22, 1, 0.36, 1] as const

function RoleRotator() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % site.roles.length), 2200)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="relative inline-flex h-[1.15em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={site.roles[i]}
          className="text-gradient inline-block whitespace-nowrap"
          initial={{ y: '100%', opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-100%', opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.55, ease }}
        >
          {site.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/** Headshot card that tilts toward the pointer, with floating role chips. */
function Portrait() {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 120, damping: 14 })
  const sry = useSpring(ry, { stiffness: 120, damping: 14 })
  return (
    <motion.div
      className="relative mx-auto w-full max-w-[17rem] [perspective:1200px] sm:max-w-sm"
      initial={{ opacity: 0, scale: 0.92, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.35, ease }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 16)
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 16)
      }}
      onPointerLeave={() => {
        rx.set(0)
        ry.set(0)
      }}
    >
      <motion.div
        className="relative aspect-[4/5] overflow-hidden rounded-2xl border bg-card shadow-2xl shadow-primary/10"
        style={{ rotateX: srx, rotateY: sry }}
      >
        {site.headshot ? (
          <div className="bg-grid relative size-full bg-muted">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,var(--glow),transparent_60%)]" />
            <div className="absolute -right-16 -bottom-16 size-64 rounded-full bg-highlight/25 blur-3xl" />
            {/* Cut-out portrait, anchored to the bottom edge with headroom above. */}
            <img
              src={site.headshot}
              alt={`Portrait of ${site.firstName}`}
              className="absolute bottom-0 left-1/2 h-[93%] w-auto max-w-none -translate-x-1/2"
              draggable={false}
            />
          </div>
        ) : (
          <div className="bg-grid grid size-full place-items-center bg-muted">
            <div className="text-center text-muted-foreground">
              <User className="mx-auto mb-3 size-16 opacity-40" strokeWidth={1} />
              <p className="text-xs tracking-widest uppercase">Headshot goes here</p>
            </div>
          </div>
        )}
        {/* corner registration marks */}
        {['left-3 top-3 border-l border-t', 'right-3 top-3 border-r border-t', 'left-3 bottom-3 border-l border-b', 'right-3 bottom-3 border-r border-b'].map((c) => (
          <span key={c} className={`absolute size-4 border-highlight ${c}`} />
        ))}
      </motion.div>

      <motion.div
        className="absolute top-8 -left-2 flex items-center gap-2.5 rounded-xl border bg-card/90 px-3 py-2 text-xs shadow-lg backdrop-blur sm:-left-10 sm:px-3.5 sm:py-2.5 sm:text-sm"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="grid size-7 place-items-center rounded-full bg-primary/15 text-primary">
          <Bot className="size-4" />
        </span>
        <span className="leading-tight font-medium">
          Robotics &amp;
          <br />
          automation
        </span>
      </motion.div>
      <motion.div
        className="absolute -right-2 bottom-10 flex items-center gap-2.5 rounded-xl border bg-card/90 px-3 py-2 text-xs shadow-lg backdrop-blur sm:-right-8 sm:px-3.5 sm:py-2.5 sm:text-sm"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      >
        <span className="grid size-7 place-items-center rounded-full bg-highlight/15 text-highlight">
          <Rocket className="size-4" />
        </span>
        <span className="leading-tight font-medium">
          Co-Founder &amp; CEO
          <br />
          <span className="text-muted-foreground">Moduleaf · Makerleaf</span>
        </span>
      </motion.div>
    </motion.div>
  )
}

function HeroActions({ className }: { className?: string }) {
  return (
    <motion.div
      className={cn('flex flex-wrap gap-3', className)}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.65, ease }}
    >
      <a href="#work" className={buttonVariants({ size: 'lg' })}>
        Explore my work <ArrowRight />
      </a>
      <a href="#contact" className={buttonVariants({ size: 'lg', variant: 'outline' })}>
        Get in touch
      </a>
    </motion.div>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const words = `Hi, I'm ${site.firstName}.`.split(' ')

  return (
    <section ref={ref} className="relative flex min-h-svh items-center overflow-hidden pt-16">

      <motion.div
        className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pt-10 pb-24 sm:px-6 sm:py-16 lg:grid-cols-[1.25fr_1fr] lg:gap-14"
        style={reduce ? undefined : { y, opacity: fade }}
      >
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
            <Badge className="max-w-full px-3 py-1 text-xs whitespace-normal sm:text-sm">
              <span className="relative flex size-2 shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-highlight opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-highlight" />
              </span>
              {site.availability} · {site.location}
            </Badge>
          </motion.div>

          <h1 className="mt-5 text-5xl leading-[0.95] font-semibold tracking-tighter sm:mt-6 sm:text-7xl xl:text-8xl">
            {words.map((w, i) => (
              <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.09, ease }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="mt-3 text-[clamp(1.25rem,6.2vw,1.875rem)] font-semibold tracking-tight sm:mt-4 sm:text-4xl xl:text-5xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease }}
          >
            <RoleRotator />
          </motion.p>
          <motion.p
            className="mt-4 max-w-xl text-base text-pretty text-muted-foreground sm:mt-6 sm:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease }}
          >
            {noWidow(site.tagline)}
          </motion.p>
          {/* On phones the buttons sit below the headshot instead (see the end of this grid). */}
          <HeroActions className="mt-9 max-lg:hidden" />
        </div>
        <Portrait />
        <HeroActions className="-mt-2 justify-center lg:hidden" />
      </motion.div>

      <motion.a
        href="#ventures"
        aria-label="Scroll to content"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted-foreground sm:block"
        animate={reduce ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowDown className="size-5" />
      </motion.a>
    </section>
  )
}
