import type { DisciplineId } from './disciplines'

/** Each project gets a card on the home page and a case-study page at /work/<slug>. */
export type Media =
  /** `bg` shows the image centred on a solid colour (use it for logo files). */
  | { type: 'image'; src: string; alt: string; caption?: string; bg?: string }
  | { type: 'video'; src: string; poster?: string; caption?: string }
  | { type: 'youtube'; id: string; caption?: string }

export interface Project {
  slug: string
  title: string
  year: string
  /** First entry is the primary discipline (drives colour + generated art). */
  disciplines: DisciplineId[]
  summary: string
  role: string
  tools: string[]
  /** Companies, schools or studios the project was done with or for. */
  orgs?: string[]
  /** Extra labels beyond the disciplines, e.g. Research or Sustainability. */
  tags?: string[]
  cover?: string
  featured?: boolean
  overview: string[]
  highlights: string[]
  gallery: Media[]
  links?: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    slug: 'multi-functional-agricultural-robot',
    title: 'Autonomous Multi-Functional Agricultural Robot Platform',
    year: 'Ongoing',
    disciplines: ['robotics', 'software', 'pm'],
    orgs: ['Moduleaf'],
    tags: ['Research', 'Innovation'],
    summary: 'One modular robot that monitors crops, harvests ripe fruit and treats disease without chemicals, for indoor and outdoor farms.',
    role: 'Design and deployment lead',
    tools: ['Machine learning', 'Computer vision', '6-axis manipulator', 'Soft robotic gripper', 'UV-C treatment', 'Modular chassis'],
    cover: '/projects/multi-functional-agricultural-robot/cover.webp',
    featured: true,
    overview: [
      'Full automation is out of reach for many growers because every task needs its own machine: one for scouting, another for picking, another for spraying. I am designing and deploying a modular, multi-functional agricultural robot platform that brings those jobs onto a single chassis, for use in both indoor and outdoor farming environments.',
      'The platform is built around three core functional modules. A machine learning vision system mounted on a robotic arm monitors crops in real time, detecting ripeness, growth stages and early disease indicators. A soft robotic gripper on a 6-axis manipulator, guided by a computer vision pipeline, detects, localizes and harvests ripe fruit with minimal damage. And a UV light bar uses the antimicrobial and plant-defence-activating properties of ultraviolet light as a chemical-free alternative to pesticides.',
      'Consolidating these capabilities on one modular chassis lowers the capital investment needed for full automation, makes the system more flexible to operate, and gives growers a solution that scales with their operation.',
    ],
    highlights: [
      'Real-time ripeness, growth-stage and disease detection with machine learning vision',
      'Soft gripper on a 6-axis arm for low-damage autonomous harvesting',
      'Chemical-free disease treatment with a UV light bar',
      'Swappable modules on one chassis to cut the cost of full automation',
    ],
    gallery: [],
  },
  {
    slug: 'maker-marketplace-platform',
    title: 'Maker Marketplace Platform',
    year: 'Ongoing',
    disciplines: ['software', 'uiux', 'design', 'pm'],
    orgs: ['Makerleaf'],
    tags: ['Innovation'],
    summary: 'Upload a design, get a quote from a nearby maker, and pick up the finished part.',
    role: 'Co-founder and product lead: product design, development and delivery',
    tools: ['Marketplace design', 'Quoting and matching', 'Stripe Connect', 'Escrow payments', 'Maker storefronts'],
    cover: '/projects/maker-marketplace-platform/poster.webp',
    featured: true,
    overview: [
      'Plenty of people need something made, and plenty of people own a 3D printer, laser cutter or CNC machine that sits idle. I am leading the design and deployment of Makerleaf, a custom online marketplace that connects the two.',
      'A customer uploads a design, receives a quote from a maker nearby, and picks up the finished part. Payment is held in escrow and released to the maker once the parts are received, and makers list their equipment and materials so they are matched to jobs they can actually take on.',
    ],
    highlights: [
      'End-to-end flow from design upload to quote to local pickup',
      'Escrow payments released on delivery, with maker payouts through Stripe Connect',
      'Makers matched to nearby jobs by equipment and materials',
      'Rolling out community by community, starting at Ontario Tech University',
    ],
    gallery: [
      {
        type: 'video',
        src: '/projects/maker-marketplace-platform/demo.mp4',
        poster: '/projects/maker-marketplace-platform/poster.webp',
        caption: 'A one-minute walkthrough: posting a request, getting quotes from local makers, paying, tracking production and picking up the finished part.',
      },
    ],
    links: [{ label: 'makerleaf.ca', href: 'https://makerleaf.ca/' }],
  },
  {
    slug: 'pot-shots',
    title: 'Pot Shots!',
    year: 'In development',
    disciplines: ['games', 'software', 'design', 'modeling', 'music'],
    orgs: ['Phantom Sky Studios'],
    summary: 'A 3D competitive cooking and sabotage party game: run your restaurant, wreck theirs.',
    role: 'Lead developer, art designer and music producer',
    tools: ['Game design', 'Gameplay programming', '3D art', 'Logo design', 'Music production'],
    cover: '/projects/pot-shots/cover.webp',
    featured: true,
    overview: [
      'Pot Shots! is my upcoming 3D competitive cooking and sabotage party game, inspired by Overcooked and PlateUp!. Two teams run rival restaurants at the same time during live dinner service, fulfilling customer orders to earn reputation and cash, while actively sabotaging each other’s operations to become the number one restaurant in the city.',
      'I am the lead developer, art designer and music producer on the game, and I designed its logo, shown here over the game’s Toronto skyline key art.',
    ],
    highlights: [
      'Two teams, two restaurants, one live dinner service',
      'Earn reputation and cash while sabotaging the other kitchen',
      'Lead development, art direction, logo and original music',
    ],
    gallery: [],
  },
  {
    slug: 'makerleaf-brand',
    title: 'Makerleaf Brand Identity & Website Design',
    year: '2026',
    disciplines: ['design', 'uiux', 'software', 'motion', 'apparel'],
    orgs: ['Makerleaf'],
    summary: 'Logo, brand system, website and motion graphics for my startup, Makerleaf.',
    role: 'Brand designer, web designer and motion designer',
    tools: ['Logo design', 'Brand identity', 'Web design', 'Motion graphics', 'Signage', 'Merchandise'],
    cover: '/design/makerleaf-reception.webp',
    overview: [
      'I designed the brand identity, website and motion graphics for my startup company Makerleaf.',
      'The identity is built around a leaf mark inside a hexagon, in a fresh green with a deep forest ink, and it carries from the logo lockups to the website. I designed the horizontal and stacked logo lockups myself; the signage and merchandise shown here are mockups of how the brand applies.',
    ],
    highlights: ['Primary and stacked logo lockups for light and dark backgrounds', 'Website design and motion graphics', 'Signage and merchandise mockups'],
    gallery: [
      { type: 'image', src: '/logos/makerleaf-horizontal-dark.svg', bg: '#0a271f', alt: 'Makerleaf horizontal logo, reversed', caption: 'Primary horizontal lockup, reversed on forest green.' },
      { type: 'image', src: '/logos/makerleaf-vertical-light.svg', bg: '#f6f4ee', alt: 'Makerleaf stacked logo', caption: 'Stacked lockup on light.' },
      { type: 'image', src: '/design/makerleaf-tote.webp', alt: 'Canvas tote with the stacked Makerleaf logo', caption: 'Mockup: tote bag.' },
      { type: 'image', src: '/design/makerleaf-cap.webp', alt: 'Green cap with the embroidered Makerleaf icon', caption: 'Mockup: embroidered cap.' },
      { type: 'image', src: '/design/makerleaf-bottle.webp', alt: 'Water bottle with the horizontal Makerleaf logo beside a notebook', caption: 'Mockup: bottle and notebook.' },
    ],
    links: [{ label: 'makerleaf.ca', href: 'https://makerleaf.ca/' }],
  },
  {
    slug: 'moduleaf-brand',
    title: 'Moduleaf Brand Identity & Website Design',
    year: '2023',
    disciplines: ['design', 'uiux', 'software', 'motion', 'apparel'],
    orgs: ['Moduleaf'],
    summary: 'Logo, brand system, website and motion graphics for my startup, Moduleaf.',
    role: 'Brand designer, web designer and motion designer',
    tools: ['Logo design', 'Brand identity', 'Web design', 'Motion graphics', 'Product livery', 'Apparel'],
    cover: '/design/moduleaf-reception.webp',
    overview: [
      'I designed the brand identity, website and motion graphics for my startup company Moduleaf.',
      'The identity pairs a leaf-and-loop mark in bright green with a clean wordmark, and it runs from the logo lockups through the website. I designed the horizontal and stacked logo lockups myself; the signage, apparel and robot livery shown here are mockups of how the brand applies.',
    ],
    highlights: ['Horizontal and stacked logo lockups', 'Website design and motion graphics', 'Mockups for signage, apparel and robot livery'],
    gallery: [
      { type: 'image', src: '/logos/moduleaf-horizontal-dark.svg', bg: '#0d0d0d', alt: 'Moduleaf horizontal logo, reversed', caption: 'Horizontal lockup, reversed.' },
      { type: 'image', src: '/logos/moduleaf-vertical-light.svg', bg: '#ffffff', alt: 'Moduleaf stacked logo', caption: 'Stacked lockup on white.' },
      { type: 'image', src: '/design/moduleaf-robot.webp', alt: 'Moduleaf robot in a greenhouse carrying the Moduleaf logo', caption: 'Mockup: robot livery.' },
      { type: 'image', src: '/design/moduleaf-hoodie.webp', alt: 'Hoodie with the Moduleaf logo on the chest', caption: 'Mockup: hoodie.' },
      { type: 'image', src: '/design/moduleaf-polo.webp', alt: 'Green polo with the embroidered Moduleaf logo', caption: 'Mockup: embroidered polo.' },
    ],
    links: [{ label: 'moduleaf.com', href: 'https://moduleaf.com/' }],
  },
  {
    slug: 'apex-brand',
    title: 'APEX & Ignite Brand Identity',
    year: '2026',
    disciplines: ['design', 'uiux', 'apparel'],
    orgs: ['Ontario Power Generation'],
    summary: 'Logo for the Advanced Products & Experience team at OPG, plus icons for its Ignite app suite and Nia.',
    role: 'Logo and icon designer',
    tools: ['Logo design', 'Brand identity', 'Icon design', 'Product branding', 'Merchandise'],
    cover: '/projects/apex-brand/cover.webp',
    overview: [
      'Advanced Products & Experience (APEX) is a team at Ontario Power Generation that designs custom enterprise applications for departments like engineering, operations, radiation protection, maintenance and work management, often replacing legacy or discontinued vendor software.',
      'I designed the APEX logo: a mountain peak circled by an orbit, in white and a bright green, with a wide geometric wordmark. I also designed the identity for Ignite, the team’s app suite: Nucleus, Apollo, Atlas, Forge, Nexus and Sentry each have their own colour and icon, so people can tell them apart at a glance.',
      'For Nia, the Nucleus Intelligence Assistant, I designed a mark: a glowing orb on an orbit that echoes the APEX logo. The merchandise and collateral shown here are mockups of how the brand applies.',
    ],
    highlights: [
      'APEX logo and wordmark for light and dark backgrounds',
      'Six colour-coded app icons for the Ignite suite',
      'Logo for Nia, the Nucleus Intelligence Assistant',
      'Apparel, merchandise and collateral mockups',
    ],
    gallery: [
      { type: 'image', src: '/projects/apex-brand/ignite-suite.webp', alt: 'Ignite product suite with the Nucleus, Apollo, Atlas, Forge, Nexus and Sentry icons and the Nia logo', caption: 'The Ignite suite: six app icons and Nia.' },
      { type: 'image', src: '/projects/apex-brand/ignite-home.webp', alt: 'Ignite home screen with app tiles and the Nia panel', caption: 'The icons and Nia in context on the Ignite home screen.' },
      { type: 'image', src: '/projects/apex-brand/merchandise.webp', alt: 'APEX logo on hoodies, jackets, stickers, a bag, a bottle, a cap, a mug and a notebook', caption: 'Mockup: apparel and merchandise.' },
      { type: 'image', src: '/projects/apex-brand/collateral.webp', alt: 'APEX logo on signage, a banner, slides, stationery and social media', caption: 'Mockup: signage, stationery and collateral.' },
    ],
    links: [{ label: 'Nexus project', href: '/work/nexus' }],
  },
  {
    slug: 'autonomous-vertical-farm-monitoring',
    title: 'Autonomous Vertical Farm Monitoring System',
    year: '2023',
    disciplines: ['robotics', 'software', 'pm'],
    orgs: ['Moduleaf'],
    tags: ['Research', 'Innovation'],
    summary: 'A robot that travels a vertical farm, watching every crop and checking soil moisture, pH and light so problems are caught early.',
    role: 'Project lead: robot, motion system and software',
    tools: ['Machine learning', 'Computer vision', 'Soil moisture sensing', 'pH sensing', 'Light sensing', 'Automation'],
    cover: '/projects/autonomous-vertical-farm-monitoring/cover.webp',
    featured: true,
    overview: [
      'With the world’s population growing every year, the need for sustainable food production has never been higher, and traditional farming struggles to keep up. Crops grown outdoors are exposed to harsh weather and pests that cut yields, and protecting them often means pesticides and herbicides that raise public health, sustainability and environmental concerns.',
      'Vertical farming offers a sustainable, affordable way to grow, monitor and harvest crops, and a vertical farm monitoring system uses automation and machine learning to get the most out of one. Ours monitors the growth of each crop and flags any abnormalities, measures moisture and pH in the soil, and checks lighting levels around the crops to make sure proper growing conditions are met.',
      'The project breaks down into three systems that work together: the robot itself, the robot motion system that carries it along the racks, and the software and artificial intelligence system that turns what it sees into decisions.',
    ],
    highlights: [
      'Machine learning crop monitoring that flags growth abnormalities',
      'Soil moisture, pH and light-level sensing at the plant',
      'Robot, motion system and AI software designed as one system',
    ],
    gallery: [
      { type: 'image', src: '/projects/autonomous-vertical-farm-monitoring/robot.webp', alt: 'Render of the monitoring robot with its arm extended', caption: 'The robot with its sensor arm extended.' },
    ],
  },
  {
    slug: 'brilliant-farm',
    title: 'Brilliant Farm - Homegrown Innovation Challenge',
    year: '2024',
    disciplines: ['robotics', 'pm'],
    orgs: ['Ontario Tech University', 'Moduleaf'],
    tags: ['Academic', 'Innovation', 'Sustainability'],
    summary: 'An energy-efficient controlled-environment farm built to out-grow greenhouses on strawberries, at scale and at market cost.',
    role: 'Contributor on behalf of Moduleaf',
    tools: ['Controlled-environment agriculture', 'Energy efficiency', 'Automation', 'Collaboration'],
    cover: '/projects/brilliant-farm/cover.webp',
    overview: [
      'For the Weston Family Foundation’s Homegrown Innovation Challenge, I contributed on behalf of Moduleaf to a collaboration between Ontario Tech University and Turnkey Aquaponics.',
      'The goal of the project is Brilliant Farm: an energy-efficient controlled-environment agriculture facility that can outperform traditional greenhouses in strawberry production at scale and at market cost for consumers, while extending the growing season.',
    ],
    highlights: [
      'Collaboration between Ontario Tech University, Turnkey Aquaponics and Moduleaf',
      'Targeting higher strawberry output than traditional greenhouses',
      'Designed for market-cost produce and a longer growing season',
    ],
    gallery: [],
  },
  {
    slug: 'ontario-tech-ri3d',
    title: 'Ontario Tech Ri3D (Robot in 3 Days)',
    year: '2018 - 2024',
    disciplines: ['robotics', 'pm'],
    orgs: ['Ontario Tech University'],
    tags: ['Academic'],
    summary: 'Designing, building and programming a FIRST Robotics Competition robot in just three days, live on stream.',
    role: 'Co-founder and team lead',
    tools: ['FIRST Robotics Competition', 'Rapid prototyping', 'Team leadership', 'Live streaming', 'Mentorship'],
    cover: '/projects/ontario-tech-ri3d/cover.webp',
    featured: true,
    overview: [
      'I co-founded and led the Ontario Tech Ri3D (Robot in 3 Days) team. Based in Ontario Tech’s Automotive Centre of Excellence (ACE), the team designs, builds and programs a robot in three days to complete each year’s FIRST Robotics Competition challenge. With more than 100 dedicated students, we aim to bring innovative, creative solutions to relevant engineering problems.',
      'Every January the FIRST Robotics Competition releases a new challenge to high school and community teams around the world, made up of students in grades 9 to 12, who then design and build a robot to compete against other teams. To give those teams insight and different design concepts, we explore different approaches to the game, live stream our entire 3-day build on YouTube and Twitch, and publish our code on GitHub. The team also runs a mentorship program for local high school robotics teams.',
    ],
    highlights: [
      'A competition-ready robot designed, built and programmed in three days',
      'More than 100 student members',
      'Full build live-streamed on YouTube and Twitch, with code published on GitHub',
      'Mentorship program for local high school robotics teams',
    ],
    gallery: [
      { type: 'image', src: '/design/otr-patch.webp', alt: 'Embroidered Ontario Tech Robotics mascot patch', caption: 'Team patch, which I also designed.' },
    ],
  },
  {
    slug: 'ontario-tech-robomaster',
    title: 'Ontario Tech RoboMaster',
    year: '2018 - 2024',
    disciplines: ['robotics', 'pm'],
    orgs: ['Ontario Tech University'],
    tags: ['Academic'],
    summary: 'Next-generation competition robots built for difficult tasks and robot-versus-robot combat.',
    role: 'Co-founder and team lead',
    tools: ['RoboMaster University League', 'Robot design', 'Team leadership'],
    cover: '/projects/ontario-tech-robomaster/cover.webp',
    overview: [
      'I co-founded and led the Ontario Tech RoboMaster team. RoboMaster is an annual robotics competition in which teams of aspiring engineers design and build next-generation robots to complete difficult tasks and fight head to head.',
      'Our team competed in the RoboMaster University League, which promotes regional exchange of robotics technology and contributes to regional technological innovation and development.',
    ],
    highlights: ['Competed in the RoboMaster University League', 'Robots built for complex tasks and head-to-head combat'],
    gallery: [
      { type: 'image', src: '/design/otr-decal.webp', alt: 'Ontario Tech Robotics mascot decal on a robot panel', caption: 'Team decal, which I also designed.' },
    ],
  },
  {
    slug: 'nexus',
    title: 'Nexus',
    year: 'Ongoing',
    disciplines: ['software', 'uiux', 'design', 'pm'],
    summary: 'System performance monitoring platform: a centralized enterprise hub that brings data from many applications into one place.',
    orgs: ['Ontario Power Generation'],
    role: 'Designer, developer and technical product owner',
    tools: ['React', 'TypeScript', 'Node.js', 'Express', 'C#', '.NET', 'REST API', 'SQL'],
    cover: '/projects/nexus/cover.webp',
    featured: true,
    overview: [
      'I designed and developed Nexus, a centralized enterprise platform at Ontario Power Generation that consolidates data from multiple applications and databases into a unified system engineering hub, featuring a RESTful API, automated notifications and real-time reporting.',
      'As the sole UI/UX designer, I own the end-to-end user journey and drive iterative UI improvements based on direct stakeholder feedback and user testing. I also lead product ownership across the full delivery lifecycle: defining requirements, managing the backlog, coordinating with cross-functional engineering teams, and balancing scope, timelines and technical trade-offs.',
    ],
    highlights: [
      'Unified hub aggregating data from multiple applications and databases',
      'RESTful API, automated notifications and real-time reporting',
      'Sole UI/UX designer: wireframes, prototypes and user testing',
      'Feature adoption metrics tracked to inform the roadmap',
    ],
    gallery: [],
    links: [{ label: 'APEX & Ignite brand identity', href: '/work/apex-brand' }],
  },
  {
    slug: 'moduleaf-erp-platform',
    title: 'Custom All-In-One ERP Platform',
    year: 'Ongoing',
    disciplines: ['software', 'uiux', 'design', 'pm'],
    orgs: ['Moduleaf'],
    tags: ['Innovation'],
    summary: "One platform for all of Moduleaf's business and workspace apps, from books and CRM to chat and meetings.",
    role: 'Designer, developer and product owner',
    tools: ['Rust', 'React', 'TypeScript', 'Vite', 'PostgreSQL'],
    overview: [
      'A small company can end up paying for and switching between a dozen separate tools. I am designing and deploying a custom online ERP suite that serves as a single platform for Moduleaf’s business and workspace apps.',
      'The suite covers Books, CRM, People, Mail, Drive, Calendar, Wiki and Learn, plus Grapevine for chat, calls and meetings, all sharing one set of data and one design system. It is built with Rust, React, TypeScript, Vite and PostgreSQL.',
    ],
    highlights: [
      'Nine apps in one suite: Books, CRM, People, Mail, Drive, Calendar, Wiki, Learn and Grapevine',
      'Grapevine brings chat, calls and meetings into the same workspace',
      'Rust back end with a React and TypeScript front end on PostgreSQL',
    ],
    gallery: [],
  },
]

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug)
