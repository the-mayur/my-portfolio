export interface NavItem {
  id: string;
  label: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  accent: 'blue' | 'cyan' | 'copper' | 'violet';
  note?: string;
  skills: {
    name: string;
    description: string;
  }[];
}

export interface ProjectItem {
  id: string;
  tabLabel: string;
  tabIndex: number;
  accentColor: string;
  tag: string;
  category: 'Hardware & IoT' | 'Software';
  title: string;
  subtitle: string;
  visualType: 'motorsense' | 'blind-stick' | 'nirvacheforge' | 'techpilot';
  technologies: string[];
  description: string;
  contribution: string;
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  duration: string;
  summary: string;
  highlights: string[];
}

export const PROFILE = {
  name: 'Mayur Mhaske',
  title: 'Electronics & Telecommunication Engineer',
  tagline: 'Connecting Ideas. Engineering Intelligence.',
  concept: 'FROM CIRCUITS TO INNOVATION',
  status: 'SYSTEM ONLINE',
  aboutSummary:
    'I am an Electronics and Telecommunication Engineering student passionate about hardware development, embedded systems, IoT, custom PCB design, and practical prototyping. I enjoy taking ideas from schematic capture and soldering on the bench to working firmware and connected systems.',
  education: {
    school: 'VIIT Pune',
    degree: 'B.Tech in Electronics and Telecommunication Engineering',
  },
  focusAreas: [
    'Hardware Development',
    'Embedded Systems',
    'IoT & Telemetry',
    'PCB Design (KiCad)',
    'Prototyping & Soldering',
    'Circuit Testing & Debugging',
  ],
  contact: {
    headline: "Have an Idea? Let's Connect.",
    email: 'mayurmhaske@gmail.com',
    phone: '+91 80552 30827',
    whatsappNumber: '918055230827', // Country code + number without '+' or spaces
    web3formsAccessKey: '', // Optional: if set, uses Web3Forms; otherwise uses FormSubmit directly to email
    location: 'Pune, Maharashtra, India',
    availability: 'Open to Internships, Full-Time Roles & Freelance Builds',
    linkedin: 'https://www.linkedin.com/in/mayur-mhaske-',
    linkedinLabel: 'linkedin.com/in/mayur-mhaske-',
    github: 'https://github.com/the-mayur',
    githubLabel: 'github.com/the-mayur',
  },
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'microcontrollers',
    title: 'Microcontrollers',
    accent: 'cyan',
    skills: [
      { name: 'ESP32', description: 'Wi-Fi/BLE IoT acquisition and connected embedded systems' },
      { name: 'ATmega328P', description: 'Standalone bare-chip custom PCB integration' },
      { name: 'Arduino', description: 'Rapid hardware prototyping and sensor validation' },
      { name: '8051', description: 'Register-level architecture, timers, and port control' },
    ],
  },
  {
    id: 'hardware',
    title: 'Hardware & PCB',
    accent: 'copper',
    skills: [
      { name: 'Circuit Design', description: 'Schematic capture and power rail design' },
      { name: 'PCB Design', description: 'Layout routing, ground planes, and DRC verification' },
      { name: 'KiCad', description: 'Symbols, footprints, multi-layer routing, and Gerbers' },
      { name: 'Prototyping & Soldering', description: 'Through-hole, SMD rework, and bench assembly' },
      { name: 'Circuit Debugging', description: 'Signal probing, continuity checks, and fault isolation' },
      { name: 'Hardware Integration', description: 'Combining MCUs, sensors, and power stages' },
    ],
  },
  {
    id: 'communication',
    title: 'Communication & Embedded',
    accent: 'blue',
    skills: [
      { name: 'UART', description: 'Serial debugging, bootloaders, and telemetry links' },
      { name: 'I2C', description: 'Two-wire interfacing for digital sensors and displays' },
      { name: 'SPI', description: 'High-speed synchronous peripheral communication' },
      { name: 'GPIO / ADC / PWM', description: 'Digital I/O, analog sampling, and actuator control' },
    ],
  },
  {
    id: 'iot-interfacing',
    title: 'IoT & Interfacing',
    accent: 'cyan',
    skills: [
      { name: 'Sensors', description: 'Ultrasonic, current, voltage, temperature, and vibration' },
      { name: 'Embedded Systems', description: 'Deterministic hardware and firmware co-design' },
      { name: 'Hardware-Software Interfacing', description: 'Connecting field hardware to software dashboards' },
      { name: 'Telemetry Pipelines', description: 'Streaming sensor readings from edge MCUs to APIs' },
    ],
  },
  {
    id: 'software-ai',
    title: 'Software, AI & Backend',
    accent: 'violet',
    skills: [
      { name: 'C / C++', description: 'Embedded firmware and hardware driver development' },
      { name: 'Python', description: 'Backend services, serial logging, and test automation' },
      { name: 'FastAPI', description: 'High-performance Python APIs for IoT telemetry and web apps' },
      { name: 'Generative AI', description: 'LLM integration, prompt workflows, and intelligent tooling' },
    ],
  },
  {
    id: 'power-electronics',
    title: 'Power Electronics',
    accent: 'copper',
    note: 'Configurable list in portfolioData.ts',
    skills: [
      { name: 'MOSFET', description: 'Switching stages and load driver circuits' },
      { name: 'IGBT', description: 'High-power switching device concepts' },
      { name: 'Rectifiers', description: 'AC-to-DC conversion and filtering stages' },
      { name: 'DC-DC Converters', description: 'Step-down/step-up power rail regulation' },
      { name: 'Inverters', description: 'DC-to-AC power conversion fundamentals' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'motorsense',
    tabLabel: 'MOTORSENSE',
    tabIndex: 0,
    accentColor: '#05080B',
    tag: 'PROJECT 01 // HARDWARE & IOT',
    category: 'Hardware & IoT',
    title: 'MOTORSENSE — IoT-Based Predictive Maintenance',
    subtitle: 'ESP32-S3 · Sensors · FastAPI · React',
    visualType: 'motorsense',
    technologies: ['ESP32-S3', 'Sensors', 'FastAPI', 'React', 'IoT'],
    description:
      'An IoT-based predictive maintenance system using ESP32-S3 to monitor motor health through electrical and physical parameters, streaming live readings to a FastAPI backend and React dashboard.',
    contribution:
      'Integrated motor and electrical parameter sensors with ESP32-S3, built the hardware-to-FastAPI telemetry pipeline, and connected real-time monitoring views in React.',
    highlights: [
      'Continuous motor monitoring and electrical parameter sensing',
      'ESP32-S3 wireless acquisition node',
      'FastAPI telemetry service paired with a React dashboard',
    ],
    githubUrl: 'https://github.com/the-mayur',
  },
  {
    id: 'blind-stick',
    tabLabel: 'Blind Stick',
    tabIndex: 1,
    accentColor: '#0E1A24',
    tag: 'PROJECT 02 // CUSTOM PCB & EMBEDDED',
    category: 'Hardware & IoT',
    title: 'Blind Stick — Obstacle Detection System',
    subtitle: 'Standalone ATmega328P · Custom PCB · Ultrasonic Sensor',
    visualType: 'blind-stick',
    technologies: ['ATmega328P', 'Custom PCB', 'Ultrasonic Sensor', 'Buzzer', 'Vibration Motor'],
    description:
      'An assistive obstacle detection device built on a custom PCB using a standalone ATmega328P microcontroller and ultrasonic sensor to deliver immediate buzzer and vibration motor alerts.',
    contribution:
      'Designed the custom PCB for a standalone ATmega328P (without a dev board), integrated ultrasonic ranging, and wired the dual buzzer and vibration motor alert outputs.',
    highlights: [
      'Standalone ATmega328P circuit on a custom-designed PCB',
      'Ultrasonic distance detection for real-time obstacle awareness',
      'Combined acoustic buzzer and haptic vibration motor alerts',
    ],
    githubUrl: 'https://github.com/the-mayur',
  },
  {
    id: 'nirvacheforge',
    tabLabel: 'NirvacheForge',
    tabIndex: 2,
    accentColor: '#00B4F0',
    tag: 'PROJECT 03 // SOFTWARE',
    category: 'Software',
    title: 'NirvacheForge — Gaming Art & 3D Accessories Store',
    subtitle: 'React · Vite · Web Storefront · Order Tracking',
    visualType: 'nirvacheforge',
    technologies: ['React', 'Vite', 'Frontend Architecture', 'API Integration', 'E-Commerce'],
    description:
      'A full web storefront for NirvacheForge featuring gaming posters, wall setup packs, apparel, 3D-printed accessories, custom photo prints, wall-builder customization, and order tracking.',
    contribution:
      'Designed and built the responsive React + Vite storefront experience with API-connected catalog browsing, custom wall setup flows, and order tracking.',
    highlights: [
      'Live production web storefront deployed at nirvacheforge.in',
      'Catalog support for posters, wall setup packs, apparel, and 3D-printed accessories',
      'Custom wall builder and order tracking user flows',
    ],
    liveUrl: 'https://www.nirvacheforge.in/',
    githubUrl: 'https://github.com/the-mayur',
  },
  {
    id: 'techpilot',
    tabLabel: 'TechPilot',
    tabIndex: 3,
    accentColor: '#0284C7',
    tag: 'PROJECT 04 // SOFTWARE',
    category: 'Software',
    title: 'TechPilot — Software Engineering Project',
    subtitle: 'Web Application · Modern Frontend & API Integration',
    visualType: 'techpilot',
    technologies: ['React', 'TypeScript', 'Python / API', 'Responsive UI'],
    description:
      'A software web application project (TechPilot) focused on clean user workflows, responsive UI engineering, and structured frontend-to-backend integration.',
    contribution:
      'Built modular frontend views, state management, and API-connected workflows (details configurable in portfolioData.ts).',
    highlights: [
      'Modular React component architecture',
      'Clean responsive layout across desktop and mobile',
      'Structured API and data workflow integration',
    ],
    githubUrl: 'https://github.com/the-mayur',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'edgillence',
    role: 'Project Intern',
    organization: 'Edgillence Video Intelligence',
    location: 'Pune',
    duration: 'July 2025 – December 2025',
    summary:
      'Worked on Edge IoT hardware development spanning schematic review, component selection, bench validation, circuit testing, debugging, and hardware-software integration.',
    highlights: [
      'Edge IoT hardware development',
      'PCB schematic review and component selection',
      'Hardware validation and circuit testing',
      'Board-level debugging and hardware-software integration',
    ],
  },
  {
    id: 'electrical-technician',
    role: 'Electrical Technician',
    organization: 'Practical Experience',
    location: 'Field & Panel Work',
    duration: 'Hands-On Experience',
    summary:
      'Practical electrical field experience covering panel wiring, installation, preventive maintenance, and systematic fault diagnosis.',
    highlights: [
      'Electrical wiring & panel installation',
      'Electrical maintenance & fault diagnosis',
    ],
  },
];
