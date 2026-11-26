import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { disciplineById } from '@/data/disciplines'
import { projectBySlug, projects, type Media } from '@/data/projects'
import { site } from '@/data/site'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { Reveal } from '@/components/Reveal'
import { ProjectCover } from '@/components/Work'
import NotFound from './NotFound'
import { noWidow } from '@/lib/utils'
import { track } from '@/lib/analytics'

const ease = [0.22, 1, 0.36, 1] as const

function MediaItem({ m }: { m: Media }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-xl border bg-muted">
        {m.type === 'image' &&
          (m.bg ? (
            <div className="grid aspect-[16/7] place-items-center p-8" style={{ background: m.bg }}>
              <img src={m.src} alt={m.alt} loading="lazy" className="max-h-full w-auto max-w-[70%] object-contain" />
            </div>
          ) : (
            <img src={m.src} alt={m.alt} loading="lazy" className="w-full" />
          ))}
        {m.type === 'video' && (
          <video src={m.src} poster={m.poster} controls playsInline preload="none" className="w-full" onPlay={() => track('project_video_played', { video: m.src })} />
        )}
        {m.type === 'youtube' && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${m.id}`}
            title={m.caption ?? 'Video'}
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="aspect-video w-full"
          />
        )}
      </div>
      {m.caption && <figcaption className="mt-2 text-sm text-muted-foreground">{m.caption}</figcaption>}
    </figure>
  )
}

/** Keyed by slug so moving between projects remounts the page and replays its entrance animations. */
export default function ProjectPage() {
  const { slug = '' } = useParams()
  return <ProjectView key={slug} slug={slug} />
}

function ProjectView({ slug }: { slug: string }) {
  const project = projectBySlug(slug)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (project) document.title = `${project.title} - ${site.brand}`
    return () => {
      document.title = `${site.brand} - Engineer · Designer · Founder`
    }
  }, [project])

  if (!project) return <NotFound />

  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const meta = [
    ...(project.orgs?.length ? [[project.orgs.length > 1 ? 'Organizations' : 'Organization', project.orgs.join(' · ')]] : []),
    ['Role', project.role],
    ['Year', project.year],
    ['Tools & skills', project.tools.join(' · ')],
  ]

  return (
    <main className="pt-16">
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 md:pt-16">
        <Link to={{ pathname: '/', hash: '#work' }} className={buttonVariants({ variant: 'ghost', className: '-ml-3 text-muted-foreground' })}>
          <ArrowLeft /> All work
        </Link>

        <motion.div
          className="mt-8 flex flex-wrap gap-1.5"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          {project.disciplines.map((id) => (
            <Badge key={id}>
              <span className="size-1.5 rounded-full" style={{ background: disciplineById[id].color }} />
              {disciplineById[id].name}
            </Badge>
          ))}
          {project.tags?.map((t) => (
            <Badge key={t} variant="secondary">
              {t}
            </Badge>
          ))}
        </motion.div>

        <h1 className="mt-6 max-w-5xl overflow-hidden pb-2 text-4xl leading-[1] font-semibold tracking-tighter text-balance sm:text-7xl lg:text-8xl">
          <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease }}>
            {project.title}
          </motion.span>
        </h1>
        <motion.p
          className="mt-4 max-w-2xl text-base text-pretty text-muted-foreground sm:mt-6 sm:text-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease }}
        >
          {noWidow(project.summary)}
        </motion.p>

        <motion.dl
          className="mt-10 grid gap-x-10 gap-y-6 border-y py-6 sm:grid-cols-2 lg:grid-cols-[1fr_1.3fr_0.6fr_1.6fr]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt className="text-sm font-semibold tracking-[0.16em] text-highlight uppercase">{k}</dt>
              <dd className="mt-1.5">{v}</dd>
            </div>
          ))}
        </motion.dl>

        <motion.div
          className="mt-10 aspect-[16/9] overflow-hidden rounded-2xl border"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
        >
          <ProjectCover project={project} />
        </motion.div>

        <div className="grid gap-x-16 gap-y-10 py-12 sm:py-20 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <h2 className="text-sm font-semibold tracking-[0.16em] text-highlight uppercase">Overview</h2>
            <div className="mt-5 space-y-5 text-base text-pretty sm:text-lg">
              {project.overview.map((p, i) => (
                <p key={i}>{noWidow(p)}</p>
              ))}
            </div>
            {project.links && (
              <div className="mt-8 flex flex-wrap gap-2">
                {project.links.map((l) =>
                  l.href.startsWith('/') ? (
                    <Link key={l.href} to={l.href} className={buttonVariants({ variant: 'outline' })}>
                      {l.label} <ArrowRight />
                    </Link>
                  ) : (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={buttonVariants({ variant: 'outline' })}>
                      {l.label} <ArrowUpRight />
                    </a>
                  ),
                )}
              </div>
            )}
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-sm font-semibold tracking-[0.16em] text-highlight uppercase">Highlights</h2>
            <ul className="mt-5 space-y-3">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                    <Check className="size-3" />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {project.gallery.length > 0 && (
          <Reveal>
            <h2 className="text-sm font-semibold tracking-[0.16em] text-highlight uppercase">Gallery</h2>
            <div className="mt-5 grid gap-5 md:grid-cols-2 [&>*:first-child]:md:col-span-2">
              {project.gallery.map((m, i) => (
                <MediaItem key={i} m={m} />
              ))}
            </div>
          </Reveal>
        )}
      </div>

      <Link to={`/work/${next.slug}`} className="group mt-16 block border-t sm:mt-24 transition-colors hover:bg-muted/40">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-10 sm:px-6 md:py-20">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-highlight uppercase">Next project</p>
            <p className="mt-3 text-2xl font-semibold tracking-tighter sm:text-6xl">{next.title}</p>
          </div>
          <span className="grid size-14 shrink-0 place-items-center rounded-full border transition-all duration-300 group-hover:translate-x-2 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground sm:size-20">
            <ArrowRight className="size-6" />
          </span>
        </div>
      </Link>
    </main>
  )
}
