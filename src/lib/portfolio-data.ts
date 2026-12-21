import {
  Atom,
  Braces,
  Cable,
  Component,
  FileCode2,
  FileText,
  GitBranch,
  Github,
  Layers3,
  Leaf,
  Network,
  Server,
  Type,
  Workflow,
  Wind,
  type LucideIcon,
} from "lucide-react";

export type Technology = {
  name: string;
  icon: LucideIcon;
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const technologies: Technology[] = [
  { name: "HTML", icon: FileCode2 },
  { name: "CSS", icon: FileText },
  { name: "JavaScript", icon: Braces },
  { name: "TypeScript", icon: Type },
  { name: "React.js", icon: Atom },
  { name: "Next.js", icon: Layers3 },
  { name: "Tailwind CSS", icon: Wind },
  { name: "DaisyUI", icon: Component },
  { name: "Node.js", icon: Server },
  { name: "Express.js", icon: Network },
  { name: "MongoDB", icon: Leaf },
  { name: "Prisma", icon: Workflow },
  { name: "REST APIs", icon: Cable },
  { name: "Git", icon: GitBranch },
  { name: "GitHub", icon: Github },
];

export const projects = [
  {
    number: "01",
    name: "SmartShop",
    image: "smartshop.webp",
    liveUrl: "https://e-commerce-rho-amber.vercel.app/",
    githubUrl: "https://github.com/abid129456/e-commerce",
    category: "Full-stack · Featured project 01",
    description:
      "A full-stack e-commerce platform for browsing products, managing carts, and placing orders.",
    stack: ["Next.js", "TypeScript", "Prisma", "Database"],
  },
  {
    number: "02",
    name: "DineDesk",
    image: "dinedesk.webp",
    liveUrl: "https://dinedesk-z4qh.vercel.app/",
    githubUrl: "https://github.com/abid129456/daindesk",
    category: "Full-stack · Featured project 02",
    description:
      "A restaurant management platform for managing menus and handling customer orders.",
    stack: ["Next.js", "Prisma", "API routes", "Database"],
  },
  {
    number: "03",
    name: "Seba Foundation",
    image: "seba-foundation.webp",
    liveUrl: "https://new-seba-fundation-ixoq.vercel.app/",
    githubUrl: "https://github.com/abid129456/new-seba-fundation",
    category: "Full-stack · Featured project 03",
    description:
      "A charitable foundation website for presenting its activities and managing its online presence.",
    stack: ["Next.js", "Prisma", "MongoDB", "TypeScript"],
  },
];
