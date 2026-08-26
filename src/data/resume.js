/**
 * Single source of truth for every word on the site.
 *
 * Transcribed from `satya resuma 04-2026.pdf`. Nothing here is invented — if a
 * field was not in the résumé it is either omitted or explicitly marked, so the
 * page never states something the résumé does not support.
 *
 * To update the site, edit this file. No component hardcodes content.
 */

export const profile = {
  name: 'Kasula Satyakann',
  /* Shown as two display lines in the hero. */
  nameLines: ['Kasula', 'Satyakann'],
  shortName: 'Satyakann',
  role: 'Computer Science Student',
  /* Kept short enough to stay on one or two lines at every breakpoint. */
  roleLong: 'CS Student · ML & Full-Stack Developer',
  location: 'Hyderabad, India',
  email: 'satyaking133@gmail.com',
  phone: '+91 9666423177',
  /* E.164, for the tel: href — the display string keeps the résumé's spacing. */
  phoneHref: '+919666423177',
  tagline:
    'I build real-time intelligent systems and scalable web applications — from gesture recognition in Python to production backends in MySQL and PHP.',
  summary:
    'Motivated Computer Science student with hands-on experience in Machine Learning, Backend Development (MySQL), and Frontend technologies. Skilled in building real-time intelligent systems and scalable web applications. Seeking an opportunity to apply problem-solving skills and technical knowledge in a growth-oriented role.',
  resumeFile: 'Kasula-Satyakann-Resume.pdf',
};

/** Ordered nav model. `id` must match the corresponding <section id>. */
export const sections = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

/** Counts are literal facts drawn from the sections below — not estimates. */
export const stats = [
  { value: '3', label: 'Internships &\nsimulations' },
  { value: '4', label: 'Projects\nshipped' },
  { value: '4', label: 'Certifications\nearned' },
  { value: '10', unit: 'km', label: 'Marathon\ncompleted' },
];

export const skillGroups = [
  {
    title: 'Programming',
    items: ['Java', 'Python', 'C'],
  },
  {
    title: 'Web Development',
    items: ['HTML', 'CSS', 'JavaScript', 'React.js (Basic)', 'Node.js (Basic)', 'PHP'],
  },
  {
    title: 'Database',
    items: ['MySQL'],
  },
  {
    title: 'Core Concepts',
    items: ['Data Structures', 'OOP', 'DBMS'],
  },
  {
    title: 'Domains',
    items: ['Machine Learning', 'Data Science', 'Cybersecurity (beginner)'],
  },
  {
    title: 'Tools',
    items: ['VS Code', 'Git', 'Power BI'],
  },
  {
    title: 'Soft Skills',
    items: ['Problem Solving', 'Teamwork', 'Communication', 'Leadership'],
  },
];

/**
 * `period` is omitted where the résumé gives no date — rendering an empty slot
 * is better than guessing one.
 */
export const experience = [
  {
    role: 'Web Development Intern',
    org: 'ZS Consultant',
    period: 'May 2025 — Jun 2025',
    points: [
      'Developed backend features for a live production platform (Edu-Soft).',
      'Designed and optimized MySQL database structures.',
      'Worked with PHP, JavaScript, and relational databases.',
      'Collaborated in an agile development environment.',
    ],
    tags: ['PHP', 'MySQL', 'JavaScript', 'Agile'],
  },
  {
    role: 'Research & Digital Operations Intern',
    org: 'Cannibals Media',
    points: [
      'Conducted structured research and SEO-based content development.',
      'Delivered projects under strict deadlines with cross-team coordination.',
    ],
    tags: ['Research', 'SEO', 'Coordination'],
  },
  {
    role: 'Technology Job Simulation',
    org: 'Deloitte (Forage)',
    points: [
      'Solved real-world coding challenges and applied structured development workflows.',
    ],
    tags: ['Problem Solving', 'Workflows'],
  },
];

/**
 * `glow` is the hue triplet handed to <BorderGlow> ("H S L" channels). The four
 * values walk a short arc around the scarlet accent so the grid reads as one
 * family rather than four unrelated cards.
 */
export const projects = [
  {
    name: 'Sign2Text',
    subtitle: 'Gesture-Based AI Control System',
    blurb:
      'A real-time hand gesture recognition system that turns camera input into commands and readable text.',
    points: [
      'Built real-time hand gesture recognition using Python and OpenCV.',
      'Converted gestures into commands and text outputs.',
      'Improved accuracy and performance using optimized ML techniques.',
    ],
    tags: ['Python', 'OpenCV', 'Machine Learning', 'Real-time'],
    glow: '352 90 68',
  },
  {
    name: 'AcadAura',
    subtitle: 'Academic ERP System',
    blurb:
      'A full-stack academic management platform with role-aware dashboards over a normalized schema.',
    points: [
      'Developed a full-stack academic management platform.',
      'Designed a normalized MySQL database schema.',
      'Implemented role-based dashboards and workflow automation.',
    ],
    tags: ['Full-stack', 'MySQL', 'Role-based access', 'Automation'],
    glow: '18 88 66',
  },
  {
    name: 'Smart Bus Scheduling System',
    subtitle: 'Adaptive Transit Simulation',
    blurb:
      'Sensor-driven passenger detection feeding a scheduling simulation that adapts to live demand.',
    points: [
      'Designed sensor-based passenger detection logic.',
      'Developed an adaptive scheduling simulation for real-time optimization.',
    ],
    tags: ['Sensors', 'Simulation', 'Optimization'],
    glow: '330 85 70',
  },
  {
    name: 'CFG Minimization Tool',
    subtitle: 'Formal Grammar Utility',
    blurb:
      'Reduces context-free grammars by stripping symbols that can never contribute to a derivation.',
    points: [
      'Implemented algorithms to remove useless symbols in grammars.',
      'Improved parsing efficiency and grammar clarity.',
    ],
    tags: ['Algorithms', 'Formal Grammars', 'Parsing'],
    glow: '5 92 64',
  },
];

export const education = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    org: 'Aurora University',
    /* The résumé's "2024 - 2028" sits ambiguously between sections in the PDF;
       read here as the degree's date range. */
    period: '2024 — 2028',
  },
];

export const leadership = [
  {
    role: 'Class Representative',
    org: 'Aurora University',
    points: [
      'Managed communication between faculty and students.',
      'Led academic coordination and student initiatives.',
    ],
  },
  { role: 'Member', org: 'Algorand Blockchain Club' },
  { role: 'Volunteer', org: 'Algorand India Summit 2025' },
];

export const achievements = [
  'Completed 10 km Marathon — Global Grace Health',
  'Participated in AI/ML and Entrepreneurship workshops',
];

export const certifications = [
  { name: 'Java Programming Fundamentals', issuer: 'Infosys Springboard' },
  { name: 'Python Programming', issuer: 'Infosys' },
  { name: 'AI for Beginners', issuer: 'HP' },
  { name: 'R Programming', issuer: 'Coursera' },
];
