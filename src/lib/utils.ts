import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Pointer handler that feeds the `spotlight` utility. */
export function trackPointer(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

/**
 * Keeps the last word of a paragraph from sitting alone on its own line by joining it to the
 * words before it with non-breaking spaces. Short endings ("see it larger.") keep three words
 * together; longer ones keep two.
 */
export function noWidow(text: string) {
  const words = text.trim().split(/\s+/)
  if (words.length < 4) return text
  const tail3 = words.slice(-3).join(' ')
  const keep = tail3.length <= 18 ? 3 : 2
  return words.slice(0, -keep).join(' ') + ' ' + words.slice(-keep).join('\u00a0')
}
