export type GarageSection = 'about' | 'experience' | 'projects';
export type Vehicle = {
  id: GarageSection;
  number: string;
  name: string;
  type: string;
  model: 'supercar' | 'formula' | 'hypercar';
  accent: string;
  eyebrow: string;
  description: string;
};

export const vehicles: Vehicle[] = [
  { id: 'about', number: '01', name: 'GT STREET SPEC', type: 'PERSONAL PROFILE', model: 'supercar', accent: '#e84b43', eyebrow: 'THE DRIVER', description: 'Meet the engineer behind the wheel.' },
  { id: 'experience', number: '02', name: 'FORMULA ENGINEERING', type: 'CAREER PADDOCK', model: 'formula', accent: '#d8e1ec', eyebrow: 'THE PIT CREW', description: 'Professional experience, systems and engineering.' },
  { id: 'projects', number: '03', name: 'HYPERCAR LAB', type: 'PROJECT ARCHIVE', model: 'hypercar', accent: '#e9b45d', eyebrow: 'THE MACHINES', description: 'Experiments, builds and things brought to life.' }
];

export const profile = {
  name: 'Gana Sasank',
  role: 'Technical Engineer · AI & Robotics Explorer',
  location: 'India',
  tagline: 'ENGINEERED TO BUILD. BUILT TO EXPLORE.',
  summary: 'I work across production troubleshooting and backend engineering while exploring artificial intelligence and robotics. I enjoy investigating real-world problems and turning ideas into useful, practical systems.',
  education: 'B.E. Information Science Engineering',
  college: 'New Horizon College of Engineering',
  cgpa: '9.22',
  email: '',
  linkedin: '',
  github: '',
  instagram: '',
  resume: ''
};

export const experience = [
  { company: 'Netradyne', title: 'Technical Engineer', period: 'Dec 2025 — Present', points: ['Production application troubleshooting and investigation', 'REST API debugging and SQL/database investigation', 'Linux/server troubleshooting, monitoring and incident management', 'Investigate and resolve issues, escalating complex cases when needed'] },
  { company: 'CGI', title: 'Software Developer Apprentice', period: 'Sep 2024 — Sep 2025', points: ['Backend development using Java 17 and Spring Boot', 'Spring MVC, Hibernate and PostgreSQL', 'Worked with React in an enterprise application environment'] }
];

export const projects = [
  { name: 'PrivacyCam', category: 'ANDROID · COMPUTER VISION', description: 'An Android screen-privacy camera project using on-device face detection.', stack: 'Kotlin · Jetpack Compose · CameraX · ML Kit', status: 'PROJECT DETAILS TO COMPLETE', link: '' },
  { name: 'Smart Door Unlock System', category: 'IEEE PUBLICATION', description: '“No Key - Smart Door Unlock System Using Fingerprint from Bluetooth Device.”', stack: 'Bluetooth · Fingerprint-based access concept', status: 'PUBLICATION LINK TO ADD', link: 'https://ieeexplore.ieee.org/document/10112928' },
  { name: 'AI Incident Summarizer', category: 'AI · BACKEND CONCEPT', description: 'An AI-assisted incident analysis project concept for summarizing operational context and logs.', stack: 'Python · LangChain · Redis · Spring Boot', status: 'REPOSITORY LINK TO ADD', link: '' }
];
