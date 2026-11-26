import type { DisciplineId } from '@/data/disciplines'
import { disciplineById } from '@/data/disciplines'
import { cn } from '@/lib/utils'

/**
 * Generated blueprint-style cover art, used when a project has no `cover` image.
 * Deterministic per slug, themed per primary discipline.
 */

function rng(seed: string) {
  let h = 2166136261
  for (const c of seed) {
    h ^= c.charCodeAt(0)
    h = Math.imul(h, 16777619)
  }
  return () => {
    h += 0x6d2b79f5
    let t = h
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Draw = (r: () => number, c: string) => React.ReactNode

const art: Record<DisciplineId, Draw> = {
  robotics: (r, c) => {
    const a1 = -Math.PI / 2 - 0.5 + r() * 0.5
    const a2 = a1 + 0.9 + r() * 0.6
    const j1 = [150 + Math.cos(a1) * 95, 240 + Math.sin(a1) * 95]
    const j2 = [j1[0] + Math.cos(a2) * 100, j1[1] + Math.sin(a2) * 100]
    return (
      <>
        <path d={`M40 240 A110 190 0 0 1 360 240`} strokeDasharray="3 7" opacity=".4" />
        <rect x="118" y="240" width="64" height="26" rx="4" fill={c} fillOpacity=".12" />
        <line x1="150" y1="240" x2={j1[0]} y2={j1[1]} strokeWidth="12" strokeLinecap="round" opacity=".35" />
        <line x1={j1[0]} y1={j1[1]} x2={j2[0]} y2={j2[1]} strokeWidth="9" strokeLinecap="round" opacity=".35" />
        <line x1="150" y1="240" x2={j1[0]} y2={j1[1]} />
        <line x1={j1[0]} y1={j1[1]} x2={j2[0]} y2={j2[1]} />
        {[[150, 240], j1, j2].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 2 ? 6 : 10} fill="#0a0e13" strokeWidth="2" />
        ))}
        <g transform={`translate(${j2[0] + 34} ${j2[1] + 22})`} opacity=".8">
          <circle r="13" strokeDasharray="4 4" />
          <path d="M-20 0H20M0-20V20" />
        </g>
      </>
    )
  },
  uiux: (r, c) => {
    const card = 96 + r() * 30
    return (
      <>
        <rect x="56" y="44" width="288" height="212" rx="12" fill={c} fillOpacity=".05" />
        <path d="M56 74H344" opacity=".5" />
        <rect x="74" y="88" width="64" height="150" rx="6" fill={c} fillOpacity=".08" />
        {[100, 118, 136, 154].map((y, i) => (
          <rect key={y} x="84" y={y} width={i === 1 ? 44 : 34} height="6" rx="3" fill={c} stroke="none" opacity={i === 1 ? 1 : 0.4} />
        ))}
        <rect x="152" y="88" width="174" height={card - 40} rx="8" fill={c} fillOpacity=".14" />
        <rect x="152" y={card + 58} width="82" height="56" rx="8" />
        <rect x="244" y={card + 58} width="82" height="56" rx="8" />
        <rect x="166" y={card + 4} width="70" height="20" rx="10" fill={c} stroke="none" />
        <path d={`M${250 + r() * 40} ${card + 30}l14 34 6-13 13-6z`} fill="#fff" stroke="#0a0e13" strokeLinejoin="round" />
      </>
    )
  },
  software: (r, c) => (
    <>
      <rect x="60" y="50" width="280" height="200" rx="10" fill={c} fillOpacity=".05" />
      <path d="M60 78H340" opacity=".5" />
      {[76, 90, 104].map((x) => (
        <circle key={x} cx={x} cy="64" r="3.5" fill={c} stroke="none" opacity=".7" />
      ))}
      {Array.from({ length: 8 }, (_, i) => {
        const indent = Math.floor(r() * 3) * 18
        const w = 50 + r() * 120
        const w2 = r() > 0.5 ? 20 + r() * 50 : 0
        return (
          <g key={i} stroke="none" fill={c}>
            <rect x={82 + indent} y={96 + i * 18} width={w} height="6" rx="3" opacity={i % 3 === 0 ? 0.9 : 0.35} />
            {w2 > 0 && <rect x={82 + indent + w + 8} y={96 + i * 18} width={w2} height="6" rx="3" opacity=".6" fill="#fff" />}
          </g>
        )
      })}
    </>
  ),
  design: (r, c) => {
    const o = r() * 30
    return (
      <g stroke="none">
        <circle cx={150 + o} cy="130" r="78" fill={c} opacity=".9" />
        <rect x={190 - o} y="110" width="130" height="130" fill="#fff" opacity=".14" />
        <path d={`M${90 + o} 250L${170 + o} 110L${250 + o} 250Z`} fill="none" stroke="#fff" strokeWidth="1.5" />
        <rect x="300" y="50" width="40" height="40" fill={c} opacity=".35" />
        <text x="62" y="78" fontSize="34" fontWeight="700" fill="#fff" fontFamily="sans-serif">
          Aa
        </text>
      </g>
    )
  },
  modeling: (r, c) => {
    const iso = (x: number, y: number, z: number) => `${(200 + (x - y) * 30).toFixed(1)} ${(205 + (x + y) * 15 - z * 30).toFixed(1)}`
    const box = (x: number, y: number, w: number, d: number, h: number, key: number) => (
      <g key={key}>
        <path d={`M${iso(x, y, h)}L${iso(x + w, y, h)}L${iso(x + w, y + d, h)}L${iso(x, y + d, h)}Z`} fill={c} fillOpacity=".18" />
        <path d={`M${iso(x, y + d, h)}L${iso(x + w, y + d, h)}L${iso(x + w, y + d, 0)}L${iso(x, y + d, 0)}Z`} fill={c} fillOpacity=".06" />
        <path d={`M${iso(x + w, y, h)}L${iso(x + w, y + d, h)}L${iso(x + w, y + d, 0)}L${iso(x + w, y, 0)}Z`} fill={c} fillOpacity=".1" />
      </g>
    )
    return (
      <>
        <path d={`M${iso(-3, 3, 0)}L${iso(3, 3, 0)}L${iso(3, -3, 0)}L${iso(-3, -3, 0)}Z`} strokeDasharray="3 6" opacity=".4" />
        {box(-2, -2, 2, 2, 1 + r() * 2.5, 0)}
        {box(0.4, -1.6, 1.6, 2.2, 0.8 + r() * 1.5, 1)}
        {box(-1.5, 0.6, 2.6, 1.6, 0.6 + r() * 1.2, 2)}
      </>
    )
  },
  motion: (r, c) => (
    <>
      {[0, 1, 2].map((i) => {
        const y1 = 190 - i * 40 + r() * 20
        const y2 = 70 + i * 30 + r() * 20
        return <path key={i} d={`M50 ${y1}C150 ${y1} 180 ${y2} 350 ${y2}`} opacity={1 - i * 0.28} />
      })}
      <path d="M50 232H350" opacity=".4" />
      {Array.from({ length: 6 }, (_, i) => {
        const x = 62 + i * 52 + r() * 20
        return <path key={i} d={`M${x} 225l7 7l-7 7l-7-7Z`} fill={c} stroke="none" opacity={i % 2 ? 0.5 : 1} />
      })}
      <path d="M186 124v52l44-26Z" fill={c} fillOpacity=".2" strokeLinejoin="round" />
    </>
  ),
  games: (r, c) => {
    const cells: React.ReactNode[] = []
    for (let y = 0; y < 8; y++)
      for (let x = 0; x < 4; x++)
        if (r() > 0.42 || (y > 1 && y < 6 && x > 1)) {
          const o = r() > 0.75 ? 0.45 : 0.95
          cells.push(
            <rect key={`${x}-${y}`} x={128 + x * 18} y={70 + y * 18} width="17" height="17" opacity={o} />,
            <rect key={`m${x}-${y}`} x={128 + (7 - x) * 18} y={70 + y * 18} width="17" height="17" opacity={o} />,
          )
        }
    return (
      <g stroke="none" fill={c}>
        {cells}
        {Array.from({ length: 16 }, (_, i) => (
          <rect key={i} x={58 + i * 18} y={236} width="17" height="6" opacity={i % 2 ? 0.25 : 0.5} />
        ))}
        {[0, 1, 2].map((i) => (
          <path key={i} d="M0 4l4-4l4 4l4-4l4 4v5l-8 8l-8-8Z" transform={`translate(${296 + i * 20} 52) scale(.8)`} fill="#fff" opacity={i === 2 ? 0.25 : 0.85} />
        ))}
      </g>
    )
  },
  pm: (r, c) => (
    <>
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M${70 + i * 52} 50V250`} opacity=".18" />
      ))}
      {Array.from({ length: 6 }, (_, i) => {
        const x = 62 + i * 36 + r() * 24
        const w = 60 + r() * 90
        return <rect key={i} x={x} y={62 + i * 31} width={Math.min(w, 345 - x)} height="16" rx="8" fill={c} fillOpacity={i % 2 ? 0.25 : 0.7} stroke="none" />
      })}
      <path d="M226 42V258" stroke="#fff" strokeDasharray="4 4" />
      <circle cx="226" cy="42" r="4" fill="#fff" stroke="none" />
    </>
  ),
  music: (r, c) => (
    <g stroke="none" fill={c}>
      {Array.from({ length: 34 }, (_, i) => {
        const h = 14 + Math.abs(Math.sin(i * 0.55 + r() * 2)) * 110 * (0.5 + r() * 0.5)
        return <rect key={i} x={50 + i * 9} y={150 - h / 2} width="5" height={h} rx="2.5" opacity={i % 3 ? 0.55 : 1} />
      })}
      <rect x="50" y="236" width="300" height="3" rx="1.5" opacity=".3" />
      <circle cx={90 + r() * 200} cy="237.5" r="7" fill="#fff" />
    </g>
  ),
  writing: (r, c) => (
    <>
      <rect x="92" y="44" width="216" height="212" rx="6" fill={c} fillOpacity=".06" />
      <g stroke="none" fill={c}>
        <rect x="116" y="72" width={90 + r() * 60} height="10" rx="5" />
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x="116" y={104 + i * 17} width={i === 7 ? 60 + r() * 50 : 130 + r() * 38} height="5" rx="2.5" opacity=".45" />
        ))}
      </g>
      <path d="M262 232l44-44 12 12-44 44-17 5z" fill="#0a0e13" stroke="#fff" strokeLinejoin="round" />
    </>
  ),
  fabrication: (r, c) => {
    const layers = 13
    return (
      <>
        {Array.from({ length: layers }, (_, i) => {
          const w = 150 - Math.abs(i - 4) * (8 + r() * 4)
          return <rect key={i} x={200 - w / 2} y={236 - i * 11} width={w} height="8" rx="4" fill={c} fillOpacity={0.12 + (i / layers) * 0.4} />
        })}
        <path d="M70 246H330" />
        <path d="M60 60H340" opacity=".5" />
        <rect x="178" y="48" width="44" height="30" rx="4" fill="#0a0e13" stroke="#fff" />
        <path d="M192 78h16l-8 14z" fill="#fff" stroke="none" />
      </>
    )
  },
  apparel: (r, c) => (
    <>
      <path
        d="M152 62L112 76 60 126l34 36 24-20v108h164V142l24 20 34-36-52-50-40-14q-16 26-48 26t-48-26z"
        fill={c}
        fillOpacity=".1"
        strokeLinejoin="round"
      />
      <circle cx="200" cy={150 + r() * 20} r="26" fill={c} stroke="none" opacity=".9" />
      <path d="M118 236H282" strokeDasharray="3 5" opacity=".6" />
    </>
  ),
}

export function ProjectArt({ slug, discipline, className }: { slug: string; discipline: DisciplineId; className?: string }) {
  const color = disciplineById[discipline].color
  const id = `grid-${slug}`
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={cn('size-full bg-[#0a0e13]', className)} role="img" aria-label="">
      <defs>
        <pattern id={id} width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M25 0H0V25" fill="none" stroke={color} strokeOpacity=".09" />
        </pattern>
        <radialGradient id={`${id}-g`} cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor={color} stopOpacity=".16" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id})`} />
      <rect width="400" height="300" fill={`url(#${id}-g)`} />
      <g fill="none" stroke={color} strokeWidth="1.5">
        {art[discipline](rng(slug), color)}
      </g>
    </svg>
  )
}
