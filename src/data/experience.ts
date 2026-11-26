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
      'Leads product ownership for enterprise software platforms across the full delivery lifecycle: defining requirements, managing the backlog, and coordinating cross-functional engineering teams.',
    highlights: ['Product ownership', 'Backlog & roadmap', 'UI/UX design', 'Agile delivery'],
  },
  {
    type: 'Venture',
    period: 'Jun 2026 - Present',
    title: 'Co-Founder, President & CEO',
    org: 'Makerleaf',
    summary: 'Building a platform that connects local makers with customers who need things made.',
    highlights: ['Product vision', 'Marketplace design & development', 'Brand identity'],
  },
  {
    type: 'Venture',
    period: 'Mar 2023 - Present',
    title: 'Co-Founder, President & CEO',
    org: 'Moduleaf Technologies Inc.',
    summary:
      'Leads the company’s strategic vision, oversees product development and manages key projects. Directs the design of robotics while managing stakeholder relationships and business operations.',
    highlights: ['Autonomous farming robotics', 'Control systems', 'Product development', 'Business operations'],
  },
  {
    type: 'Work',
    period: 'Jun 2023 - Sep 2026',
    title: 'Assistant Technical Engineer / Officer',
    org: 'Ontario Power Generation',
    summary:
      'Systems engineering for complex nuclear systems - monitoring, documentation and troubleshooting - while designing and leading the development of enterprise software platforms.',
    highlights: ['Systems engineering', 'Full-stack development', 'Nexus platform', 'Cross-functional collaboration'],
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
