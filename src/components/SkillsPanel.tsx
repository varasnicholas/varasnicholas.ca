import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { Award, Wrench } from 'lucide-react'
import { certifications, skillGroups } from '@/data/skills'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Reveal } from './Reveal'

const label = 'flex items-center gap-2 text-sm font-semibold tracking-[0.16em] text-highlight uppercase'

/** Full skills list, one category at a time behind tabs. */
export function SkillsCard() {
  const [active, setActive] = useState(0)
  const group = skillGroups[active]
  return (
    <Reveal>
      <Card className="p-5 sm:p-6">
        <p className={label}>
          <Wrench className="size-4" /> Skills
        </p>
        <LayoutGroup id="skill-tabs">
          <div className="mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label="Skill categories">
            {skillGroups.map((g, i) => (
              <button
                key={g.label}
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={cn(
                  'relative cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  i === active ? 'border-transparent text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {i === active && (
                  <motion.span layoutId="skill-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{g.label}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={group.label}
            role="tabpanel"
            className="mt-5 space-y-4"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {group.sections.map((s, i) => (
              <div key={s.name ?? i}>
                {s.name && <p className="mb-2 text-sm font-medium">{s.name}</p>}
                <div className="flex flex-wrap gap-1.5">
                  {s.items.map((item) => (
                    <Badge key={item} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </Card>
    </Reveal>
  )
}

export function CertificationsCard() {
  return (
    <Reveal>
      <Card className="p-5 sm:p-6">
        <p className={label}>
          <Award className="size-4" /> Licences & certifications
        </p>
        <ul className="mt-4 divide-y">
          {certifications.map((c) => (
            <li key={c.name} className="py-3 first:pt-0 last:pb-0">
              <p className="font-medium">{c.name}</p>
              <p className="text-sm text-muted-foreground">{c.issuer}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Issued {c.issued}
                {c.expires && <> · Expires {c.expires}</>}
              </p>
            </li>
          ))}
        </ul>
      </Card>
    </Reveal>
  )
}
