/** Talks shown as previews that open in a pop-up YouTube player. */
export interface Talk {
  youtubeId: string
  event: string
  title: string
  description: string
  thumbnail: string
}

export const talks: Talk[] = [
  {
    youtubeId: 'Oo7DpNPR-tM',
    event: 'TEDxOshawa',
    title: 'Vertical farms are failing - what we can learn from their mistakes',
    description: 'My TEDx talk on why vertical farms keep failing, and what their mistakes can teach us.',
    thumbnail: '/talks/tedx-oshawa.jpg',
  },
]
