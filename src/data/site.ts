/** Site-wide details: name, contact, hero copy and links. */
export const site = {
  /** Site name shown in the header, browser tab and footer. */
  brand: 'VARAS',
  firstName: 'Nick',
  lastName: 'Varas',
  headshot: '/headshot.webp' as string | null,
  location: 'Canada',
  /** Reversed and base64-encoded so scrapers don't find it; decoded only on click (see lib/email.ts). */
  emailEncoded: 'bW9jLmxpYW1nQHNhcmF2c2Fsb2hjaW4=',
  availability: 'Open to collaborations',
  /** Rotating words in the hero. */
  roles: [
    'Mechatronics Engineer',
    'Entrepreneur',
    'Graphic Designer',
    'TEDx Speaker',
    'Software Engineer',
    'Technical Product Owner',
    '3D Artist',
    'Music Producer',
    'Game Developer',
    'Project Manager',
    'Content Creator',
    'Jack of All Trades',
  ],
  tagline: 'I design, build and program machines, software and brands - from first sketch to shipped product.',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/varasnicholas/' },
    { label: 'GitHub', href: 'https://github.com/varasnicholas' },
    { label: 'YouTube', href: 'https://www.youtube.com/@varasnicholas/' },
    { label: 'Instagram', href: 'https://www.instagram.com/varasnicholas' },
    { label: 'Facebook', href: 'https://www.facebook.com/VarasNicholas/' },
  ],
  /** Web copy of the résumé, without phone number or email. */
  resumeUrl: '/Nicholas_Varas_Resume.pdf' as string | null,
  /** Web copy of the full CV: every role, project, skill and certification in detail. */
  cvUrl: '/Nicholas_Varas_CV.pdf' as string | null,
  /** Headline numbers under the hero. */
  stats: [
    { value: 2, suffix: '', label: 'Companies co-founded' },
    { value: 12, suffix: '', label: 'Disciplines' },
    { value: 8, suffix: '+', label: 'Years in robotics and software' },
    { value: 1, suffix: '', label: 'TEDx talk' },
  ],
}

export const marquee = [
  'Robotics', 'Automation', 'Embedded Systems', 'Computer Vision', 'CAD', 'Rapid Prototyping',
  'React', 'TypeScript', 'C++', 'C#', 'Python', 'JavaScript', 'Java', 'Rust', 'Product Ownership', 'Agile', 
  'Branding', 'Motion Graphics', '3D Modeling', 'Game Dev', 'Video Editing', 'PCB Design', 'Public Speaking', 
  'Content Creation',
]
