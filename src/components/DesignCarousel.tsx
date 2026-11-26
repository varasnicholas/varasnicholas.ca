import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react'
import { designGallery, type DesignPiece } from '@/data/designGallery'
import { cn, noWidow } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { SectionHeading } from './Reveal'
import { track } from '@/lib/analytics'

function Artwork({ piece }: { piece: DesignPiece }) {
  const v = piece.visual
  return <img src={v.src} alt={piece.title} loading="lazy" className="size-full object-cover" style={{ objectPosition: v.focus }} draggable={false} />
}

export function DesignCarousel() {
  // Free, momentum-based scrolling (drag, swipe or trackpad). The effect below locks onto
  // the nearest piece once the movement has slowed down.
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: 'center', dragFree: true, duration: 30 }, [
    WheelGesturesPlugin({ forceWheelAxis: 'x' }),
  ])
  const [selected, setSelected] = useState(0)
  const [open, setOpen] = useState<DesignPiece | null>(null)

  useEffect(() => {
    if (!embla) return
    const onSelect = () => setSelected(embla.selectedScrollSnap())
    embla.on('select', onSelect)
    onSelect()
    return () => {
      embla.off('select', onSelect)
    }
  }, [embla])

  useEffect(() => {
    if (!embla) return
    const count = embla.scrollSnapList().length
    // Lock on once the carousel is moving slower than about one piece per second.
    const lockSpeed = 1 / count / 1000
    let held = false
    let locking = false
    let last = embla.scrollProgress()
    let lastTime = performance.now()

    const lock = () => {
      locking = true
      embla.scrollTo(embla.selectedScrollSnap())
    }
    const onDown = () => {
      held = true
      locking = false
    }
    const onUp = () => {
      held = false
      last = embla.scrollProgress()
      lastTime = performance.now()
    }
    const onScroll = () => {
      const now = performance.now()
      // Measure speed over a short window; several scroll events can share one frame.
      if (now - lastTime < 50) return
      const progress = embla.scrollProgress()
      let moved = Math.abs(progress - last)
      if (moved > 0.5) moved = 1 - moved // crossed the loop seam
      const speed = moved / Math.max(now - lastTime, 1)
      last = progress
      lastTime = now
      if (!held && !locking && speed < lockSpeed) lock()
    }
    const onSettle = () => {
      const aligned = Math.abs(embla.scrollSnapList()[embla.selectedScrollSnap()] - embla.scrollProgress()) < 0.0005
      if (!held && !aligned) lock()
      else locking = false
    }
    embla.on('pointerDown', onDown).on('pointerUp', onUp).on('scroll', onScroll).on('settle', onSettle)
    return () => {
      embla.off('pointerDown', onDown).off('pointerUp', onUp).off('scroll', onScroll).off('settle', onSettle)
    }
  }, [embla])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const prev = useCallback(() => embla?.scrollPrev(), [embla])
  const next = useCallback(() => embla?.scrollNext(), [embla])
  const current = designGallery[selected]

  return (
    <section id="design" className="overflow-hidden py-16 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-4 sm:px-6">
        <SectionHeading
          kicker="Graphic design"
          title={
            <>
              Made to be <span className="text-gradient">looked at.</span>
            </>
          }
          lead="Brand identities, signage, apparel and event design. Drag, use the arrows, or click a piece to see it larger."
          className="mb-0 md:mb-0"
        />
        <div className="flex items-center gap-3">
          <p className="mr-2 text-sm font-medium text-muted-foreground tabular-nums">
            <span className="text-foreground">{String(selected + 1).padStart(2, '0')}</span> / {String(designGallery.length).padStart(2, '0')}
          </p>
          <Button variant="outline" size="icon" className="size-11 rounded-full" onClick={prev} aria-label="Previous piece">
            <ArrowLeft />
          </Button>
          <Button variant="outline" size="icon" className="size-11 rounded-full" onClick={next} aria-label="Next piece">
            <ArrowRight />
          </Button>
        </div>
      </div>

      <div
        ref={emblaRef}
        className="mt-12 cursor-grab outline-none active:cursor-grabbing"
        role="region"
        aria-roledescription="carousel"
        aria-label="Graphic design work"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') prev()
          if (e.key === 'ArrowRight') next()
        }}
      >
        <div className="flex touch-pan-y items-center">
          {designGallery.map((piece, i) => {
            const active = i === selected
            return (
              <div
                key={piece.title}
                className={cn(
                  'min-w-0 shrink-0 grow-0 px-3',
                  // Wide slides are sized to match the height of portrait ones on large screens.
                  piece.wide ? 'basis-[88%] lg:basis-[66.7%] xl:basis-[57.8%]' : 'basis-[72%] sm:basis-[44%] lg:basis-[30%] xl:basis-[26%]',
                )}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (!active) return embla?.scrollTo(i)
                    setOpen(piece)
                    track('design_piece_opened', { piece: piece.title })
                  }}
                  aria-label={active ? `View ${piece.title} larger` : `Go to ${piece.title}`}
                  className={cn(
                    'group relative block w-full cursor-pointer overflow-hidden rounded-2xl border shadow-xl outline-none transition-[scale,filter,rotate] duration-500 ease-out focus-visible:ring-2 focus-visible:ring-ring',
                    piece.wide ? 'aspect-video' : 'aspect-[4/5]',
                    active ? 'scale-100' : 'scale-[0.86] brightness-[0.45] saturate-50 hover:brightness-75',
                    !active && (i % 2 ? 'rotate-2' : '-rotate-2'),
                  )}
                >
                  <Artwork piece={piece} />
                  {active && (
                    <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-background/80 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                      <Maximize2 className="size-4" />
                    </span>
                  )}
                </button>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl px-4 text-center sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <p className="text-sm font-semibold tracking-[0.16em] text-highlight uppercase">
              {current.category} · {current.year}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">{current.title}</h3>
            <p className="mt-1 text-muted-foreground">{noWidow(current.description)}</p>
          </motion.div>
        </AnimatePresence>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {designGallery.map((p, i) => (
            <button
              key={p.title}
              onClick={() => embla?.scrollTo(i)}
              aria-label={`Go to ${p.title}`}
              className={cn(
                'h-2 cursor-pointer rounded-full transition-all duration-300',
                i === selected ? 'w-8 bg-primary' : 'w-2 bg-muted-foreground/45 hover:bg-muted-foreground',
              )}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center bg-background/85 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
          >
            <motion.div
              className={cn('relative max-h-[92svh] w-full overflow-hidden rounded-2xl border bg-card shadow-2xl', open.wide ? 'max-w-5xl' : 'max-w-xl')}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={cn('max-h-[76svh] w-full', open.wide ? 'aspect-video' : 'aspect-[4/5]')}>
                <Artwork piece={open} />
              </div>
              <div className="flex items-center justify-between gap-4 p-4">
                <div>
                  <p className="font-semibold">{open.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {open.category} · {open.year} · {open.description}
                  </p>
                </div>
                <Button variant="outline" size="icon" onClick={() => setOpen(null)} aria-label="Close" autoFocus>
                  <X />
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
