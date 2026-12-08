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
  { id: 'about', number: '01', name: 'JAVA ENGINEER', type: 'PERSONAL PROFILE', model: 'supercar', accent: '#e84b43', eyebrow: 'THE ENGINEER', description: 'Software Engineer building enterprise backend applications.' },
  { id: 'experience', number: '02', name: 'BACKEND SYSTEMS', type: 'CAREER HISTORY', model: 'formula', accent: '#d8e1ec', eyebrow: 'PROFESSIONAL EXPERIENCE', description: 'Scalable Java services, REST APIs and cloud deployments.' },
  { id: 'projects', number: '03', name: 'BUILD ARCHIVE', type: 'PROJECT PORTFOLIO', model: 'hypercar', accent: '#36c96b', eyebrow: 'SELECTED PROJECTS', description: 'Backend, generative AI and machine-learning projects.' }
];

export const profile = {
  name: 'Gana Sasank Reddy Gajjala',
  role: 'Software Engineer · Java Full Stack Developer',
  location: 'Bengaluru, Karnataka',
  tagline: 'JAVA / BACKEND / CLOUD & DEVOPS',
  summary: 'Software Engineer with 2+ years of experience developing enterprise backend applications using Java, Spring Boot, microservices, and RESTful APIs. Skilled in building scalable, secure, cloud-native solutions with AWS, Hibernate, Docker, Kubernetes, and CI/CD. Experienced integrating AI-powered solutions while following software engineering best practices, SDLC, and Agile methodologies.',
  education: 'B.E. Information Science & Engineering',
  educationPeriod: '2019 — 2023',
  college: 'New Horizon College of Engineering',
  cgpa: '9.22',
  email: 'ganasasankforit@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ganasasank/',
  github: 'https://github.com/GanaSasank',
  resume: '/Ganasasank_Reddy_Java_FullStack.pdf'
};

export const experience = [
  { company: 'Netradyne', title: 'Software Engineer', period: 'Dec 2025 — Present', points: ['Develop and maintain scalable Java and Spring Boot services and REST APIs for intelligent transportation and AI-powered applications.', 'Optimize backend services and database interactions to improve performance and production availability.', 'Use AWS S3, IAM, and CloudWatch for secure storage, monitoring, and application management.', 'Collaborate with QA, DevOps, and product owners across the SDLC, from development through deployment and production support.', 'Monitor applications, analyze logs, debug issues, and tune performance to improve system stability and reliability.', 'Follow secure coding standards, participate in code reviews, and improve backend architecture and deployment processes.'] },
  { company: 'CGI Group', title: 'Software Developer Apprentice', period: 'Sep 2024 — Sep 2025', points: ['Engineered a SCIM-compliant user-provisioning system with Java and Spring Boot for identity synchronization across enterprise platforms.', 'Implemented bulk user provisioning in a single REST API with fault tolerance for partial failures.', 'Designed and optimized REST APIs, reducing database calls and improving response times for complex operations.', 'Built dynamic search using the Hibernate Criteria API to filter complex and nested entities.', 'Maintained over 80% unit-test coverage with JUnit and Mockito to improve stability and reduce regressions.', 'Deployed and managed Spring Boot microservices on Google Anthos Kubernetes clusters.', 'Contributed to debugging, testing, monitoring, and performance optimization of backend applications.'] },
  { company: 'VerveNest Technologies Pvt. Ltd.', title: 'Chatbot Developer Intern', period: 'Feb 2023 — Apr 2023', points: ['Developed backend services and REST APIs for AI-enabled chatbot applications.', 'Integrated backend services with frontend applications and third-party APIs for conversational experiences.', 'Debugged, tested, and optimized performance to improve chatbot response times and reliability.', 'Collaborated with development teams using Agile methodologies to deliver maintainable software.'] }
];

export const projects = [
  { name: 'SupplySync — Inventory Management Platform', category: 'CAMPUS PLACEMENT · BACKEND', description: 'A backend-driven web application for campus placement workflows, including student registration, authentication, profile management, role-based access, and eligibility validation.', stack: 'REST APIs · Relational Database · SQL · Access Control', status: 'PROJECT OVERVIEW', link: '' },
  { name: 'RAG Knowledge Assistant', category: 'GENERATIVE AI · KNOWLEDGE RETRIEVAL', description: 'A retrieval-augmented question-answering system for enterprise documents, with document chunking, embeddings, semantic search, and multi-user API services.', stack: 'Python · LangChain · FastAPI · Vector Database · OpenAI', status: 'PROJECT OVERVIEW', link: '' },
  { name: 'Diabetes Prediction Platform', category: 'MACHINE LEARNING · HEALTHCARE', description: 'A clinical-data prediction workflow with preprocessing, feature engineering, and evaluation of Logistic Regression, Random Forest, and SVM models for user-facing predictions.', stack: 'Python · FastAPI · MLflow · PostgreSQL', status: 'PROJECT OVERVIEW', link: '' }
];

export const skills = [
  { category: 'Programming Languages', items: ['Java', 'Python', 'SQL', 'JavaScript', 'React.js'] },
  { category: 'Backend Technologies', items: ['Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'Microservices', 'SCIM', 'OAuth 2.0', 'JWT'] },
  { category: 'Cloud & DevOps', items: ['AWS (S3, IAM, CloudWatch, Lambda, DynamoDB, CloudFormation)', 'Docker', 'Kubernetes (Google Anthos)', 'Jenkins', 'GitHub Actions', 'CI/CD'] },
  { category: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
  { category: 'Messaging & Monitoring', items: ['ActiveMQ (JMS)', 'New Relic APM'] },
  { category: 'Testing & Security', items: ['JUnit 5', 'Mockito', 'WebInspect'] }
];
