import { marquee } from '@/data/site'
import { Badge } from '@/components/ui/badge'

export function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <div className="overflow-hidden border-y py-5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]" aria-hidden>
      <div className="animate-marquee flex w-max gap-3 hover:[animation-play-state:paused]">
        {items.map((t, i) => (
          <Badge key={i} className="px-4 py-1.5 text-sm">
            {t}
          </Badge>
        ))}
      </div>
    </div>
  )
}
