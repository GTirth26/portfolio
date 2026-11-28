import profileImage from "../assets/profile.png";

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  year: string;
  link?: string;
  github?: string;
  featured: boolean;
  status: string;
  metrics?: string;
  colorScheme?: string;
}

export interface Technology {
  name: string;
  category: "Frontend" | "Backend" | "Databases & DevOps" | "AI Development" | "Cybersecurity & VAPT";
  level?: string;
  iconName: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon: string;
  isLabFocus?: boolean;
}

export interface RoadmapStep {
  step: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const portfolioData = {
  personal: {
    name: "Tirth Gandhi",
    role: "Full Stack Developer | Cybersecurity & VAPT Enthusiast",
    location: "Gujarat, India",
    status: "OPEN TO COLLABORATION & SECURITY RESEARCH",
    headlinePhrases: [
      "FULL STACK DEVELOPER",
      "CYBERSECURITY & VAPT ENTHUSIAST",
      "WEB APPLICATION SECURITY",
      "AI SYSTEMS DEVELOPER",
    ],
    shortBio:
      "I build web applications and AI-powered solutions while developing practical skills in cybersecurity, web application security, and vulnerability assessment.",
    longBio:
      "I am a developer focused on building robust, performant web applications and exploring offensive and defensive security principles. My practical experience spans modern full-stack web architectures (React, Next.js, Node.js, PHP, Laravel) combined with ongoing, hands-on laboratory security testing around the OWASP Top 10 vulnerabilities, network analysis, and secure coding practices.",
    profileImage: profileImage,
    profileAlt: "Tirth Gandhi, Full Stack Developer and Cybersecurity Enthusiast",
    stats: [
      { value: "Full Stack", label: "Web Applications" },
      { value: "VAPT Focus", label: "Hands-on Security Labs" },
      { value: "5 Featured", label: "Curated Projects" },
    ],
    contact: {
      email: "tirthgandhi154@gmail.com",
      phone: "+91 8140396170",
      linkedin: "https://www.linkedin.com/in/tirth-gandhi-654676324/",
      github: "https://github.com/GTirth26",
    },
  },

  technologies: [
    // Frontend
    { name: "React & Next.js", category: "Frontend", level: "Core Stack", iconName: "Atom" },
    { name: "TypeScript", category: "Frontend", level: "Core Stack", iconName: "Code2" },
    { name: "JavaScript (ES6+)", category: "Frontend", level: "Core Stack", iconName: "Code" },
    { name: "Tailwind CSS", category: "Frontend", level: "Core Stack", iconName: "Palette" },
    { name: "HTML5 / Semantic UI", category: "Frontend", level: "Standard", iconName: "Globe" },

    // Backend
    { name: "Node.js & Express", category: "Backend", level: "Core Stack", iconName: "Cpu" },
    { name: "PHP & Laravel", category: "Backend", level: "Practiced", iconName: "Server" },
    { name: "Python (FastAPI / Scripts)", category: "Backend", level: "Practiced", iconName: "Terminal" },
    { name: "REST APIs & Webhooks", category: "Backend", level: "Standard", iconName: "Workflow" },

    // Databases & DevOps
    { name: "MySQL / MariaDB", category: "Databases & DevOps", level: "Practiced", iconName: "Database" },
    { name: "MongoDB", category: "Databases & DevOps", level: "Practiced", iconName: "Database" },
    { name: "Git & GitHub", category: "Databases & DevOps", level: "Standard", iconName: "GitBranch" },
    { name: "Linux / Bash", category: "Databases & DevOps", level: "Practiced", iconName: "Terminal" },
    { name: "Vite & Build Tooling", category: "Databases & DevOps", level: "Standard", iconName: "Zap" },

    // AI Development
    { name: "Google Gemini AI API", category: "AI Development", level: "Integration", iconName: "Bot" },
    { name: "MediaPipe Vision", category: "AI Development", level: "Integration", iconName: "Scan" },
    { name: "AI Agent Workflows", category: "AI Development", level: "Integration", iconName: "Sparkles" },

    // Cybersecurity & VAPT
    { name: "Burp Suite", category: "Cybersecurity & VAPT", level: "Security Lab", iconName: "Shield" },
    { name: "OWASP ZAP", category: "Cybersecurity & VAPT", level: "Security Lab", iconName: "ShieldCheck" },
    { name: "Nmap Network Scanning", category: "Cybersecurity & VAPT", level: "Security Lab", iconName: "Activity" },
    { name: "Wireshark Packet Analysis", category: "Cybersecurity & VAPT", level: "Security Lab", iconName: "Radio" },
    { name: "Metasploit Basics", category: "Cybersecurity & VAPT", level: "Security Lab", iconName: "Terminal" },
    { name: "Kali Linux", category: "Cybersecurity & VAPT", level: "Lab Environment", iconName: "Cpu" },
    { name: "OWASP Top 10 Testing", category: "Cybersecurity & VAPT", level: "Security Focus", iconName: "Lock" },
  ] as Technology[],

  services: [
    {
      id: "01",
      title: "Full Stack Web Development",
      description:
        "Building responsive web applications using React, TypeScript, Node.js, and PHP/Laravel with modular components, secure state management, and optimized rendering.",
      tags: ["React", "TypeScript", "Node.js", "PHP", "Tailwind CSS"],
      icon: "Layers",
      isLabFocus: false,
    },
    {
      id: "02",
      title: "AI Integration & Intelligent Apps",
      description:
        "Integrating Large Language Model APIs (Google Gemini), structured function calling, real-time speech interfaces, and automation logic into dynamic web applications.",
      tags: ["Gemini AI API", "FastAPI", "Speech APIs", "Automation"],
      icon: "Bot",
      isLabFocus: false,
    },
    {
      id: "03",
      title: "Web App Security & VAPT (Lab / Authorized)",
      description:
        "Hands-on vulnerability testing and security assessment focused on the OWASP Top 10 (SQLi, XSS, CSRF, broken access control) in authorized environments and test laboratories.",
      tags: ["OWASP Top 10", "Burp Suite", "VAPT Labs", "Vulnerability Assessment"],
      icon: "ShieldCheck",
      isLabFocus: true,
    },
    {
      id: "04",
      title: "Database Architecture & Secure APIs",
      description:
        "Designing relational and document database schemas, implementing parameterized queries to prevent injection, and structuring authenticated RESTful API endpoints.",
      tags: ["MySQL", "MongoDB", "REST APIs", "Secure Architecture"],
      icon: "Database",
      isLabFocus: false,
    },
  ] as Service[],

  roadmap: [
    {
      step: "01",
      title: "Planning & Security Scope",
      description: "Deconstructing problem requirements, planning scalable schemas, and defining component security boundaries.",
      deliverables: ["Tech Stack Selection", "System Diagram", "Threat & Input Boundaries"],
    },
    {
      step: "02",
      title: "Interface & Prototyping",
      description: "Designing responsive, accessible layouts with clear visual hierarchy, keyboard navigability, and smooth interaction states.",
      deliverables: ["Responsive Layouts", "Accessibility Standards", "Component Hierarchy"],
    },
    {
      step: "03",
      title: "Core Engineering & Secure Logic",
      description: "Implementing full-stack features, parameterized database queries, validated API endpoints, and clean error handling.",
      deliverables: ["Full-Stack Implementation", "Input Sanitization", "API Integration"],
    },
    {
      step: "04",
      title: "Testing, Auditing & Deployment",
      description: "Testing component behavior, checking OWASP Top 10 vulnerabilities in lab test cases, optimizing performance, and deploying.",
      deliverables: ["Security & Functional Check", "Performance Optimization", "Production Deployment"],
    },
  ] as RoadmapStep[],

  projects: [
    {
      id: "sentinelscan",
      title: "SENTINELSCAN — Web Vulnerability Scanner",
      category: "Cybersecurity & VAPT Tooling",
      description:
        "A modular web application vulnerability assessment scanner built in Python for automated reconnaissance and security testing. Implements automated checks for common OWASP Top 10 vulnerabilities, including XSS vector detection, SQL injection discovery, security response headers auditing, and endpoint crawling.",
      technologies: ["Python", "OWASP Top 10", "Security Testing", "BeautifulSoup", "Requests", "Nmap"],
      year: "2026",
      status: "In Development (Security Lab)",
      featured: true,
      metrics: "OWASP Top 10 Reconnaissance",
      colorScheme: "emerald",
    },
    {
      id: "estatex",
      title: "EstateX AI — Smart Real Estate Platform",
      category: "Full Stack & AI Web Application",
      description:
        "A property commerce and discovery platform featuring interactive property filtering, AI-driven valuation insights, virtual listing walkthroughs, and a responsive Node.js/Express REST backend.",
      technologies: ["React", "TypeScript", "Node.js", "Express", "Tailwind CSS", "REST APIs"],
      year: "2026",
      status: "Full Stack Platform",
      featured: true,
      metrics: "Full Stack Architecture",
      colorScheme: "cyan",
    },
    {
      id: "jarvis-ai",
      title: "J.A.R.V.I.S. AI Holographic System",
      category: "AI Systems & Interactive 3D",
      description:
        "An interactive AI assistant web application featuring a Three.js audio-reactive 3D orb visualizer, conversational interaction via Google Gemini API, and backend command automation dispatch.",
      technologies: ["Next.js", "Three.js", "Google Gemini AI", "Python FastAPI", "Web Speech API"],
      year: "2026",
      status: "Interactive AI Prototype",
      featured: true,
      metrics: "Conversational AI & 3D WebGL",
      colorScheme: "emerald",
    },
    {
      id: "jungle-safari",
      title: "Jungle Safari Tour Booking Platform",
      category: "Web Application & Reservation System",
      description:
        "Online tour reservation and ticketing portal. Features dynamic safari slot scheduling, automated booking receipts, vehicle allocation management, and an administrative dashboard.",
      technologies: ["PHP", "MySQL", "JavaScript", "Tailwind CSS", "REST APIs"],
      year: "2026",
      status: "Full Stack Web Project",
      github: "https://github.com/GTirth26/jungle-safari",
      featured: true,
      metrics: "Automated Slot Allocation",
      colorScheme: "green",
    },
    {
      id: "hospital-system",
      title: "Hospital Management & Healthcare Platform",
      category: "Enterprise Healthcare Platform",
      description:
        "Healthcare administrative platform featuring role-based access control (RBAC), patient record tracking, appointment management, and structured medical database reporting.",
      technologies: ["PHP", "MySQL", "JavaScript", "RBAC Security", "Tailwind CSS"],
      year: "2026",
      status: "Database & Web Project",
      github: "https://github.com/GTirth26/hospital-project",
      featured: true,
      metrics: "Role-Based ACL Security",
      colorScheme: "blue",
    },
    {
      id: "ultron-orb",
      title: "Ultron Holographic 3D Orb UI",
      category: "Creative 3D & Computer Vision",
      description:
        "Interactive 3D cybernetic orb interface built with Next.js, Three.js, and MediaPipe hand tracking, allowing touchless hand gesture rotation and zoom inside the browser.",
      technologies: ["Next.js", "Three.js", "WebGL", "MediaPipe Vision", "TypeScript"],
      year: "2026",
      status: "3D Vision Prototype",
      github: "https://github.com/GTirth26/ultron-orb-ui",
      featured: false,
      metrics: "Webcam Gesture Control",
      colorScheme: "amber",
    },
  ] as Project[],
};
