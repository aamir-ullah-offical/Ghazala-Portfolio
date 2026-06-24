import proj1Img from "../assets/project-1.png";
import proj2Img from "../assets/project-2.png";
import proj3Img from "../assets/project-3.png";
import cert1Img from "../assets/cert-1.png";
import cert2Img from "../assets/cert-2.png";

export const PERSONAL = {
  name: "Ghazala Riaz",
  tagline: "MERN Stack Developer",
  bio1:
    "I am Ghazala Riaz, a BS Computer Science Graduate and passionate MERN Stack Developer. I specialize in building modern, responsive, and scalable web applications using MongoDB, Express.js, React.js, and Node.js.",
  bio2:
    "I enjoy solving real-world problems through technology and continuously learning new tools and frameworks. My approach combines clean architecture with intuitive user experiences.",
  email: "hello@ghazalariaz.dev",
  location: "Available for Remote Work",
  github: "https://github.com/ghazalariaz",
  linkedin: "https://linkedin.com/in/ghazalariaz",
  twitter: "https://twitter.com/ghazalariaz",
  resumeUrl: "/resume.pdf",
};

export const ROLES = [
  "MERN Stack Developer",
  "React.js Specialist",
  "Node.js Backend Engineer",
  "BS Computer Science Grad",
];

export const STATS = [
  { label: "Projects Completed", value: 30, suffix: "+" },
  { label: "Years of Experience", value: 2, suffix: "+" },
  { label: "Technologies Used", value: 12, suffix: "+" },
  { label: "Happy Clients", value: 15, suffix: "+" },
];

export const SKILL_CATEGORIES = [
  {
    title: "Frontend Development",
    skills: [
      { name: "React.js", percentage: 90, color: "#61DAFB" },
      { name: "JavaScript (ES6+)", percentage: 85, color: "#F7DF1E" },
      { name: "Tailwind CSS", percentage: 95, color: "#06B6D4" },
      { name: "HTML5", percentage: 95, color: "#E34F26" },
      { name: "CSS3", percentage: 90, color: "#1572B6" },
      { name: "Bootstrap", percentage: 85, color: "#7952B3" },
    ],
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Node.js", percentage: 85, color: "#339933" },
      { name: "Express.js", percentage: 80, color: "#999999" },
    ],
  },
  {
    title: "Database",
    skills: [{ name: "MongoDB", percentage: 85, color: "#47A248" }],
  },
  {
    title: "Tools & Technologies",
    skills: [
      { name: "Git", percentage: 90, color: "#F05032" },
      { name: "GitHub", percentage: 90, color: "#aaaaaa" },
      { name: "VS Code", percentage: 95, color: "#007ACC" },
      { name: "Postman", percentage: 85, color: "#FF6C37" },
    ],
  },
];

export const PROJECT_CATEGORIES = ["All", "MERN Stack", "Frontend"];

export const PROJECTS = [
  {
    id: 1,
    title: "Online Voting System",
    description:
      "A secure online voting platform with real-time vote counting and an intuitive admin dashboard.",
    image: proj1Img,
    category: "MERN Stack",
    tags: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    features: ["Secure Authentication", "Real-time Vote Counting", "Admin Dashboard", "Result Analytics"],
    github: "https://github.com/ghazalariaz",
    demo: "https://demo.example.com",
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    description:
      "A full-featured e-commerce website with product catalog, shopping cart, and comprehensive order management.",
    image: proj2Img,
    category: "MERN Stack",
    tags: ["React", "Redux", "Node.js", "MongoDB", "Stripe API"],
    features: ["Product Catalog", "Shopping Cart", "Order Management", "Payment Integration"],
    github: "https://github.com/ghazalariaz",
    demo: "https://demo.example.com",
  },
  {
    id: 3,
    title: "Educational Website",
    description:
      "A learning management system with course materials, student dashboards, and interactive resources.",
    image: proj3Img,
    category: "MERN Stack",
    tags: ["React", "Tailwind CSS", "Express", "MongoDB"],
    features: ["Course Management", "Learning Resources", "Student Dashboard", "Progress Tracking"],
    github: "https://github.com/ghazalariaz",
    demo: "https://demo.example.com",
  },
];

export const SERVICES = [
  {
    id: 1,
    icon: "🌐",
    title: "Full-Stack Web Development",
    description:
      "End-to-end MERN stack applications — from database architecture to polished React UIs.",
  },
  {
    id: 2,
    icon: "🎨",
    title: "UI/UX Design & Implementation",
    description:
      "Pixel-perfect, responsive interfaces with smooth animations and an intuitive user experience.",
  },
  {
    id: 3,
    icon: "🔌",
    title: "REST API Development",
    description:
      "Secure, scalable Node.js & Express APIs with JWT authentication and MongoDB integration.",
  },
  {
    id: 4,
    icon: "⚡",
    title: "Performance Optimization",
    description:
      "Profiling and optimizing React apps for speed — code splitting, lazy loading, and caching.",
  },
  {
    id: 5,
    icon: "🛒",
    title: "E-Commerce Solutions",
    description:
      "Custom online stores with product management, payment gateways, and order tracking.",
  },
  {
    id: 6,
    icon: "🔧",
    title: "Maintenance & Support",
    description:
      "Ongoing bug fixes, feature updates, and technical support for existing web applications.",
  },
];

export const EXPERIENCES = [
  {
    id: 1,
    role: "Freelance MERN Stack Developer",
    company: "Self-Employed",
    period: "2023 – Present",
    description:
      "Developing custom full-stack web applications for international clients. Focusing on responsive design, secure APIs, and database architecture.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
  },
  {
    id: 2,
    role: "Frontend Developer Intern",
    company: "Tech Solutions Inc.",
    period: "June 2022 – Aug 2022",
    description:
      "Assisted in building responsive user interfaces for enterprise web applications. Collaborated with senior developers to implement state management and API integrations.",
    technologies: ["HTML/CSS", "JavaScript", "React.js", "Git"],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Science in Computer Science",
  institution: "University Name",
  year: "Completed 2023",
  coursework: [
    "Data Structures & Algorithms",
    "Database Management Systems",
    "Web Engineering",
    "Software Engineering",
  ],
  highlights: [
    "Final Year Project: Complex MERN App",
    "High distinction in Core CS subjects",
    "Active member of Coding Club",
  ],
};

export const CERTIFICATIONS = [
  {
    id: 1,
    title: "MongoDB Developer Certification",
    issuer: "MongoDB University",
    date: "2023",
    image: cert1Img,
    link: "#",
  },
  {
    id: 2,
    title: "Advanced React Patterns",
    issuer: "Frontend Masters",
    date: "2023",
    image: cert2Img,
    link: "#",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Ahmed Khan",
    role: "CEO, TechVentures",
    avatar: "AK",
    quote:
      "Ghazala delivered an outstanding e-commerce platform ahead of schedule. Her attention to detail and clean code are exceptional. Highly recommend!",
  },
  {
    id: 2,
    name: "Sarah Miller",
    role: "Product Manager, DigitalWave",
    avatar: "SM",
    quote:
      "Working with Ghazala was a pleasure. She transformed our ideas into a beautiful, fast web app. The UI exceeded our expectations.",
  },
  {
    id: 3,
    name: "Omar Farooq",
    role: "Startup Founder",
    avatar: "OF",
    quote:
      "Fantastic MERN developer. She built our MVP from scratch in just 3 weeks with excellent code quality and responsive design.",
  },
  {
    id: 4,
    name: "Emily Chen",
    role: "Lead Designer, CreativeHub",
    avatar: "EC",
    quote:
      "Ghazala's ability to translate design mockups into pixel-perfect React components is remarkable. She's my go-to frontend developer.",
  },
];

export const GITHUB_STATS = [
  { label: "Total Repositories", value: "42", color: "text-blue-400" },
  { label: "Total Commits (2023)", value: "1,204", color: "text-green-400" },
  { label: "Pull Requests", value: "86", color: "text-purple-400" },
  { label: "Stars Earned", value: "15", color: "text-yellow-400" },
];

export const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];
