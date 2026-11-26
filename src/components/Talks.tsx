import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Play, X } from 'lucide-react'
import { talks, type Talk } from '@/data/talks'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Reveal, SectionHeading } from './Reveal'
import { track } from '@/lib/analytics'

function TalkPreview({ talk, onPlay }: { talk: Talk; onPlay: () => void }) {
  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={`Play video: ${talk.title}`}
      className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-2xl border text-left shadow-2xl shadow-primary/10 outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <img
        src={talk.thumbnail}
        alt=""
        loading="lazy"
        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      {/* play button with pulsing rings */}
      <span className="absolute top-1/2 left-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center sm:size-24">
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            className="absolute inset-0 rounded-full border border-white/60"
            animate={{ scale: [1, 1.7], opacity: [0.7, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: i * 1.1, ease: 'easeOut' }}
          />
        ))}
        <span className="grid size-full place-items-center rounded-full bg-primary text-primary-foreground shadow-xl transition-transform duration-300 group-hover:scale-110">
          <Play className="size-8 translate-x-0.5 fill-current sm:size-9" />
        </span>
      </span>

      {/* The thumbnail already carries the talk title, so only a small label is added. */}
      <span className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
        <Badge className="border-white/20 bg-black/60 px-3 py-1 text-sm text-white">Watch the talk · {talk.event}</Badge>
      </span>
    </button>
  )
}

function VideoModal({ talk, onClose }: { talk: Talk; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    // Stop the page behind from scrolling while the player is open.
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[60] grid place-items-center bg-background/85 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={talk.title}
    >
      <motion.div
        className="w-full max-w-5xl overflow-hidden rounded-2xl border bg-card shadow-2xl"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${talk.youtubeId}?autoplay=1&rel=0`}
          title={talk.title}
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="aspect-video w-full bg-black"
        />
        <div className="flex items-center justify-between gap-4 p-4">
          <div className="min-w-0">
            <p className="truncate font-semibold">{talk.title}</p>
            <p className="text-sm text-muted-foreground">{talk.event}</p>
          </div>
          <Button variant="outline" size="icon" onClick={onClose} aria-label="Close video" autoFocus>
            <X />
          </Button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Talks() {
  const [open, setOpen] = useState<Talk | null>(null)
  const [featured, ...rest] = talks

  return (
    <section id="speaking" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-32">
      <SectionHeading
        kicker="Speaking"
        title={
          <>
            On the <span className="text-gradient">TEDx stage.</span>
          </>
        }
        lead={featured.description}
      />
      <Reveal>
        <TalkPreview talk={featured} onPlay={() => {
            setOpen(featured)
            track('tedx_talk_played', { talk: featured.title })
          }} />
      </Reveal>
      {rest.length > 0 && (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((t) => (
            <Reveal key={t.youtubeId}>
              <TalkPreview talk={t} onPlay={() => setOpen(t)} />
            </Reveal>
          ))}
        </div>
      )}
      <AnimatePresence>{open && <VideoModal talk={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}
