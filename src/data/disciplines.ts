export type DisciplineId =
  | 'robotics' | 'uiux' | 'software' | 'design' | 'modeling' | 'motion' | 'games' | 'pm'
  | 'music' | 'writing' | 'fabrication' | 'apparel'

export interface Discipline {
  id: DisciplineId
  name: string
  short: string
  color: string
  blurb: string
  skills: string[]
  /** Optional: where the card leads when the discipline has no projects in Work yet. */
  link?: { label: string; section: string }
}

export const disciplines: Discipline[] = [
  {
    id: 'robotics', name: 'Robotics & Automation', short: 'Robotics', color: '#35e0ff',
    blurb: 'Custom robots and automation, designed, built and programmed end to end. A mechatronics engineer at heart: mechanisms, electronics, firmware, controls and vision engineered as one system.',
    skills: ['Autonomous systems', 'Mechanical design', 'Embedded C/C++', 'Computer vision', 'Motion control', 'PCB design', 'PLCs', 'ROS'],
  },
  {
    id: 'software', name: 'Software Engineering', short: 'Software', color: '#5dffa8',
    blurb: 'Custom apps and platforms, plus technical product ownership - turning fuzzy needs into backlogs and backlogs into releases.',
    skills: ['React', 'TypeScript', 'C# / .NET', 'Python', 'Angular', 'SQL', 'REST APIs', 'Product ownership'],
  },
  {
    id: 'uiux', name: 'UI & UX Design', short: 'UI/UX', color: '#7aa2ff',
    blurb: 'Interfaces people understand without a manual: user research, wireframes, prototypes and polished UI, tested with real users and shipped in code.',
    skills: ['Figma', 'User testing', 'Wireframing & prototyping', 'Design systems', 'Interaction design', 'Accessibility'],
  },
  {
    id: 'design', name: 'Graphic Design', short: 'Design', color: '#ff5a26',
    blurb: 'Identity systems, print and digital design with an engineer’s eye for grids and a designer’s eye for everything else.',
    skills: ['Illustrator', 'Photoshop', 'Branding', 'Figma', 'UI/UX design', 'Signage'],
  },
  {
    id: 'modeling', name: '3D Modeling', short: '3D', color: '#b28cff',
    blurb: 'From production CAD to rendered product visuals and game-ready assets.',
    skills: ['Blender', 'SolidWorks', 'Rendering', 'Parametric CAD', '3D printing', 'Hard-surface'],
  },
  {
    id: 'motion', name: 'Video & Motion Graphics', short: 'Motion', color: '#ff6fb5',
    blurb: 'Explainers, product films and animated identities - shot, cut, animated and graded.',
    skills: ['After Effects', 'Premiere Pro', 'Motion design', 'Editing', 'Compositing', 'Storyboarding'],
  },
  {
    id: 'games', name: 'Game Development', short: 'Games', color: '#ffd23f',
    blurb: 'Designing and programming games: mechanics, tools, shaders and the feel that makes them fun.',
    skills: ['Gameplay programming', 'Level design', 'Shaders', 'Game feel', 'Tools', 'Prototyping'],
  },
  {
    id: 'pm', name: 'Project Management', short: 'PM', color: '#9fb4c8',
    blurb: 'Agile delivery for hardware and software teams. Clear scope, honest timelines, shipped outcomes.',
    skills: ['Agile delivery', 'Azure DevOps', 'Backlog management', 'Stakeholder engagement', 'Roadmapping', 'Team leadership'],
  },
  {
    id: 'music', name: 'Music Production', short: 'Music', color: '#ff5d5d',
    blurb: 'Writing, arranging and producing original music, from the first idea to a finished mix.',
    skills: ['Composition', 'Arrangement', 'Mixing', 'Sound design'],
  },
  {
    id: 'writing', name: 'Creative Writing', short: 'Writing', color: '#2dd4bf',
    blurb: 'Stories, scripts and copy. The same narrative thinking drives my talks, videos and brands.',
    skills: ['Storytelling', 'Scriptwriting', 'Copywriting', 'Editing'],
  },
  {
    id: 'fabrication', name: '3D Printing & Fabrication', short: 'Fabrication', color: '#a3e635',
    blurb: 'Turning designs into real parts: printed, cut, machined, finished and assembled.',
    skills: ['FDM printing', 'Resin printing', 'Laser cutting', 'CNC machining', 'Prototyping', 'Assembly'],
  },
  {
    id: 'apparel', name: 'Apparel & Merch Design', short: 'Apparel', color: '#e879f9',
    blurb: 'Custom apparel and merchandise, designed and produced in-house: printing, embroidery and everything in between.',
    skills: ['Merch design', 'Embroidery', 'Garment printing', 'Vinyl', 'Mockups', 'Production files'],
    link: { label: 'See the design gallery', section: 'design' },
  },
]

export const disciplineById = Object.fromEntries(disciplines.map((d) => [d.id, d])) as Record<DisciplineId, Discipline>
