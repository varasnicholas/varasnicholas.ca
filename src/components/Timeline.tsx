import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Download } from 'lucide-react'
import { experience } from '@/data/experience'
import { site } from '@/data/site'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Reveal, SectionHeading } from './Reveal'
import { CertificationsCard, SkillsCard } from './SkillsPanel'
import { noWidow } from '@/lib/utils'
import { track } from '@/lib/analytics'

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  return (
    <section id="experience" className="border-y bg-muted/40 backdrop-blur-[2px]">
      <div className="mx-auto grid max-w-7xl gap-x-16 px-4 py-16 sm:px-6 md:py-32 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-5 max-lg:mb-10">
          <SectionHeading
            kicker="Experience"
            title={
              <>
                The résumé, <span className="text-gradient">in motion.</span>
              </>
            }
            lead="Founder, engineer, product owner. Work, ventures, education and community, newest first, with my full skill set and certifications. Download the two-page résumé, or the full CV with every role, project and skill in detail."
          />
          {(site.resumeUrl || site.cvUrl) && (
            <div className="-mt-3 flex flex-wrap gap-2 md:-mt-7">
              {site.resumeUrl && (
                <a href={site.resumeUrl} download onClick={() => track('resume_downloaded', { version: 'resume' })} className={buttonVariants({ variant: 'outline' })}>
                  <Download /> Résumé
                </a>
              )}
              {site.cvUrl && (
                <a href={site.cvUrl} download onClick={() => track('resume_downloaded', { version: 'full_cv' })} className={buttonVariants({ variant: 'outline' })}>
                  <Download /> Full CV
                </a>
              )}
            </div>
          )}
          <SkillsCard />
          <CertificationsCard />
        </div>
        <div ref={ref} className="relative pl-8 sm:pl-10">
          <div className="absolute top-2 bottom-2 left-[5px] w-px bg-border" />
          <motion.div className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-gradient-to-b from-primary to-highlight" style={{ scaleY: progress }} />
          <div className="space-y-5">
            {experience.map((r, i) => (
              <Reveal key={i} className="relative">
                <span className="absolute top-7 -left-8 size-[11px] rounded-full border-2 border-primary bg-background sm:-left-10" />
                <Card className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold tracking-[0.16em] text-highlight uppercase">{r.period}</p>
                    <Badge>{r.type}</Badge>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight sm:text-xl">{r.title}</h3>
                  <p className="text-muted-foreground">{r.org}</p>
                  <p className="mt-3 text-sm text-pretty text-muted-foreground">{noWidow(r.summary)}</p>
                  {r.highlights.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {r.highlights.map((h) => (
                        <Badge key={h} variant="secondary">
                          {h}
                        </Badge>
                      ))}
                    </div>
                  )}
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
