import {
  Award,
  Binary,
  Braces,
  Code2,
  Database,
  FileCode2,
  Flame,
  FolderGit2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Network,
  Phone,
  Server,
  Zap
} from "lucide-react";

// Personal Info
export const personalDetails = {
  name: "M. Zohaib Butt",
  title: "Full Stack Developer | MERN Stack Developer | Frontend Developer",
  email: "zaibi4052@gmail.com",
  phone: "+92 317 7395554",
  location: "Gujrat, Punjab, Pakistan",
  github: "https://github.com/zohaib-027",
  linkedin: "https://linkedin.com/in/zohaib-butt-9798b0375",
  cgpa: "2.99 / 4.00",
  education: "BS Software Engineering (2022 - 2026)",
  university: "University of Gujrat"
};

// Navigation Links
export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" }
];

// Live Social Links
export const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/zohaib-027",
    icon: Github
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/zohaib-butt-9798b0375",
    icon: Linkedin
  },
  {
    label: "Email",
    href: "mailto:zaibi4052@gmail.com",
    icon: Mail
  },
  {
    label: "Phone",
    href: "tel:+923177395554",
    icon: Phone
  }
];

// Key Portfolio Stats
export const stats = [
  { label: "Full-Stack & Systems Projects", value: "5", icon: FolderGit2 },
  { label: "Verified Certifications", value: "9", icon: Award },
  { label: "Core Technical Stack", value: "12+", icon: Braces },
  { label: "Degree CGPA (BSSE)", value: "2.99", icon: GraduationCap }
];

// Technical Skills
export const skills = [
  { name: "JavaScript (ES6+)", level: 90, icon: Braces, color: "from-yellow-300 to-amber-500" },
  { name: "React.js", level: 92, icon: Zap, color: "from-cyan-300 to-blue-500" },
  { name: "Node.js & Express.js", level: 86, icon: Server, color: "from-emerald-300 to-teal-600" },
  { name: "MongoDB & MySQL", level: 84, icon: Database, color: "from-green-300 to-emerald-600" },
  { name: "C++ (Advanced)", level: 88, icon: Binary, color: "from-blue-400 to-indigo-600" },
  { name: "Tailwind CSS & HTML5/CSS3", level: 94, icon: Flame, color: "from-cyan-300 to-violet-500" },
  { name: "Python & Java", level: 78, icon: FileCode2, color: "from-orange-400 to-amber-600" },
  { name: "REST APIs & JWT Auth", level: 88, icon: Network, color: "from-sky-300 to-indigo-500" },
  { name: "Git & GitHub", level: 88, icon: Github, color: "from-violet-300 to-fuchsia-600" },
  { name: "MATLAB & Computer Vision", level: 80, icon: Code2, color: "from-rose-400 to-red-600" }
];

// All Verified Certificates (HackerRank + Progree + Adan Technology + Cisco)
export const certifications = [
  {
    title: "Software Engineer",
    organization: "HackerRank",
    description:
      "Passed the HackerRank role certification test demonstrating strong software engineering fundamentals, problem-solving, and full-stack development capabilities.",
    date: "21 Oct, 2026",
    type: "Role Certification",
    details: "Credential ID: 960EBFC72ECA",
    color: "from-emerald-500 to-teal-700"
  },
  {
    title: "Node.js (Intermediate)",
    organization: "HackerRank",
    description:
      "Verified intermediate proficiency in Node.js runtime, asynchronous programming, event-driven architecture, and backend API development.",
    date: "21 Oct, 2026",
    type: "Skill Certification",
    details: "Credential ID: C76EB6BEED5B",
    color: "from-green-500 to-emerald-700"
  },
  {
    title: "Full Stack Development Internship (LOR)",
    organization: "Progree",
    description:
      "Awarded Letter of Recommendation for completing a 1-month Virtual Internship Program in Full Stack Development, recognized for analytical skills and team collaboration.",
    date: "Sep – Oct 2026",
    type: "Letter of Recommendation",
    details: "Verification ID: PG-769 | Student ID: B7/1017",
    color: "from-blue-600 to-indigo-800"
  },
  {
    title: "Front End (Web Development) Workplace Training",
    organization: "Adan Technology (Pvt) Ltd",
    date: "29 Jun 2026",
    details: "Batch: Q3-2025 | Ref: 988",
    description: "Successfully completed formal workplace software training in Front End Web Development.",
    type: "Workplace Training",
    color: "from-emerald-400 to-teal-600"
  },
  {
    title: "C++ Advanced",
    organization: "Cisco Networking Academy",
    date: "30 Jul 2025",
    details: "Open Education & Development Group",
    description: "Advanced Object-Oriented Programming, memory management, templates, and generic algorithms in C++.",
    type: "Cisco Certified",
    color: "from-blue-500 to-indigo-600"
  },
  {
    title: "C++ Essentials 2",
    organization: "Cisco Networking Academy",
    date: "29 Jul 2025",
    details: "Open Education & Development Group",
    description: "Core OOP paradigms, inheritance, polymorphism, stream I/O, and class hierarchies in C++.",
    type: "Cisco Certified",
    color: "from-indigo-500 to-purple-600"
  },
  {
    title: "JavaScript Essentials 1",
    organization: "Cisco / Adan Institute of Technology",
    date: "28 Jul 2025",
    details: "Instructor: Atifa Sharif Sulehria",
    description: "Core JavaScript logic, control structures, functions, DOM elements, and modern ES6+ concepts.",
    type: "Cisco Certified",
    color: "from-yellow-400 to-amber-600"
  },
  {
    title: "HTML Essentials",
    organization: "Cisco / Adan Institute of Technology",
    date: "18 Jul 2025",
    details: "Instructor: Irfan Khan",
    description: "Semantic web architecture, accessible markup, forms, and modern web standards.",
    type: "Cisco Certified",
    color: "from-orange-400 to-rose-500"
  },
  {
    title: "CSS Essentials",
    organization: "Cisco / Adan Institute of Technology",
    date: "18 Jul 2025",
    details: "Instructor: Irfan Khan",
    description: "Responsive layouts, Flexbox, CSS Grid, custom styling, transitions, and media queries.",
    type: "Cisco Certified",
    color: "from-cyan-400 to-blue-500"
  }
];

// All Projects
export const projects = [
  {
    title: "SettleIn",
    description: "Comprehensive platform helping users settle into new cities with ease.",
    tech: ["MERN Stack", "React", "Node.js", "MongoDB"],
    image: "/settlein.jpg",
    gradient: "from-blue-600 to-indigo-900",
    glow: "blue",
    demoUrl: "https://settlein27.netlify.app/",
    githubUrl: "https://github.com/zohaib-027"
  },
  {
    title: "IshqeAura",
    description: "Modern, aesthetic web application with dynamic styling and interactive UI.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    image: "/ishqeaura.jpg",
    gradient: "from-pink-600 to-rose-900",
    glow: "pink",
    demoUrl: "https://ishqeaura.netlify.app/",
    githubUrl: "https://github.com/zohaib-027"
  },
  {
    title: "Wahab Autos",
    description: "Automobile service & showcase web platform tailored for business management.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    image: "/wahab-autos.jpg",
    gradient: "from-amber-600 to-red-900",
    glow: "amber",
    demoUrl: "https://wahabauto.netlify.app/",
    githubUrl: "https://github.com/zohaib-027"
  },
  {
    title: "UI Studio — Digital Design & Web Agency",
    description:
      "A modern, responsive creative agency and UI/UX studio web application featuring smooth animations, interactive service showcases, and high-converting layouts.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "UI/UX Design"],
    image: "/ui-studio.jpg",
    gradient: "from-cyan-500/40 via-blue-600/30 to-indigo-900/50",
    glow: "rgba(34, 211, 238, 0.35)",
    demoUrl: "https://uistudio1.netlify.app/"
  },
  {
    title: "Al-Haramain Travel & Services",
    description:
      "A full-featured travel, Hajj & Umrah packages, and booking portal built with a clean user interface, package comparison views, and instant inquiry workflows.",
    tech: ["React", "JavaScript", "Tailwind CSS", "Responsive UI"],
    image: "/al-haramain.jpg",
    gradient: "from-emerald-500/40 via-teal-600/30 to-slate-900/50",
    glow: "rgba(16, 185, 129, 0.35)",
    demoUrl: "https://alharamain77.netlify.app/"
  }
];

// Timeline
export const timeline = [
  {
    year: "2026 - Present",
    title: "Full Stack Developer",
    subtitle: "Aasitech",
    text: "Developing end-to-end web features using the MERN Stack (MongoDB, Express.js, React.js, Node.js), building RESTful APIs, and integrating React.js front ends with back-end services and databases."
  },
  {
    year: "2026 - Present",
    title: "Frontend Developer Intern",
    subtitle: "Septem Systems",
    text: "Currently working as a Frontend Developer Intern, building responsive, high-performance user interfaces and modern web components using React, Tailwind CSS, and JavaScript."
  },
  {
    year: "Oct 2026",
    title: "Software Engineer & Node.js (Intermediate) Certifications",
    subtitle: "HackerRank",
    text: "Passed HackerRank's Software Engineer Role Certification (ID: 960EBFC72ECA) and Node.js Intermediate Skill Certification (ID: C76EB6BEED5B), validating full-stack and backend API development expertise."
  },
  {
    year: "Sep 2026 – Oct 2026",
    title: "Full Stack Development Virtual Internship",
    subtitle: "Progree",
    text: "Completed a 1-month virtual internship program in Full Stack Development and earned a Certificate of Completion and Letter of Recommendation (ID: PG-769) for analytical problem-solving and team collaboration."
  },
  {
    year: "Jun 2026",
    title: "Front End (Web Development) Workplace Training",
    subtitle: "Adan Technology (Pvt) Ltd",
    text: "Completed formal workplace software training in Front End Web Development (Batch: Q3-2025 | Ref: 988), focusing on production-grade web development practices."
  },
  {
    year: "Jul 2025",
    title: "Programming & Web Essentials Certifications",
    subtitle: "Cisco Networking Academy & Adan Institute of Technology",
    text: "Earned 5 verified Cisco certifications: C++ Advanced, C++ Essentials 2, JavaScript Essentials 1, HTML Essentials, and CSS Essentials, mastering OOP, ES6+ logic, and responsive layouts."
  },
  {
    year: "2022 - 2026",
    title: "BS Software Engineering (CGPA: 2.99/4.00)",
    subtitle: "University of Gujrat",
    text: "Studied core Software Engineering paradigms, Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Database Systems, Computer Networks, and Web Architectures."
  },
  {
    year: "2020 - 2022",
    title: "Intermediate (ICS)",
    subtitle: "Punjab College",
    text: "Completed Intermediate in Computer Science, building foundational logic, mathematics, and computer programming principles."
  }
];