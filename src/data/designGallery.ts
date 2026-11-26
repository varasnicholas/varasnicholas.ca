/** A slide image: portrait 4:5 by default, or 16:9 with `wide`. */
export interface DesignPiece {
  title: string
  category: string
  year: string
  description: string
  wide?: boolean
  /** `focus` is a CSS object-position that picks what stays in frame when cropped. */
  visual: { type: 'image'; src: string; focus?: string }
}

export const designGallery: DesignPiece[] = [
  { title: 'Makerleaf reception signage', category: 'Signage mockup', year: '2026', description: 'Dimensional wall sign for the front desk.', wide: true,
    visual: { type: 'image', src: '/design/makerleaf-reception.webp' } },
  { title: 'Makerleaf tote', category: 'Merchandise mockup', year: '2026', description: 'Canvas tote with the stacked logo and tagline.',
    visual: { type: 'image', src: '/design/makerleaf-tote.webp' } },
  { title: 'Makerleaf cap', category: 'Apparel mockup', year: '2026', description: 'Embroidered icon on forest green.',
    visual: { type: 'image', src: '/design/makerleaf-cap.webp' } },
  { title: 'Makerleaf bottle', category: 'Merchandise mockup', year: '2026', description: 'Horizontal logo on a matte bottle, with notebook.',
    visual: { type: 'image', src: '/design/makerleaf-bottle.webp' } },

  { title: 'Moduleaf reception signage', category: 'Signage mockup', year: '2023', description: 'Dimensional logo on the lobby wall.', wide: true,
    visual: { type: 'image', src: '/design/moduleaf-reception.webp' } },
  { title: 'Moduleaf harvest robot livery', category: 'Product branding mockup', year: '2023', description: 'Logo applied to an autonomous greenhouse robot.', wide: true,
    visual: { type: 'image', src: '/design/moduleaf-robot.webp' } },
  { title: 'Moduleaf hoodie', category: 'Apparel mockup', year: '2023', description: 'Chest print and woven neck label.', wide: true,
    visual: { type: 'image', src: '/design/moduleaf-hoodie.webp' } },
  { title: 'Moduleaf polo', category: 'Apparel mockup', year: '2023', description: 'Embroidered logo on forest green.', wide: true,
    visual: { type: 'image', src: '/design/moduleaf-polo.webp' } },


  { title: 'APEX logo', category: 'Logo design', year: '2026', description: 'Primary logo for the Advanced Products & Experience team at OPG.', wide: true,
    visual: { type: 'image', src: '/projects/apex-brand/cover.webp' } },

  { title: 'Ontario Tech Robotics decal', category: 'Mascot logo', year: '2024', description: 'Die-cut vinyl decal on a robot side panel.', wide: true,
    visual: { type: 'image', src: '/design/otr-decal.webp' } },
  { title: 'Ontario Tech Robotics patch', category: 'Merchandise', year: '2024', description: 'Embroidered mascot patch.', wide: true,
    visual: { type: 'image', src: '/design/otr-patch.webp' } },

  { title: 'Cultivation Hub signage', category: 'Logo & environmental branding', year: '2025', description: 'Dimensional logo behind the greenhouse front desk.', wide: true,
    visual: { type: 'image', src: '/design/cultivation-hub-reception.webp', focus: 'center 20%' } },
  { title: 'Windrush Farm sign', category: 'Logo & signage', year: '2025', description: 'Hanging roadside sign with the farm crest.', wide: true,
    visual: { type: 'image', src: '/design/windrush-farm-sign.webp', focus: 'center 40%' } },

  { title: 'The Agape Fundraiser backdrop', category: 'Event design', year: '2026', description: 'Illustrated step-and-repeat backdrop.', wide: true,
    visual: { type: 'image', src: '/design/agape-backdrop.webp' } },
  { title: 'The Agape Fundraiser program', category: 'Event signage', year: '2026', description: 'Welcome sign with the evening\u2019s program.',
    visual: { type: 'image', src: '/design/agape-program.webp' } },
  { title: 'The Agape Fundraiser wayfinding', category: 'Event signage', year: '2026', description: 'VIP cocktail hour directional sign.',
    visual: { type: 'image', src: '/design/agape-vip-sign.webp' } },
]
