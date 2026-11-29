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
    role: "Full Stack Developer & Cybersecurity Enthusiast",
    location: "Gujarat, India",
    status: "Available for roles & security research",
    headlinePhrases: [
      "Full Stack Developer",
      "Cybersecurity & VAPT Enthusiast",
      "React, Node.js & TypeScript",
      "Web Security Labs",
    ],
    shortBio:
      "I build responsive web applications with React, TypeScript, and Node.js, while continuously exploring practical web application security and vulnerability assessments.",
    longBio:
      "I am a developer based in Gujarat, India, focused on building clean, reliable web applications and exploring security principles. My practical work spans modern full-stack web stacks (React, Next.js, Node.js, and PHP/Laravel) alongside hands-on laboratory security testing around OWASP Top 10 vulnerabilities, network analysis with Wireshark and Nmap, and secure coding practices.",
    profileImage: profileImage,
    profileAlt: "Tirth Gandhi - Full Stack Developer and Cybersecurity Enthusiast",
    stats: [
      { value: "Full Stack", label: "React · Node · PHP" },
      { value: "Security Labs", label: "OWASP Top 10 & VAPT" },
      { value: "Based in", label: "Gujarat, India" },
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
    { name: "Vite & Tooling", category: "Databases & DevOps", level: "Standard", iconName: "Zap" },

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
      title: "Full Stack Web Engineering",
      description:
        "Building responsive, accessible web applications with React, TypeScript, Node.js, and PHP. Focused on component structure, clean state management, and reliable backend integrations.",
      tags: ["React", "TypeScript", "Node.js", "PHP", "Tailwind CSS"],
      icon: "Layers",
      isLabFocus: false,
    },
    {
      id: "02",
      title: "API Development & Database Design",
      description:
        "Structuring relational schemas with MySQL and document collections with MongoDB. Implementing parameterized queries, input validation, and authenticated RESTful endpoints.",
      tags: ["MySQL", "MongoDB", "REST APIs", "Node.js", "Express"],
      icon: "Database",
      isLabFocus: false,
    },
    {
      id: "03",
      title: "Web Security & VAPT (Lab Practice)",
      description:
        "Hands-on vulnerability testing in authorized lab environments. Assessing common risks like SQL injection, cross-site scripting (XSS), and insecure access control using Burp Suite and OWASP guidelines.",
      tags: ["OWASP Top 10", "Burp Suite", "OWASP ZAP", "Vulnerability Testing"],
      icon: "ShieldCheck",
      isLabFocus: true,
    },
    {
      id: "04",
      title: "AI Integration & Practical Tools",
      description:
        "Integrating Large Language Model APIs (Google Gemini) into web interfaces with structured function calling, audio-reactive visualizers, and practical workflow automations.",
      tags: ["Gemini AI API", "FastAPI", "Web Speech API", "Automation"],
      icon: "Bot",
      isLabFocus: false,
    },
  ] as Service[],

  roadmap: [
    {
      step: "01",
      title: "Requirements & Architecture",
      description: "Breaking down the project goals, selecting appropriate tech, and defining data schemas and security boundaries upfront.",
      deliverables: ["Tech Stack Decision", "Data Model", "Input Boundaries"],
    },
    {
      step: "02",
      title: "Interface & UX Design",
      description: "Building responsive layouts with clear visual hierarchy, accessible color contrast, keyboard navigation, and fast load times.",
      deliverables: ["Responsive Layout", "Accessible Controls", "Component Structure"],
    },
    {
      step: "03",
      title: "Core Implementation",
      description: "Developing frontend features, writing validated API endpoints, and implementing parameterized database queries.",
      deliverables: ["Full-Stack Logic", "API Integration", "Input Validation"],
    },
    {
      step: "04",
      title: "Testing & Deployment",
      description: "Checking mobile responsiveness, testing OWASP edge cases in lab conditions, and deploying with clean CI/CD pipelines.",
      deliverables: ["Functional Checks", "Lab Security Audit", "Production Deployment"],
    },
  ] as RoadmapStep[],

  projects: [
    {
      id: "sentinelscan",
      title: "SENTINELSCAN — Web Vulnerability Scanner",
      category: "Cybersecurity & VAPT Tooling",
      description:
        "A modular vulnerability assessment tool built in Python for automated security lab reconnaissance. Checks target web apps for common OWASP Top 10 flaws including reflective XSS vectors, SQL injection markers, missing HTTP security headers, and endpoint discovery.",
      technologies: ["Python", "OWASP Top 10", "Security Labs", "BeautifulSoup", "Requests", "Nmap"],
      year: "2026",
      status: "Security Lab Project",
      featured: true,
      metrics: "OWASP Top 10 Lab Tool",
      colorScheme: "emerald",
    },
    {
      id: "estatex",
      title: "EstateX AI — Smart Real Estate Platform",
      category: "Full Stack & AI Web Application",
      description:
        "A property discovery web application with interactive filtering, valuation insights, listing walkthrough previews, and a responsive Node.js/Express REST backend.",
      technologies: ["React", "TypeScript", "Node.js", "Express", "Tailwind CSS", "REST APIs"],
      year: "2026",
      status: "Full Stack Web App",
      featured: true,
      metrics: "React + Node.js REST API",
      colorScheme: "cyan",
    },
    {
      id: "jarvis-ai",
      title: "J.A.R.V.I.S. AI Holographic System",
      category: "AI Systems & Interactive 3D",
      description:
        "An experimental AI assistant interface combining Google Gemini API with a Three.js audio-reactive 3D orb visualizer and in-browser voice interaction via Web Speech API.",
      technologies: ["Next.js", "Three.js", "Google Gemini AI", "Python FastAPI", "Web Speech API"],
      year: "2026",
      status: "Interactive AI Prototype",
      featured: true,
      metrics: "Three.js WebGL & Gemini AI",
      colorScheme: "emerald",
    },
    {
      id: "jungle-safari",
      title: "Jungle Safari Tour Booking Platform",
      category: "Web Application & Reservation System",
      description:
        "A full-stack reservation portal with dynamic safari slot scheduling, automated booking receipts, vehicle allocation management, and an administrative panel.",
      technologies: ["PHP", "MySQL", "JavaScript", "Tailwind CSS", "REST APIs"],
      year: "2026",
      status: "Full Stack Web Project",
      github: "https://github.com/GTirth26/jungle-safari",
      featured: true,
      metrics: "PHP / MySQL Architecture",
      colorScheme: "green",
    },
    {
      id: "hospital-system",
      title: "Hospital Management & Healthcare Platform",
      category: "Healthcare Administration Platform",
      description:
        "An administrative web system featuring role-based access control (RBAC), patient record logs, doctor appointment scheduling, and database reporting.",
      technologies: ["PHP", "MySQL", "JavaScript", "RBAC Security", "Tailwind CSS"],
      year: "2026",
      status: "Database & Web Project",
      github: "https://github.com/GTirth26/hospital-project",
      featured: true,
      metrics: "RBAC & Relational Database",
      colorScheme: "blue",
    },
    {
      id: "ultron-orb",
      title: "Ultron Holographic 3D Orb UI",
      category: "Creative 3D & Computer Vision",
      description:
        "An interactive 3D orb experiment using Next.js, Three.js, and MediaPipe hand tracking, allowing touchless hand gesture rotation and zoom directly in the browser.",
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
