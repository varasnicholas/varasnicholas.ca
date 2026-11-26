export interface Venture {
  name: string
  role: string
  url: string
  kicker: string
  headline: string
  description: string
  tags: string[]
  color: string
  art: 'farm' | 'network'
  /** Optional wordmark shown instead of the text name. `dark` is the version for dark backgrounds. */
  logo?: { dark: string; light: string }
}

export const ventures: Venture[] = [
  {
    name: 'Moduleaf',
    role: 'Co-Founder, President & CEO',
    url: 'https://moduleaf.com/',
    kicker: 'Canadian R&D · Agriculture & Automation',
    headline: 'Growing the future of autonomous farming',
    description:
      'A Canadian research & development company building autonomous farming technologies, custom software and automation prototypes - from vertical farms to warehouse floors.',
    tags: ['Autonomous farming', 'Vertical farm automation', 'Computer vision', 'Robotics & control', 'Embedded systems', 'Fleet telemetry'],
    color: '#5cd85a',
    art: 'farm',
    logo: { dark: '/logos/moduleaf-horizontal-dark.svg', light: '/logos/moduleaf-horizontal-light.svg' },
  },
  {
    name: 'Makerleaf',
    role: 'Co-Founder, President & CEO',
    url: 'https://makerleaf.ca/',
    kicker: 'Marketplace · Local manufacturing',
    headline: 'Local manufacturing, made simple',
    description:
      'A platform connecting people who need things made with local makers who own the machines to make them. Upload a design, get a quote from a nearby maker, pick up the finished part.',
    tags: ['3D printing', 'CNC machining', 'Laser cutting', 'Marketplace', 'Escrow payments', 'Maker storefronts'],
    color: '#66cc00',
    art: 'network',
    logo: { dark: '/logos/makerleaf-horizontal-dark.svg', light: '/logos/makerleaf-horizontal-light.svg' },
  },
]
