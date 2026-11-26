import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { ventures, type Venture } from '@/data/ventures'
import { useIsDark } from '@/lib/theme'
import { noWidow, trackPointer } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Reveal, SectionHeading } from './Reveal'
import { track } from '@/lib/analytics'

/** Animated grow tower with a scanning beam - Moduleaf. */
function FarmArt({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 400 220" className="size-full" fill="none" stroke={color} strokeWidth="1.5">
      {[0, 1, 2].map((row) => (
        <g key={row} transform={`translate(0 ${40 + row * 56})`}>
          <path d="M60 40H340" />
          <path d="M60 40v8M340 40v8" opacity=".5" />
          {Array.from({ length: 8 }, (_, i) => (
            <motion.g
              key={i}
              style={{ transformOrigin: `${82 + i * 34}px 40px` }}
              initial={{ scale: 0.3 }}
              whileInView={{ scale: [0.3, 1, 1, 0.3] }}
              transition={{ duration: 7, times: [0, 0.4, 0.9, 1], repeat: Infinity, delay: (i * 0.35 + row * 1.1) % 5 }}
            >
              <path d={`M${82 + i * 34} 40v-14`} />
              <path d={`M${82 + i * 34} 28c-9-1-12-8-11-14c8 0 12 6 11 14Z`} fill={color} fillOpacity=".25" />
              <path d={`M${82 + i * 34} 32c8-1 11-7 10-12c-7 0-11 5-10 12Z`} fill={color} fillOpacity=".25" />
            </motion.g>
          ))}
        </g>
      ))}
      <path d="M60 24V200M340 24V200" opacity=".5" />
      <motion.g animate={{ y: [0, 150, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M48 34H352" stroke="#fff" strokeOpacity=".8" />
        <rect x="48" y="34" width="304" height="18" fill={color} fillOpacity=".08" stroke="none" />
        <rect x="334" y="27" width="22" height="14" rx="3" fill="#0a0e13" />
      </motion.g>
    </svg>
  )
}

/** Makers and customers exchanging jobs over a local network - Makerleaf. */
function NetworkArt({ color }: { color: string }) {
  const nodes: [number, number][] = [
    [200, 110], [80, 60], [320, 56], [90, 170], [316, 168], [200, 30], [200, 194],
  ]
  const links = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [2, 5], [3, 6], [4, 6], [1, 3], [2, 4]]
  return (
    <svg viewBox="0 0 400 220" className="size-full" fill="none" stroke={color} strokeWidth="1.5">
      {links.map(([a, b], i) => (
        <g key={i}>
          <line x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} opacity=".35" />
          <motion.circle
            r="3.5"
            fill="#fff"
            stroke="none"
            initial={{ cx: nodes[a][0], cy: nodes[a][1], opacity: 0 }}
            whileInView={{ cx: [nodes[a][0], nodes[b][0]], cy: [nodes[a][1], nodes[b][1]], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.45, repeatDelay: 1.6, ease: 'easeInOut' }}
          />
        </g>
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          {i === 0 && (
            // Radius and opacity are driven by one shared SVG clock so they can never drift
            // out of step (which showed up as a brief solid ring between pulses).
            <circle cx={x} cy={y} r="20" opacity="0">
              <animate attributeName="r" values="20;40" dur="2.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.7;0" dur="2.2s" repeatCount="indefinite" />
            </circle>
          )}
          <circle cx={x} cy={y} r={i === 0 ? 20 : 11} fill="#0a0e13" />
          <circle cx={x} cy={y} r={i === 0 ? 8 : 4} fill={color} stroke="none" />
        </g>
      ))}
    </svg>
  )
}

function VentureCard({ v, delay }: { v: Venture; delay: number }) {
  const dark = useIsDark()
  return (
    <Reveal delay={delay}>
      <Card className="group relative h-full overflow-hidden" onPointerMove={trackPointer}>
        <div className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="relative aspect-[20/11] border-b bg-[#0a0e13]">{v.art === 'farm' ? <FarmArt color={v.color} /> : <NetworkArt color={v.color} />}</div>
        <div className="relative p-5 sm:p-8">
          <Badge>
            <span className="size-1.5 rounded-full" style={{ background: v.color }} />
            {v.kicker}
          </Badge>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <h3 className="text-4xl font-semibold tracking-tighter sm:text-5xl">
              {v.logo ? <img src={dark ? v.logo.dark : v.logo.light} alt={v.name} className="h-9 w-auto sm:h-14" /> : v.name}
            </h3>
            <p className="text-sm font-semibold tracking-[0.16em] text-highlight uppercase">{v.role}</p>
          </div>
          <p className="mt-3 text-lg font-medium tracking-tight sm:text-xl">{noWidow(v.headline)}</p>
          <p className="mt-3 text-sm text-pretty text-muted-foreground sm:text-base">{noWidow(v.description)}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {v.tags.map((t) => (
              <Badge key={t} variant="secondary">
                {t}
              </Badge>
            ))}
          </div>
          <a href={v.url} target="_blank" rel="noreferrer" onClick={() => track('venture_site_visited', { venture: v.name })} className={buttonVariants({ variant: 'outline', className: 'mt-7' })}>
            Visit {v.url.replace(/^https?:\/\/|\/$/g, '')}
            <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </Card>
    </Reveal>
  )
}

export function Ventures() {
  return (
    <section id="ventures" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-32">
      <SectionHeading
        kicker="Ventures"
        title={
          <>
            Two companies, <span className="text-gradient">built from scratch.</span>
          </>
        }
        lead="I co-founded and lead both as CEO - setting direction, and still getting my hands dirty on the engineering and design."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {ventures.map((v, i) => (
          <VentureCard key={v.name} v={v} delay={i * 0.12} />
        ))}
      </div>
    </section>
  )
}
