import { useState } from 'react'
import { ArrowUpRight, Mail } from 'lucide-react'
import { site } from '@/data/site'
import { decodeEmail } from '@/lib/email'
import { cn, noWidow } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { Magnetic } from './Magnetic'
import { Reveal } from './Reveal'
import { track } from '@/lib/analytics'
import { openConsentSettings } from './ConsentBanner'

export function Contact() {
  // The address is only decoded on click, so scrapers reading the page never see it.
  const [email, setEmail] = useState<string | null>(null)
  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border bg-card px-5 py-14 text-center sm:px-6 sm:py-28">
          <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <div className="absolute top-0 left-1/3 h-64 w-[28rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute top-0 left-2/3 h-64 w-[28rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-highlight/20 blur-3xl" />
          <div className="relative">
            <p className="text-sm font-semibold tracking-[0.16em] text-highlight uppercase">Contact</p>
            <h2 className="mx-auto mt-5 max-w-3xl text-4xl leading-[1] font-semibold tracking-tighter text-balance sm:text-7xl">
              Got something that needs <span className="text-gradient">building?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-pretty text-muted-foreground sm:mt-6 sm:text-lg">
              {noWidow('A robot, an app, a brand, or something that doesn’t fit a category. Tell me about it.')}
            </p>
            <div className="mt-8 sm:mt-10">
              <Magnetic>
                <button
                  type="button"
                  className={cn(buttonVariants({ size: 'lg' }), 'h-12 max-w-full rounded-full px-5 text-sm sm:h-14 sm:px-8 sm:text-lg')}
                  onClick={() => {
                    const address = decodeEmail()
                    track('email_clicked')
                    setEmail(address)
                    window.location.href = `mailto:${address}`
                  }}
                >
                  <Mail /> {email ?? 'Email me'}
                </button>
              </Magnetic>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" onClick={() => track('social_link_clicked', { network: s.label })} className={buttonVariants({ variant: 'outline' })}>
                  {s.label} <ArrowUpRight />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 pt-6 pb-20 text-xs text-muted-foreground sm:px-6 sm:pb-6">
        <p>
          © {new Date().getFullYear()} {site.brand}
        </p>
        <button type="button" onClick={openConsentSettings} className="cursor-pointer underline-offset-4 hover:text-foreground hover:underline">
          Analytics settings
        </button>
        <p>Designed &amp; built by Nicholas Varas · React, Motion, Three.js</p>
      </div>
    </footer>
  )
}
