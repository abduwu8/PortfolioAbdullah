import fladdraLogo from '../assets/Logos/fladdralogo.jfif'
import jioLogo from '../assets/Logos/Reliance_Jio.png'
import oviverseLogo from '../assets/Logos/oviverse.png'

export const experiences = [
  {
    id: 'jio',
    company: 'Jio, Reliance',
    logo: jioLogo,
    logoClassName: 'rounded-full bg-[#0A2885] overflow-hidden',
    logoImageClassName: 'h-full w-full scale-[1.12] object-cover object-center',
    location: 'Navi Mumbai (Onsite)',
    role: 'Software Engineer Intern',
    type: 'Intern',
    start: '05.2026',
    end: '08.2026',
    bullets: [
      'Worked with Go (Golang) on Jio engineering projects, building and extending backend services.',
      'Contributed to production codebases alongside platform teams across internal Jio initiatives.',
      'Shipped features and fixes in a fast-paced onsite environment with cross-functional collaboration.',
    ],
    stack: ['Go', 'Backend', 'Microservices', 'Production'],
  },
  {
    id: 'fladdra',
    company: 'Fladdra Tech.',
    logo: fladdraLogo,
    logoClassName: 'rounded-md overflow-hidden bg-p-surface',
    logoImageClassName: 'h-full w-full object-contain',
    location: 'Pune (Remote)',
    role: 'Software Development Intern',
    type: 'Intern',
    start: '06.2025',
    end: '08.2025',
    bullets: [
      'Built a returns management platform: React Native app, React admin dashboard, Django + PostgreSQL backend.',
      'Implemented Oracle EBS sync and a multi-tenant architecture for multiple business units.',
      'Automated approvals and notifications to reduce manual work and speed up turnaround.',
    ],
    stack: ['React Native', 'React', 'Django', 'PostgreSQL', 'Oracle EBS'],
  },
  {
    id: 'oviverse',
    company: 'OviVerse Pvt Ltd.',
    logo: oviverseLogo,
    logoClassName: 'rounded-md overflow-hidden bg-p-surface',
    logoImageClassName: 'h-full w-full object-contain',
    location: 'Manipur (Remote)',
    role: 'Full-Stack Developer Intern',
    type: 'Intern',
    start: '02.2025',
    end: '04.2025',
    bullets: [
      'Built and optimized RESTful APIs to improve performance and data flow.',
      'Shipped responsive React.js UIs with secure, efficient Node.js backend services.',
      'Partnered across teams to align features with user needs and business goals.',
    ],
    stack: ['React.js', 'Node.js', 'REST APIs', 'Full-Stack'],
  },
]
