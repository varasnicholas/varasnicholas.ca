import { ArrowRight, Bot, Box, Clapperboard, CodeXml, Gamepad2, Layers, Music, PenLine, PanelsTopLeft, PenTool, Shirt, SquareKanban } from 'lucide-react'
import { disciplines, type DisciplineId } from '@/data/disciplines'
import { projects } from '@/data/projects'
import { cn, noWidow, trackPointer } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Reveal, SectionHeading } from './Reveal'

export const disciplineIcons: Record<DisciplineId, typeof Bot> = {
  robotics: Bot,
  uiux: PanelsTopLeft,
  software: CodeXml,
  design: PenTool,
  modeling: Box,
  motion: Clapperboard,
  games: Gamepad2,
  pm: SquareKanban,
  music: Music,
  writing: PenLine,
  fabrication: Layers,
  apparel: Shirt,
}

export function Disciplines({ onSelect }: { onSelect: (id: DisciplineId) => void }) {
  return (
    <section id="disciplines" className="border-y bg-muted/40 backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-32">
        <SectionHeading
          kicker="Disciplines"
          title={
            <>
              One person, <span className="text-gradient">the whole stack.</span>
            </>
          }
          lead="Hardware, software and design usually live in different departments. I work across all of them - pick one to see the projects."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {disciplines.map((d, i) => {
            const Icon = disciplineIcons[d.id]
            const count = projects.filter((p) => p.disciplines.includes(d.id)).length
            // With projects: filter the Work grid. Without: follow the card's own link, if it has one.
            const go = count > 0 ? () => onSelect(d.id) : d.link ? () => document.getElementById(d.link!.section)?.scrollIntoView() : undefined
            return (
              <Reveal key={d.id} delay={(i % 4) * 0.07}>
                <Card
                  role={go ? 'button' : undefined}
                  tabIndex={go ? 0 : undefined}
                  onClick={go}
                  onKeyDown={go && ((e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), go()))}
                  onPointerMove={trackPointer}
                  className={cn(
                    'group relative flex h-full flex-col overflow-hidden p-5 transition-[translate,border-color] duration-300 outline-none sm:p-6',
                    go && 'cursor-pointer hover:-translate-y-1 hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring',
                  )}
                >
                  <div className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="relative flex items-start justify-between">
                    <span
                      // Light theme: the discipline colour is darkened so the icon reads on white.
                      // Dark theme: the colour is used as-is.
                      className="grid size-11 place-items-center rounded-lg border border-[color-mix(in_oklab,var(--c)_55%,transparent)] bg-[color-mix(in_oklab,var(--c)_14%,transparent)] text-[color-mix(in_oklab,var(--c)_58%,black)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[8deg] dark:border-[color-mix(in_oklab,var(--c)_25%,transparent)] dark:bg-[color-mix(in_oklab,var(--c)_8%,transparent)] dark:text-[var(--c)]"
                      style={{ '--c': d.color } as React.CSSProperties}
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="text-xs text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="relative mt-5 text-xl font-semibold tracking-tight">{d.name}</h3>
                  <p className="relative mt-2 text-sm text-pretty text-muted-foreground">{noWidow(d.blurb)}</p>
                  <div className="relative mt-4 flex flex-wrap gap-1.5">
                    {d.skills.slice(0, 4).map((s) => (
                      <Badge key={s} variant="secondary">
                        {s}
                      </Badge>
                    ))}
                  </div>
                  <p className={cn('relative mt-auto flex items-center gap-1.5 pt-6 text-sm font-medium', !go && 'text-muted-foreground')}>
                    {count > 0 ? `${count} project${count === 1 ? '' : 's'}` : (d.link?.label ?? 'Projects coming soon')}
                    {go && <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-1" />}
                  </p>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
