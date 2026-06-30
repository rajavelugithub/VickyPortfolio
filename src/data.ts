import { Project, Skill, Education, Certification, Achievement } from './types';

export const projectsData: Project[] = [
  {
    id: 'srms-automation',
    title: 'Cloud-Based Deployment & Automation of SRMS',
    description: 'Final Year Project centering on multi-container orchestration, custom VPC partitioning, and infrastructure automation.',
    bulletPoints: [
      'Containerized the Student Result Management System (SRMS) into NGINX and PHP layers using Docker and Docker Compose for high isolation.',
      'Deployed a multi-container architecture on AWS EC2 instances within a custom VPC with isolated public/private subnets and strict security group ingress policies.',
      'Automated end-to-end system cloud provisioning — EC2, Application Load Balancer (ALB), IAM roles, SSM access, and Auto Scaling — via Terraform Infrastructure as Code (IaC).',
      'Configured AWS ALB capabilities and validated live robust high-availability traffic routing via the dynamic ALB DNS endpoint.'
    ],
    techStack: ['Docker', 'Docker Compose', 'Terraform', 'AWS (EC2, ALB, IAM, SSM, Auto Scaling)', 'NGINX'],
    category: 'Cloud & DevOps',
    githubUrl: 'https://github.com/rajavelugithub',
    liveUrl: 'https://github.com/rajavelugithub',
    featured: true
  },
  {
    id: 'weather-dashboard',
    title: 'Weather Dashboard',
    description: 'Developed a responsive weather application that fetches real-time weather information based on user-entered city names.',
    bulletPoints: [
      'Integrated the WeatherAPI REST API using the Fetch API to display temperature, humidity, wind speed, weather conditions, and local time.',
      'Implemented asynchronous API requests, input validation, and dynamic DOM updates for a smooth user experience.'
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'WeatherAPI'],
    category: 'Web Development',
    liveUrl: 'https://weather-api-tau-three.vercel.app/',
    featured: true
  },
  {
    id: 'jokes-api',
    title: 'Jokes Generator',
    description: 'Developed an interactive web application that retrieves and displays jokes from a public REST API, featuring category filters.',
    bulletPoints: [
      'Integrated a jokes REST API utilizing modern Fetch API and asynchronous JavaScript (async/await) for seamless live data delivery.',
      'Implemented category-based filtering and content search functionalities to customize user preferences.',
      'Designed a clean, responsive user interface with modern typography, smooth transition animations, and a copy-to-clipboard feature.'
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Fetch API'],
    category: 'Web Development',
    liveUrl: 'https://jokes-api-project.vercel.app/',
    featured: true
  },
  {
    id: 'movie-finder',
    title: 'Movie Finder',
    description: 'Developed a client-side media explorer application that allows users to search for movies, view ratings, and read plot summaries.',
    bulletPoints: [
      'Integrated a movie search REST API to query comprehensive details, release years, genres, and cover artwork.',
      'Implemented a dynamic grid interface, search-as-you-type functionality, and interactive detailed information modals.',
      'Engineered a fully responsive layouts structure optimizing browsing experience across mobile and desktop devices.'
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'REST API'],
    category: 'Web Development',
    liveUrl: 'https://show-finder-sooty.vercel.app/',
    featured: true
  }
];

export const skillsData: Skill[] = [
  // Languages
  { name: 'Python', category: 'Languages', iconName: 'Code', level: 90, details: 'Basics, OOP, Multithreading, File Handling' },
  { name: 'JavaScript', category: 'Languages', iconName: 'Cpu', level: 60 },

  // Web Development
  { name: 'React.js', category: 'Web Development', iconName: 'Atom', level: 80 },
  { name: 'HTML5', category: 'Web Development', iconName: 'Globe', level: 95 },
  { name: 'CSS', category: 'Web Development', iconName: 'Palette', level: 90 },

  // Cloud
  { name: 'AWS Services', category: 'Cloud', iconName: 'Cloud', level: 75, details: 'EC2, VPC, ALB, RDS, S3, IAM, Auto Scaling' },

  // DevOps & Systems
  { name: 'Docker / Compose', category: 'DevOps & Systems', iconName: 'Box', level: 90 },
  { name: 'Terraform IaC', category: 'DevOps & Systems', iconName: 'Workflow', level: 70 },
  { name: 'Git & GitHub', category: 'DevOps & Systems', iconName: 'GitBranch', level: 94 },
  { name: 'Linux (Basics)', category: 'DevOps & Systems', iconName: 'Terminal', level: 85 }
];

export const educationData: Education[] = [
  {
    degree: 'Bachelor of Engineering — Computer Science & Design',
    institution: 'Karpagam College of Engineering, Coimbatore (Affiliated: Anna University, Chennai)',
    duration: 'Nov 2022 – April 2026',
    score: 'CGPA: 8.30',
    type: 'College'
  },
  {
    degree: 'Higher Secondary Education (Class XII)',
    institution: 'Infant Jesus Matriculation & Higher Secondary School',
    duration: 'May 2020 – April 2022',
    score: '84%',
    type: 'High School'
  },
  {
    degree: 'High School (Class X)',
    institution: 'Infant Jesus Matriculation & Higher Secondary School',
    duration: 'May 2018 – April 2020',
    score: '94%',
    type: 'Secondary School'
  }
];

export const certificationsData: Certification[] = [
  { title: 'AWS Technical Essentials', issuer: 'Udemy' },
  { title: 'Introduction to Cloud Computing', issuer: 'NPTEL' }
];

export const achievementsData: Achievement[] = [
  {
    title: 'Best Performer — Cloud Computing Workshop',
    detail: 'Awarded ₹3,000 cash prize at the ShellKode Cloud Computing Workshop organized at Karpagam Institute of Technology (March 2025).'
  },
  {
    title: 'Student Coordinator',
    detail: 'Elected Department Student Coordinator for Computer Science & Design at KCE Dhruva 2026 (Annual Technical Fest).'
  }
];
