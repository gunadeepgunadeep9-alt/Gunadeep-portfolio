export interface EducationItem {
  id: string;
  index: string;
  level: string;
  qualification: string;
  institution: string;
  location: string;
  focus: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Programming' | 'Web Development' | 'Core Domain';
  summary: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: 'AI & IoT' | 'Web Development';
  tagline: string;
  description: string;
  details: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  repositoryUrl: string | null;
  githubProfileUrl: string;
  featured?: boolean;
}

export const PERSONAL_INFO = {
  name: 'E T Gunadeep',
  degree: 'B.Tech in Artificial Intelligence and Machine Learning',
  university: 'REVA University, Bengaluru',
  location: 'Bengaluru, Karnataka, India',
  email: 'gunadeepgunadeep9@gmail.com',
  github: 'https://github.com/gunadeepgunadeep9-alt',
  linkedin: 'https://www.linkedin.com/in/et-gunadeep-aa43/',
  heroImage: '/src/assets/images/hero_aiml_visual_1796197498183.jpg',
  heroImageAlt:
    'Architectural dark navy aluminum plates and translucent glass prism refracting cyan and cobalt light',
  heroSummary:
    'Undergraduate student at REVA University, Bengaluru, building intelligent monitoring systems and responsive web applications grounded in artificial intelligence, machine learning, and core software engineering.',
  aboutParagraphs: [
    'I am E T Gunadeep, a B.Tech student specializing in Artificial Intelligence and Machine Learning at REVA University, Bengaluru. My academic journey is centered on understanding how data-driven models and clean software interfaces solve everyday real-world problems.',
    'From developing AI and IoT-based water quality monitoring concepts to crafting responsive web applications for event booking and mobile services, I enjoy combining algorithmic thinking with practical, user-focused web development.',
  ],
};

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'btech-aiml',
    index: '01',
    level: 'Undergraduate Degree',
    qualification: 'B.Tech in Artificial Intelligence and Machine Learning',
    institution: 'REVA University',
    location: 'Bengaluru, Karnataka',
    focus:
      'Focused on Artificial Intelligence, Machine Learning, Python, C Programming, and Web Technologies.',
  },
  {
    id: 'intermediate',
    index: '02',
    level: 'Pre-University / Higher Secondary',
    qualification: 'Intermediate',
    institution: 'Narayana College',
    location: 'Hindupur, Andhra Pradesh',
    focus:
      'Completed higher secondary academic foundation preparing for engineering studies.',
  },
  {
    id: 'ssc',
    index: '03',
    level: 'Secondary Education',
    qualification: '10th Class',
    institution: 'Panchajanya School',
    location: 'Hindupur, Andhra Pradesh',
    focus:
      'Completed secondary school education with strong grounding in mathematics and science.',
  },
];

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    summary:
      'Primary language for scripting, data processing, and building artificial intelligence and machine learning workflows.',
  },
  {
    id: 'c-programming',
    name: 'C Programming',
    category: 'Programming',
    summary:
      'Structured programming fundamentals, algorithmic problem solving, memory concepts, and low-level logic.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Web Development',
    summary:
      'Interactive client-side logic, dynamic UI behavior, event handling, and modern web application development.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web Development',
    summary:
      'Semantic document structure, accessible forms, and clean markup for responsive web pages.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web Development',
    summary:
      'Responsive layouts, visual hierarchy, modern styling, and adaptive interfaces across desktop, tablet, and mobile.',
  },
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    category: 'Core Domain',
    summary:
      'Foundational AI concepts applied to intelligent monitoring, reasoning systems, and smart automation.',
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    category: 'Core Domain',
    summary:
      'Data analysis, pattern recognition, and anomaly identification for sensor and application data.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aquasense-ai',
    index: '01',
    title: 'AquaSense AI',
    category: 'AI & IoT',
    tagline: 'AI and IoT-Based Smart Water Quality Monitoring System',
    description:
      'AquaSense AI monitors water quality using parameters such as pH, turbidity, temperature, and TDS. It provides a dashboard for monitoring water quality and identifying abnormal readings.',
    details: [
      'Tracks key water quality parameters including pH, turbidity, temperature, and Total Dissolved Solids (TDS).',
      'Combines IoT sensor concepts with AI-driven monitoring to highlight abnormal readings promptly.',
      'Provides a structured monitoring dashboard designed for clear observation of water quality metrics.',
    ],
    technologies: ['Python', 'Artificial Intelligence', 'Machine Learning', 'IoT', 'HTML', 'CSS', 'JavaScript'],
    image: '/src/assets/images/project_aquasense_ai_1796197499451.jpg',
    imageAlt: 'Smart water quality monitoring sensor probe suspended over rippling clear water under cool navy lighting',
    repositoryUrl: null,
    githubProfileUrl: 'https://github.com/gunadeepgunadeep9-alt',
    featured: true,
  },
  {
    id: 'ipl-ticket-booking',
    index: '02',
    title: 'IPL Ticket Booking Website',
    category: 'Web Development',
    tagline: 'Responsive Match Discovery & Ticket Booking Web Application',
    description:
      'A responsive web application for browsing IPL matches and booking tickets with a clear layout tailored for desktop, tablet, and mobile screens.',
    details: [
      'Allows visitors to browse scheduled IPL matches in an organized, easy-to-scan layout.',
      'Streamlines the ticket selection and booking workflow with responsive form interactions.',
      'Built with clean front-end web technologies for consistent display across devices.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: '/src/assets/images/project_ipl_booking_1796197498268.jpg',
    imageAlt: 'Twilight view of a modern floodlit cricket stadium bowl under a dark navy night sky',
    repositoryUrl: null,
    githubProfileUrl: 'https://github.com/gunadeepgunadeep9-alt',
  },
  {
    id: 'mobilecare-website',
    index: '03',
    title: 'MobileCare Website',
    category: 'Web Development',
    tagline: 'Responsive Mobile Services & Customer Booking Platform',
    description:
      'A responsive website for mobile services, service booking, and customer contact, presenting repair offerings and inquiries in a clear customer-friendly interface.',
    details: [
      'Showcases mobile repair and maintenance services with structured navigation.',
      'Includes dedicated service booking and customer contact sections for straightforward requests.',
      'Designed responsively so users can inquire or book services seamlessly from mobile phones or desktops.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: '/src/assets/images/project_mobilecare_web_1796197498661.jpg',
    imageAlt: 'Modern smartphone alongside precision aluminum repair tools on a dark navy studio surface',
    repositoryUrl: null,
    githubProfileUrl: 'https://github.com/gunadeepgunadeep9-alt',
  },
];

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
];
