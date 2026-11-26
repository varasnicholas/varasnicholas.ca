import { useEffect, useRef } from 'react'
import { animate, useInView } from 'motion/react'
import { site } from '@/data/site'

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v) + suffix
      },
    })
    return () => controls.stop()
  }, [inView, value, suffix])
  return <span ref={ref}>0{suffix}</span>
}

export function Stats() {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4">
      {site.stats.map((s) => (
        <div key={s.label} className="border-l py-5 pl-4 first:border-l-0 max-lg:odd:border-l-0 max-lg:odd:pl-0 sm:py-8 sm:pl-8">
          <p className="text-4xl font-semibold tracking-tighter tabular-nums sm:text-6xl">
            <Counter value={s.value} suffix={s.suffix} />
          </p>
          <p className="mt-1 text-xs font-medium text-muted-foreground sm:mt-2 sm:text-sm">{s.label}</p>
        </div>
      ))}
    </div>
  )
}
