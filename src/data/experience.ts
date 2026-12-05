/** Resume timeline, newest first. */
export interface Role {
  type: 'Work' | 'Venture' | 'Education' | 'Community'
  period: string
  title: string
  org: string
  summary: string
  highlights: string[]
}

export const experience: Role[] = [
  {
    type: 'Work',
    period: 'Sep 2026 - Present',
    title: 'Technical Product Owner',
    org: 'Ontario Power Generation',
    summary:
      'Owns enterprise software products for the Advanced Products & Experience team, from discovery with engineering users to delivery. Prototypes new pages live in meetings with a custom Base UI component library and sandbox app builder, and designs the UI/UX for Nia, the team’s AI assistant.',
    highlights: ['Product ownership', 'Live prototyping', 'UI/UX design', 'SSO & SCIM (Entra ID)', 'Agile delivery'],
  },
  {
    type: 'Venture',
    period: 'Jun 2026 - Present',
    title: 'Co-Founder, President & CEO',
    org: 'Makerleaf',
    summary:
      'Building a marketplace that connects people who need things made with trusted local makers: a full-stack TypeScript platform with web and mobile apps, Stripe Connect payments held until fulfillment, and a transparent quoting engine.',
    highlights: ['Product vision', 'Full-stack development', 'Payments', 'Pricing model', 'Brand identity'],
  },
  {
    type: 'Venture',
    period: 'Mar 2023 - Present',
    title: 'Co-Founder, President & CEO',
    org: 'Moduleaf Technologies Inc.',
    summary:
      'Leads strategy and product development, and the mechanical design of an autonomous, modular agricultural robot in SolidWorks. Secured R&D commitments of $10K to $1M, and is building a custom all-in-one ERP suite.',
    highlights: ['Autonomous farming robotics', 'Mechanical design', 'ERP platform', 'R&D partnerships', 'Business operations'],
  },
  {
    type: 'Work',
    period: 'Jun 2023 - Sep 2026',
    title: 'Assistant Technical Engineer / Officer',
    org: 'Ontario Power Generation',
    summary:
      'Designed and built Nexus, which brings data from many systems into one dashboard for 250-500 engineers and saves over $5.8 million a year, alongside systems engineering for complex nuclear systems: monitoring, documentation and troubleshooting.',
    highlights: ['Nexus platform', 'Full-stack development', 'Systems engineering', 'Cross-functional collaboration'],
  },
  {
    type: 'Education',
    period: 'May 2023 - Present',
    title: 'MASc, Mechatronics Engineering',
    org: 'Ontario Tech University',
    summary: 'Master of Applied Science in Mechatronics Engineering.',
    highlights: [],
  },
  {
    type: 'Work',
    period: 'May 2021 - Aug 2022',
    title: 'Mechatronics Engineering Intern - Line 2 Paint',
    org: 'Honda of Canada Mfg.',
    summary: 'Managed and led large investment projects and developed custom automation software.',
    highlights: ['Project management', 'Automation software', 'Manufacturing'],
  },
  {
    type: 'Work',
    period: 'May 2019 - Apr 2023',
    title: 'Senior Engineering Outreach Program Instructor',
    org: 'Ontario Tech University',
    summary: 'Instructed high school workshops and summer camps on STEM and AI.',
    highlights: ['Teaching', 'STEM & AI'],
  },
  {
    type: 'Education',
    period: 'Sep 2018 - Apr 2023',
    title: 'BEng, Mechatronics Engineering',
    org: 'Ontario Tech University',
    summary: 'Bachelor of Engineering in Mechatronics Engineering.',
    highlights: [],
  },
  {
    type: 'Community',
    period: 'Oct 2018 - Dec 2024',
    title: 'Co-Founder & Team Lead',
    org: 'Ontario Tech Robotics',
    summary: 'Co-founded and led the university robotics team, competing in Robot in 3 Days and RoboMaster.',
    highlights: ['Team leadership', 'Competition robotics', 'Team branding'],
  },
  {
    type: 'Community',
    period: 'Oct 2018 - Present',
    title: 'Referee & Official Scorer',
    org: 'FIRST Robotics Canada',
    summary: 'Volunteers as a referee, official scorer and in other support roles at FIRST Robotics events.',
    highlights: [],
  },
]
