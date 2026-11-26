import { motion } from 'motion/react'
import { cn, noWidow } from '@/lib/utils'

/** Fades + lifts its children into place the first time they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  kicker,
  title,
  lead,
  className,
}: {
  kicker: string
  title: React.ReactNode
  lead?: string
  className?: string
}) {
  return (
    <Reveal className={cn('mb-8 max-w-3xl md:mb-14', className)}>
      <p className="mb-3 flex items-center gap-3 text-xs font-semibold sm:mb-4 sm:text-sm tracking-[0.16em] text-highlight uppercase">
        <span className="h-px w-8 bg-highlight/60" />
        {kicker}
      </p>
      <h2 className="text-3xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">{title}</h2>
      {lead && <p className="mt-4 text-base text-pretty text-muted-foreground sm:mt-5 sm:text-lg">{noWidow(lead)}</p>}
    </Reveal>
  )
}
