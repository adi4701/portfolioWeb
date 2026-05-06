import { PersonalInfo, Project, SkillGroup } from "./types";

export const personal: PersonalInfo = {
  name: "Aditya Raj",
  role: "Full-Stack & Backend Engineer",
  location: "Noida, India",
  email: "adityarajwork23@gmail.com",
  phone: "+916200893125",
  linkedIn: "linkedin.com/in/aditya-raj-devv",
  github: "github.com/adi4701",
  university: "Amity University, Noida — B.Tech CSE (Data Science), graduating July 2027",
  currentRole: "Tech Team Co-Leader, Amity Data Science Club",
};

export const bio =
  "I build full-stack products and backend systems — from REST APIs with RBAC to AI-powered apps using Gemini and the Claude API. Currently targeting software engineering internships and roles at GCCs and funded startups.";

export const projects: Project[] = [
  {
    name: "MoodSync / VibeShift",
    stack: "Next.js 15, TypeScript, Firebase, Google Genkit, Gemini 2.5 Flash",
    description:
      "AI-powered mood tracking and vibe shift app with real-time sync",
    tag: "AI · Full-Stack",
  },
  {
    name: "FinLedger API",
    stack: "Node.js, Express, MongoDB, JWT, RBAC, Zod",
    description:
      "Production-grade financial ledger REST API with role-based access control, input validation, and JWT auth",
    tag: "Backend · API",
  },
  {
    name: "ReferralHub",
    stack: "MERN, Redux",
    description:
      "Platform for managing employee referrals with state management and full CRUD",
    tag: "Full-Stack",
  },
  {
    name: "CodeStash",
    stack: "MERN",
    description:
      "Developer snippet manager with tagging, search, and code organization",
    tag: "Full-Stack",
  },
  {
    name: "Job Scraper & Auto-Applier",
    stack: "Puppeteer, Claude API, Node.js",
    description:
      "Automated job scraping tool with AI-powered resume matching and cover letter generation",
    tag: "Automation · AI",
  },
  {
    name: "Aura",
    stack: "MERN, Socket.io",
    description:
      "Real-time social wellness app with live messaging and connection features",
    tag: "Real-Time · Full-Stack",
  },
];

export const skills: SkillGroup[] = [
  { category: "Frontend", skills: ["Next.js", "React", "TypeScript", "Redux", "Tailwind CSS"] },
  { category: "Backend", skills: ["Node.js", "Express", "REST APIs", "JWT", "RBAC", "Zod", "Socket.io"] },
  { category: "Database", skills: ["MongoDB", "Firebase", "Mongoose"] },
  { category: "AI/Automation", skills: ["Claude API", "Google Genkit", "Gemini", "Puppeteer"] },
  { category: "DevOps", skills: ["Docker (learning)", "Git", "GitHub"] },
];

export const learning: string[] = [
  "AWS (SAA-C03)",
  "Docker advanced",
];
