import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Contact } from '@/components/Contact'
import { DesignCarousel } from '@/components/DesignCarousel'
import { Disciplines } from '@/components/Disciplines'
import { Hero } from '@/components/Hero'
import { Marquee } from '@/components/Marquee'
import { Stats } from '@/components/Stats'
import { Talks } from '@/components/Talks'
import { Timeline } from '@/components/Timeline'
import { Ventures } from '@/components/Ventures'
import { Work, type Filter } from '@/components/Work'

export default function Home() {
  const [filter, setFilter] = useState<Filter>('all')
  const { hash, key } = useLocation()

  // Scroll to #section links, including ones followed from a project page.
  useEffect(() => {
    if (!hash) {
      // Arriving without a section link (e.g. the logo from a project page) starts at the hero.
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60)
    return () => clearTimeout(t)
  }, [hash, key])

  return (
    <main>
      <Hero />
      <Marquee />
      <Stats />
      <div className="border-t" />
      <Ventures />
      <Disciplines
        onSelect={(id) => {
          setFilter(id)
          document.getElementById('work')?.scrollIntoView()
        }}
      />
      <Work filter={filter} onFilter={setFilter} />
      <DesignCarousel />
      <Talks />
      <Timeline />
      <Contact />
    </main>
  )
}
