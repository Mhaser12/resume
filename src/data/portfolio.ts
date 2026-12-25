export type SkillCategoryId =
  | 'all'
  | 'frontend'
  | 'backend'
  | 'programming'
  | 'databases'
  | 'data-analytics'
  | 'tools';

export interface SkillCategory {
  id: Exclude<SkillCategoryId, 'all'>;
  issueNumber: string;
  label: string;
  powerTitle: string;
  summary: string;
  accent: 'red' | 'blue';
  skills: string[];
}

export interface Mission {
  id: string;
  issueCode: string;
  title: string;
  subtitle: string;
  technologies: string[];
  highlights: string[];
  imageKey: AssetKey;
  imageAlt: string;
  sfx: string;
  accent: 'red' | 'blue';
  statusNote: string;
}

export interface EducationEntry {
  id: string;
  issueNumber: string;
  degree: string;
  institution: string;
  period: string;
  phase: string;
  accent: 'red' | 'blue';
}

export interface AchievementEntry {
  id: string;
  badgeCode: string;
  kind: 'Certification' | 'Achievement';
  title: string;
  issuer: string;
  detail: string;
  accent: 'red' | 'blue';
}

export type AssetKey =
  | 'nycSkyline'
  | 'spiderClimbing'
  | 'heroSkyline'
  | 'originDesk'
  | 'missionMeeting'
  | 'missionOffice'
  | 'contactSkyline';

export const NAV_LINKS = [
  { href: '#origin', label: 'Origin Story', shortLabel: 'Origin' },
  { href: '#superpowers', label: 'Superpowers', shortLabel: 'Skills' },
  { href: '#missions', label: 'Missions', shortLabel: 'Missions' },
  { href: '#education', label: 'Training Arc', shortLabel: 'Training' },
  { href: '#achievements', label: 'Hall of Heroes', shortLabel: 'Heroes' },
] as const;

export const ASSET_DIMENSIONS: Record<AssetKey, { width: number; height: number }> = {
  nycSkyline: { width: 1376, height: 768 },
  spiderClimbing: { width: 896, height: 1200 },
  heroSkyline: { width: 1376, height: 768 },
  originDesk: { width: 1200, height: 896 },
  missionMeeting: { width: 1376, height: 768 },
  missionOffice: { width: 1376, height: 768 },
  contactSkyline: { width: 1376, height: 768 },
};

export const DEVELOPER_PROFILE = {
  projectName: 'The Amazing Developer',
  tagline: 'With great code comes great responsibility.',
  heroHeadline: 'Your Friendly Neighbourhood Developer',
  name: 'Ansari Mohammed Mhaser',
  role: 'Full-Stack Web Developer · Data Analyst',
  supportingText:
    'Turning ideas into interactive digital experiences, one line of code at a time.',
  email: 'mhaseransari@gmail.com',
  location: 'Mumbai, Maharashtra, India',
  originParagraphs: [
    'Computer Science postgraduate student with hands-on experience building full-stack web applications using React.js, Node.js and Express, backed by MongoDB and MySQL, along with data analysis in Python, Pandas and Power BI.',
    'Seeking an entry-level Web Developer or Data Analyst role to build reliable, scalable applications and grow within a collaborative technical team.',
  ],
  targetRoles: ['Web Developer', 'Data Analyst'],
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    issueNumber: '01',
    label: 'Frontend',
    powerTitle: 'Web Craft',
    summary: 'Responsive interfaces and modern component styling engineered for desktop, tablet, and mobile screens.',
    accent: 'red',
    skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    id: 'backend',
    issueNumber: '02',
    label: 'Backend',
    powerTitle: 'Server Force',
    summary: 'Server-side JavaScript application logic and structured REST API integration.',
    accent: 'blue',
    skills: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    id: 'programming',
    issueNumber: '03',
    label: 'Programming',
    powerTitle: 'Core Syntax',
    summary: 'Foundational languages used across full-stack web applications and analytical workflows.',
    accent: 'red',
    skills: ['JavaScript', 'TypeScript', 'Python'],
  },
  {
    id: 'databases',
    issueNumber: '04',
    label: 'Databases',
    powerTitle: 'Data Vaults',
    summary: 'Document and relational persistence supporting full CRUD application workflows.',
    accent: 'blue',
    skills: ['MongoDB', 'MySQL'],
  },
  {
    id: 'data-analytics',
    issueNumber: '05',
    label: 'Data Analytics',
    powerTitle: 'Insight Sense',
    summary: 'Data preparation, numerical computation, reporting, and visual analysis.',
    accent: 'red',
    skills: ['Pandas', 'NumPy', 'Power BI', 'Advanced Excel'],
  },
  {
    id: 'tools',
    issueNumber: '06',
    label: 'Tools',
    powerTitle: 'Utility Belt',
    summary: 'Version control, API inspection, and development tooling for collaborative engineering.',
    accent: 'blue',
    skills: ['Git', 'GitHub', 'Postman', 'VS Code'],
  },
];

export const MISSIONS: Mission[] = [
  {
    id: 'online-web-meeting',
    issueCode: 'Mission 01',
    title: 'Online Web Meeting Application',
    subtitle: 'Video Meeting & Communication Platform',
    technologies: ['React.js', 'Node.js', 'Express'],
    highlights: [
      'Built a full-stack video meeting and communication platform with a React.js frontend and Node.js/Express backend.',
      'Designed responsive user interfaces that work across screen sizes.',
      'Managed the codebase with Git-based version control workflows.',
    ],
    imageKey: 'missionMeeting',
    imageAlt:
      'Original comic-book illustration of connected holographic video meeting frames over a deep navy night cityscape',
    sfx: 'ZAP!',
    accent: 'red',
    statusNote: 'Live deployment link not published yet. Source walkthrough available on request.',
  },
  {
    id: 'office-management-system',
    issueCode: 'Mission 02',
    title: 'Office Management System',
    subtitle: 'Database-Driven Operations Platform',
    technologies: ['Full-Stack', 'Database-Driven'],
    highlights: [
      'Built a database-backed web application to manage office records and streamline routine data operations.',
      'Implemented complete CRUD functionality connecting the user interface to backend logic.',
    ],
    imageKey: 'missionOffice',
    imageAlt:
      'Original isometric graphic-novel illustration of connected data vaults and office record pipelines',
    sfx: 'BAM!',
    accent: 'blue',
    statusNote: 'Live deployment link not published yet. Technical overview available on request.',
  },
];

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'msc-cs',
    issueNumber: 'Arc 02',
    degree: 'M.Sc. Computer Science',
    institution: 'Mumbai University',
    period: '2026 – Present',
    phase: 'Postgraduate Studies',
    accent: 'red',
  },
  {
    id: 'bsc-cst',
    issueNumber: 'Arc 01',
    degree: 'B.Sc. Computer Science and Technology',
    institution: 'Burhani College, Mumbai',
    period: '2023 – 2026',
    phase: 'Undergraduate Studies',
    accent: 'blue',
  },
];

export const ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: 'udemy-bootcamp',
    badgeCode: 'Honor 01',
    kind: 'Certification',
    title: 'The Complete Full-Stack Web Development Bootcamp',
    issuer: 'Udemy',
    detail: 'Instructor: Dr. Angela Yu',
    accent: 'red',
  },
  {
    id: 'taekwondo-bronze',
    badgeCode: 'Honor 02',
    kind: 'Achievement',
    title: 'Bronze Medalist',
    issuer: 'District-level Taekwondo Competition',
    detail: 'Competitive martial arts discipline & focus',
    accent: 'blue',
  },
];
