import {
  FaAws,
  FaDocker,
  FaGithub,
  FaJava,
  FaLinkedin,
  FaNodeJs,
  FaPython,
  FaReact,
} from "react-icons/fa";
import {
  SiCplusplus,
  SiFlask,
  SiGit,
  SiMongodb,
  SiTailwindcss,
} from "react-icons/si";
import { TbBrandJavascript } from "react-icons/tb";
import type { IconType } from "react-icons";

export type Skill = {
  name: string;
  level: number;
  icon: IconType;
  accent: string;
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  gradient: string;
  pattern: "campus" | "expense" | "ai" | "tasks";
};

export const owner = {
  name: "RENU ARAVIND R",
  headline: "ASPIRING SOFTWARE DEVELOPER | UI/UX DESIGNER | AI ENTHUSIAST",
  subHeadline: "Building smart, user-focused digital experiences for the future.",
  location: "Chennai, India",
  email: "arrenuaravind2006@gmail.com",
  phone: "+91 78455 95709",
  linkedin: "https://www.linkedin.com/in/renu-aravind-r-b72a91338",
  github: "https://github.com/aravind7840",
};

export const navItems = ["About", "Skills", "Projects", "Experience", "Contact"];

export const typingRoles = [
  "Python Developer",
  "Full Stack Developer",
  "React Builder",
  "Cloud Ready Engineer",
];

export const skills: Skill[] = [
  { name: "Python", level: 92, icon: FaPython, accent: "from-cyan-400 to-blue-500" },
  { name: "Java", level: 82, icon: FaJava, accent: "from-orange-400 to-red-500" },
  { name: "C/C++", level: 78, icon: SiCplusplus, accent: "from-sky-400 to-indigo-500" },
  { name: "React", level: 86, icon: FaReact, accent: "from-cyan-300 to-teal-400" },
  { name: "Flask", level: 84, icon: SiFlask, accent: "from-zinc-200 to-cyan-300" },
  { name: "Node.js", level: 75, icon: FaNodeJs, accent: "from-lime-400 to-emerald-500" },
  { name: "MongoDB", level: 80, icon: SiMongodb, accent: "from-green-400 to-emerald-600" },
  { name: "HTML/CSS", level: 90, icon: SiTailwindcss, accent: "from-fuchsia-400 to-pink-500" },
  { name: "AWS Fundamentals", level: 72, icon: FaAws, accent: "from-amber-300 to-orange-500" },
  { name: "Docker", level: 68, icon: FaDocker, accent: "from-blue-400 to-cyan-500" },
  { name: "Git/GitHub", level: 88, icon: SiGit, accent: "from-violet-400 to-purple-500" },
  { name: "JavaScript", level: 84, icon: TbBrandJavascript, accent: "from-yellow-300 to-amber-500" },
];

export const projects: Project[] = [
  {
    title: "Smart Campus Management System",
    description:
      "A centralized platform for campus operations, attendance, notices, academics, and role-based administration.",
    tech: ["React", "Flask", "MongoDB", "Python"],
    gradient: "from-cyan-400 via-blue-500 to-violet-600",
    pattern: "campus",
  },
  {
    title: "Expense Tracker App",
    description:
      "A clean finance dashboard to record expenses, track categories, and visualize spending patterns with simple reports.",
    tech: ["React", "Node.js", "MongoDB", "CSS"],
    gradient: "from-emerald-300 via-teal-500 to-cyan-600",
    pattern: "expense",
  },
  {
    title: "AI Task Management System",
    description:
      "An intelligent task workspace with prioritization, status tracking, smart suggestions, and productivity-focused workflows.",
    tech: ["Python", "AI", "React", "Flask"],
    gradient: "from-fuchsia-400 via-purple-500 to-indigo-600",
    pattern: "ai",
  },
  {
    title: "Web-Based Student Project & Task Management System",
    description:
      "A collaborative system for students and mentors to plan projects, assign tasks, monitor progress, and share updates.",
    tech: ["React", "Node.js", "MongoDB", "Git"],
    gradient: "from-amber-300 via-orange-500 to-rose-600",
    pattern: "tasks",
  },
];

export const credentials = [
  "Java Internship Program",
  "AWS Cloud Practitioner",
  "MongoDB Fundamentals",
  "Cybersecurity Fundamentals",
  "Python for Data Science",
];

export const socials = [
  { label: "LinkedIn", href: owner.linkedin, icon: FaLinkedin },
  { label: "GitHub", href: owner.github, icon: FaGithub },
];

export const resumeText = `${owner.name}
${owner.headline}
Location: ${owner.location}
Email: ${owner.email}
Phone: ${owner.phone}
LinkedIn: ${owner.linkedin}
GitHub: ${owner.github}

Skills: Python, Java, C/C++, React, Flask, Node.js, MongoDB, HTML/CSS, AWS Fundamentals, Docker, Git/GitHub

Projects:
- Smart Campus Management System
- Expense Tracker App
- AI Task Management System
- Web-Based Student Project & Task Management System

Certifications:
- Java Internship Program
- AWS Cloud Practitioner
- MongoDB Fundamentals
- Cybersecurity Fundamentals
- Python for Data Science
`;