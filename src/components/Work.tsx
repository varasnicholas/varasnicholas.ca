import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { disciplineById, disciplines, type DisciplineId } from '@/data/disciplines'
import { projects, type Project } from '@/data/projects'
import { cn, noWidow } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { ProjectArt } from './ProjectArt'
import { SectionHeading } from './Reveal'
import { track } from '@/lib/analytics'

export type Filter = DisciplineId | 'all'

export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  // Generated blueprint art stands in if the cover is missing or fails to load.
  const [failed, setFailed] = useState(false)
  return project.cover && !failed ? (
    <img src={project.cover} alt="" loading="lazy" onError={() => setFailed(true)} className={cn('size-full object-cover', className)} />
  ) : (
    <ProjectArt slug={project.slug} discipline={project.disciplines[0]} className={className} />
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/work/${project.slug}`}
        className="group block h-full overflow-hidden rounded-xl border bg-card shadow-sm transition-[translate,border-color,box-shadow] duration-300 outline-none hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="relative aspect-[4/3] overflow-hidden border-b">
          <ProjectCover project={project} className="transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
          <div className="absolute inset-x-3 top-3 flex items-center justify-between">
            <Badge className="border-white/15 bg-black/50 text-white/80">{project.year}</Badge>
          </div>
          <span className="absolute right-3 bottom-3 grid size-9 translate-y-2 place-items-center rounded-full bg-primary text-primary-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
        <div className="p-5">
          <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
          <p className="mt-1.5 text-sm text-pretty text-muted-foreground">{noWidow(project.summary)}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.disciplines.map((id) => (
              <Badge key={id} variant="secondary">
                <span className="size-1.5 rounded-full" style={{ background: disciplineById[id].color }} />
                {disciplineById[id].short}
              </Badge>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export function Work({ filter, onFilter }: { filter: Filter; onFilter: (f: Filter) => void }) {
  const shown = filter === 'all' ? projects : projects.filter((p) => p.disciplines.includes(filter))
  const tabs: { id: Filter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: projects.length },
    ...disciplines
      .map((d) => ({ id: d.id as Filter, label: d.short, count: projects.filter((p) => p.disciplines.includes(d.id)).length }))
      .filter((t) => t.count > 0),
  ]

  return (
    <section id="work" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-32">
      <SectionHeading
        kicker="Selected work"
        title={
          <>
            Things I&rsquo;ve <span className="text-gradient">designed, built and shipped.</span>
          </>
        }
      />
      <LayoutGroup>
        <div className="mb-8 flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects by discipline">
          {tabs.map((t) => {
            const active = filter === t.id
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={active}
                onClick={() => {
                  onFilter(t.id)
                  track('work_filter_changed', { filter: t.id })
                }}
                className={cn(
                  'relative cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  active ? 'border-transparent text-primary-foreground' : 'bg-background/70 text-muted-foreground backdrop-blur hover:text-foreground',
                )}
              >
                {active && (
                  <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">
                  {t.label} <span className="ml-1 text-xs opacity-60">{t.count}</span>
                </span>
              </button>
            )
          })}
        </div>
        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </section>
  )
}
