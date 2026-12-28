export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  description: string;
  highlights: string[];
  stack: string[];
  accent: 'lime' | 'blue' | 'violet';
  visualVariant: 'botanical' | 'trade' | 'utility' | 'prism' | 'voice';
  link?: string;
}

export interface SkillNode {
  id: string;
  name: string;
  category: SkillCategoryId;
  description: string;
  connections: string[];
}

export type SkillCategoryId =
  | 'frontend'
  | 'backend'
  | 'ai'
  | 'databases'
  | 'creative'
  | 'tools';

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  shortLabel: string;
  accent: string;
  summary: string;
}

export interface Capability {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  accent: string;
}

export const SITE = {
  name: 'ANSH KUMAR',
  initials: 'AK',
  role: 'Creative Developer · AI Automation Engineer · Builder',
  tagline:
    'I build digital experiences, intelligent systems, and products that solve real problems.',
  email: 'anshkmr.in@gmail.com',
  domain: 'anshkumar.space',
  availability: 'Available for select projects',
};

export const PROJECTS: Project[] = [
  {
    id: 'freshcomushroom',
    index: '01',
    title: 'FreshcoMushroom',
    category: 'Brand Website & Digital Storefront',
    status: 'Product Showcase',
    summary:
      'A clean, modern web presence designed for presenting mushroom products with clear storytelling, product discovery, and responsive ordering flows.',
    description:
      'Focused on crisp visual hierarchy, natural earthy contrast, and straightforward product navigation across desktop and mobile devices.',
    highlights: [
      'Responsive storefront layout tailored for mobile-first browsing',
      'Structured product sections highlighting freshness and sourcing',
      'Lightweight front-end architecture focused on fast load times',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    accent: 'lime',
    visualVariant: 'botanical',
  },
  {
    id: 'kaushik-traders',
    index: '02',
    title: 'Kaushik Traders',
    category: 'Business Website & Catalog Experience',
    status: 'Commercial Build',
    summary:
      'A dependable business website for Kaushik Traders built to communicate catalog offerings clearly and make customer inquiries effortless.',
    description:
      'Designed around trust, clarity, and direct contact pathways — eliminating clutter so buyers can find what they need immediately.',
    highlights: [
      'Clear service and catalog structure for rapid scanning',
      'Conversion-oriented inquiry and contact flows',
      'Consistent responsive layouts from mobile to widescreen',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    accent: 'blue',
    visualVariant: 'trade',
  },
  {
    id: 'otool',
    index: '03',
    title: 'OTool',
    category: 'Developer & Productivity Tooling',
    status: 'Software Build',
    summary:
      'A focused utility product engineered to streamline everyday digital workflows with a clean, friction-free interface.',
    description:
      'Built with attention to speed, minimal cognitive load, and practical utility — turning repetitive tasks into fast, predictable actions.',
    highlights: [
      'Streamlined interface built for speed and clarity',
      'Modular component structure ready to expand with new utilities',
      'Keyboard-friendly, responsive interaction design',
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'REST APIs'],
    accent: 'violet',
    visualVariant: 'utility',
  },
  {
    id: 'ansh-portfolio',
    index: '04',
    title: 'Ansh Kumar Portfolio',
    category: '3D Interactive Digital Identity',
    status: 'Active Build',
    summary:
      'This interactive 3D portfolio combining frosted glassmorphism, real-time WebGL sculptures, a custom procedural paper-burn shader, and scroll storytelling.',
    description:
      'Crafted as a personal creative sandbox to blend Apple-level UI restraint with expressive WebGL shaders, smooth scrolling, and refined micro-interactions.',
    highlights: [
      'Interactive Three.js / React Three Fiber crystalline glass hero',
      'Scroll-driven procedural GLSL noise paper-burn transition',
      'Responsive frosted glass dock, 3D tilt cards, and reduced-motion fallbacks',
    ],
    stack: ['Three.js', 'React Three Fiber', 'GLSL', 'GSAP', 'Framer Motion'],
    accent: 'lime',
    visualVariant: 'prism',
    link: 'https://anshkumar.space',
  },
  {
    id: 'ai-voice-automation',
    index: '05',
    title: 'AI Voice Agents & Automation',
    category: 'AI Systems & Workflow Engineering',
    status: 'Ongoing Systems',
    summary:
      'Intelligent voice agents and end-to-end automation pipelines built to handle customer conversations, lead capture, and repetitive operational workflows.',
    description:
      'Combining modern LLM APIs, structured tool calling, webhooks, and voice interfaces into reliable systems that save real time.',
    highlights: [
      'Real-time conversational flows designed for natural voice interaction',
      'Automated webhook and API orchestration across business tools',
      'Structured prompt engineering, guardrails, and fallback handling',
    ],
    stack: ['LLMs', 'Voice AI', 'Webhooks', 'Node.js', 'Python'],
    accent: 'blue',
    visualVariant: 'voice',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend Development',
    shortLabel: 'Frontend',
    accent: '#38BDF8',
    summary: 'Accessible, responsive interfaces crafted with modern React ecosystems.',
  },
  {
    id: 'backend',
    label: 'Backend Development',
    shortLabel: 'Backend',
    accent: '#8B9EFF',
    summary: 'Clean APIs, server logic, and reliable integrations for real-world apps.',
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    shortLabel: 'AI & Auto',
    accent: '#A78BFA',
    summary: 'Practical LLM systems, voice agents, and automated business workflows.',
  },
  {
    id: 'databases',
    label: 'Databases',
    shortLabel: 'Databases',
    accent: '#38BDF8',
    summary: 'Structured data modeling and persistent storage for web products.',
  },
  {
    id: 'creative',
    label: 'Creative Development',
    shortLabel: 'Creative',
    accent: '#8B9EFF',
    summary: 'Interactive 3D scenes, custom shaders, and fluid scroll choreography.',
  },
  {
    id: 'tools',
    label: 'Tools & Technologies',
    shortLabel: 'Tools',
    accent: '#A78BFA',
    summary: 'Modern tooling for fast iteration, version control, and deployment.',
  },
];

export const SKILL_NODES: SkillNode[] = [
  // Frontend
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    description: 'Component-driven interfaces, hooks, performance tuning, and interactive state.',
    connections: ['typescript', 'nextjs', 'r3f', 'framer'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    description: 'Type-safe frontend and backend codebases built for clarity and maintainability.',
    connections: ['react', 'nodejs', 'nextjs'],
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    description: 'Full-stack React applications with routing, SSR, and modern deployment flows.',
    connections: ['react', 'typescript', 'tailwind', 'postgres'],
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    description: 'Rapid design-system styling with responsive precision and clean tokens.',
    connections: ['react', 'nextjs', 'framer'],
  },
  // Backend
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    description: 'JavaScript/TypeScript runtime for APIs, webhooks, and automation services.',
    connections: ['typescript', 'rest', 'python', 'postgres'],
  },
  {
    id: 'rest',
    name: 'REST APIs & Webhooks',
    category: 'backend',
    description: 'Connecting frontends, third-party platforms, and event-driven automation.',
    connections: ['nodejs', 'automation', 'voice-ai'],
  },
  {
    id: 'python',
    name: 'Python',
    category: 'backend',
    description: 'Scripting, AI integration, data processing, and workflow automation.',
    connections: ['nodejs', 'llms', 'automation'],
  },
  // AI & Automation
  {
    id: 'llms',
    name: 'LLM Integration',
    category: 'ai',
    description: 'Prompt design, structured outputs, tool calling, and multi-provider routing.',
    connections: ['voice-ai', 'automation', 'python'],
  },
  {
    id: 'voice-ai',
    name: 'AI Voice Agents',
    category: 'ai',
    description: 'Conversational voice workflows for inbound/outbound handling and task execution.',
    connections: ['llms', 'rest', 'automation'],
  },
  {
    id: 'automation',
    name: 'Workflow Automation',
    category: 'ai',
    description: 'End-to-end automated pipelines connecting AI models with everyday tools.',
    connections: ['llms', 'voice-ai', 'rest', 'python'],
  },
  // Databases
  {
    id: 'postgres',
    name: 'PostgreSQL',
    category: 'databases',
    description: 'Relational data modeling, queries, and reliable persistence for full-stack apps.',
    connections: ['nextjs', 'nodejs', 'sqlite'],
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    category: 'databases',
    description: 'Fast embedded storage for lightweight tools, prototypes, and local-first apps.',
    connections: ['postgres', 'nodejs'],
  },
  // Creative
  {
    id: 'threejs',
    name: 'Three.js',
    category: 'creative',
    description: 'Real-time WebGL scenes, lighting, materials, and interactive camera systems.',
    connections: ['r3f', 'glsl', 'gsap'],
  },
  {
    id: 'r3f',
    name: 'React Three Fiber',
    category: 'creative',
    description: 'Declarative 3D experiences seamlessly integrated inside React applications.',
    connections: ['react', 'threejs', 'glsl'],
  },
  {
    id: 'glsl',
    name: 'GLSL Shaders',
    category: 'creative',
    description: 'Procedural noise, custom fragment effects, and GPU-accelerated transitions.',
    connections: ['threejs', 'r3f', 'gsap'],
  },
  {
    id: 'gsap',
    name: 'GSAP & ScrollTrigger',
    category: 'creative',
    description: 'Precision timelines and reversible scroll-driven storytelling.',
    connections: ['threejs', 'glsl', 'framer'],
  },
  {
    id: 'framer',
    name: 'Framer Motion',
    category: 'creative',
    description: 'Tactile UI transitions, spring physics, and gesture-driven interactions.',
    connections: ['react', 'tailwind', 'gsap'],
  },
  // Tools
  {
    id: 'git',
    name: 'Git & GitHub',
    category: 'tools',
    description: 'Clean version control, branching workflows, and collaborative delivery.',
    connections: ['vite', 'vercel'],
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'tools',
    description: 'Fast dev server, optimized bundling, and clean TypeScript builds.',
    connections: ['react', 'git', 'vercel'],
  },
  {
    id: 'vercel',
    name: 'Modern Deployment',
    category: 'tools',
    description: 'Shipping fast, resilient static and full-stack web apps to the edge.',
    connections: ['vite', 'git', 'nextjs'],
  },
];

export const CAPABILITIES: Capability[] = [
  {
    index: '01',
    title: 'Modern Websites & Landing Pages',
    description:
      'High-craft responsive websites engineered for clarity, speed, and unmistakable visual presence — without bloated templates.',
    deliverables: ['Brand Sites', 'Product Launches', 'Responsive UI Systems'],
    accent: '#38BDF8',
  },
  {
    index: '02',
    title: 'AI Voice Agents',
    description:
      'Natural, responsive voice interfaces designed to answer inquiries, qualify leads, and trigger real backend actions.',
    deliverables: ['Conversational Flows', 'Tool Calling', 'Webhook Sync'],
    accent: '#8B9EFF',
  },
  {
    index: '03',
    title: 'AI-Powered Automation',
    description:
      'Practical automation pipelines that eliminate repetitive manual tasks by connecting LLMs directly to your operational stack.',
    deliverables: ['Workflow Pipelines', 'API Orchestration', 'Smart Routing'],
    accent: '#A78BFA',
  },
  {
    index: '04',
    title: 'Interactive Web Experiences',
    description:
      'Immersive 3D hero scenes, custom WebGL shaders, scroll choreography, and tactile micro-interactions that feel genuinely alive.',
    deliverables: ['Three.js & R3F', 'GLSL Shaders', 'Scroll Storytelling'],
    accent: '#38BDF8',
  },
  {
    index: '05',
    title: 'Full-Stack Applications',
    description:
      'End-to-end digital products built from clean database schemas and reliable APIs all the way to polished front-end interfaces.',
    deliverables: ['React / Next.js', 'REST APIs', 'Database Architecture'],
    accent: '#8B9EFF',
  },
];
