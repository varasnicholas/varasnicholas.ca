/** Full skills list and certifications, shown beside the experience timeline. */

export interface SkillGroup {
  /** Short label for the tab. */
  label: string
  /** Optional sub-groups; a group without them lists `items` directly. */
  sections: { name?: string; items: string[] }[]
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Leadership',
    sections: [
      {
        name: 'Leadership & collaboration',
        items: [
          'Communication', 'Teamwork', 'Decision-making', 'Conflict resolution', 'Mentorship', 'Active listening',
          'Critical thinking', 'Empathy', 'Reliability', 'Dependability', 'Loyalty', 'Positivity', 'Public speaking',
        ],
      },
    ],
  },
  {
    label: 'Engineering & PM',
    sections: [
      {
        name: 'Project management',
        items: [
          'Agile project management', 'Product ownership', 'Project planning', 'Roadmapping', 'Budgeting',
          'Resource management', 'Time management', 'Risk assessment', 'Stakeholder engagement', 'Organization',
          'Documentation', 'Adaptability',
        ],
      },
      {
        name: 'Engineering',
        items: [
          'Problem solving', 'CAD & rapid prototyping', 'Machining', 'PLCs & microcontrollers', 'Systems engineering',
          'UI/UX design', 'TSSA & ESA compliance',
        ],
      },
    ],
  },
  {
    label: 'Innovation',
    sections: [
      {
        name: 'Innovation & continuous improvement',
        items: [
          'Research & development', 'Entrepreneurship', 'Creativity', 'Modular design', 'Sustainability',
          'Change management', 'Collaboration', 'Initiative', 'Self-starter', 'Resilience', 'Risk-taking',
          'Self-reflection',
        ],
      },
    ],
  },
  {
    label: 'Software & tools',
    sections: [
      { name: 'CAD & 3D', items: ['SolidWorks', 'Siemens NX', 'CATIA', 'Onshape', 'AutoCAD', 'Blender'] },
      {
        name: 'Design, audio & video',
        items: ['Adobe After Effects', 'Adobe Illustrator', 'Adobe Photoshop', 'Adobe Premiere Pro', 'Figma', 'Filmora X', 'FL Studio', 'Audacity'],
      },
      {
        name: 'Microsoft',
        items: [
          'Word', 'Excel', 'PowerPoint', 'Publisher', 'Outlook', 'OneNote', 'Teams', 'SharePoint', 'Power BI',
          'Power Automate', 'Power Apps', 'Azure', 'Azure DevOps', 'MS Project',
        ],
      },
      { name: 'Observability & analytics', items: ['PostHog', 'Dynatrace', 'Azure Monitor', 'Power BI'] },
      { name: 'AI', items: ['Claude Code', 'AI-assisted development'] },
      { name: 'PLC', items: ['Mitsubishi GX Works', 'Mitsubishi GT Designer'] },
    ],
  },
  {
    label: 'Programming',
    sections: [
      { name: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'C', 'C++', 'C#', 'Rust', 'SQL', 'HTML', 'CSS', 'Bash'] },
      { name: 'Frontend', items: ['React', 'Next.js', 'Angular', 'Vite', 'Expo (React Native)', 'Material UI', 'Base UI', 'shadcn/ui', 'Tailwind CSS', 'Three.js', 'Motion', 'Remotion'] },
      { name: 'Backend & data', items: ['Node.js', 'Express', '.NET', 'REST APIs', 'Webhooks', 'PostgreSQL', 'SQL Server', 'SQLite', 'Drizzle ORM', 'Redis', 'Stripe'] },
      { name: 'Infrastructure & identity', items: ['Docker', 'Kubernetes', 'Azure', 'Cloudflare Workers', 'Proxmox', 'Linux', 'WireGuard', 'Entra ID (SSO, SCIM)', 'Git', 'GitHub'] },
    ],
  },
  {
    label: 'Languages',
    sections: [{ items: ['English (primary)', 'French (DELF B2)'] }],
  },
]

export interface Certification {
  name: string
  issuer: string
  issued: string
  expires?: string
}

/** Newest first. */
export const certifications: Certification[] = [
  { name: 'GitHub Foundations', issuer: 'GitHub', issued: 'Apr 2026', expires: 'Apr 2028' },
  { name: 'Standard First Aid & CPR C', issuer: 'Canadian Red Cross', issued: 'Sep 2025', expires: 'Sep 2028' },
  { name: 'SolidWorks Associate in Mechanical Design (CSWA)', issuer: 'Dassault Systèmes', issued: 'Apr 2023' },
  { name: 'Mental Health First Aid', issuer: 'Mental Health Commission of Canada', issued: 'Jan 2019' },
  { name: "DELF B2 (Diplôme d'Études en Langue Française)", issuer: "Ministère de l'Éducation nationale", issued: 'Jun 2017' },
]
