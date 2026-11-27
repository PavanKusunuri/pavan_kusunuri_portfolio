import { aerosimple, oracleCerner, valuelabs } from "../assets";
import awsLambda from "../assets/tech/aws-lambda.svg";

/* Transparent SVG icons via the Devicons CDN, pinned so they cannot change under us */
const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons";

const icon = (path) => `${DI}/${path}`;

export const NAME = "Pavan Kusunuri";
export const ROLE = "Senior Software Engineer";
export const LOCATION = "Hyderabad, India";
export const LINKEDIN = "https://www.linkedin.com/in/pavan-kusunuri-a6ab67133";
export const GITHUB = "https://github.com/PavanKusunuri";
export const EMAIL = "pavantejakusunuri@gmail.com";
export const AVAILABILITY = "Open to full-time roles";

export const EDUCATION = {
  degree: "B.Tech",
  school: "Sri Prakash College of Engineering",
  years: "2012 – 2016",
};

/* ---------------- NAVIGATION ---------------- */

export const navLinks = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "work", title: "Work" },
  { id: "stack", title: "Stack" },
  { id: "contact", title: "Contact" },
];

/* ---------------- ABOUT ---------------- */

export const statement =
  "I take features from React screens through Node and Python APIs into production, then keep them healthy: tracing failed batch jobs, untangling data feeds, and shipping stable releases for finance, healthcare, and aviation.";

export const stats = [
  { value: 7, suffix: "+", label: "Years building software" },
  { value: 500, suffix: "", label: "Calculators on GlobalCalqulate" },
  { value: 3, suffix: "", label: "Industries shipped in" },
];

export const services = [
  {
    title: "End-to-End Ownership",
    description: "Own features from React screens through Node/Python APIs into production.",
    icon: "ownership",
  },
  {
    title: "API & Systems Design",
    description: "REST APIs, RBAC, and service workflows across finance and healthcare.",
    icon: "api",
  },
  {
    title: "Feature Development",
    description: "Ship UI, APIs, and Lambda workflows for business applications.",
    icon: "cloud",
  },
  {
    title: "Production Fixes",
    description: "Debug application issues and deliver stable releases in production.",
    icon: "reliability",
  },
];

/* ---------------- TECHNOLOGIES (from resume) ---------------- */

export const technologies = [
  { name: "React.js", icon: icon("react/react-original.svg") },
  { name: "Next.js", icon: icon("nextjs/nextjs-original.svg"), tone: "invert-icon" },
  { name: "JavaScript", icon: icon("javascript/javascript-original.svg") },
  { name: "TypeScript", icon: icon("typescript/typescript-original.svg") },
  { name: "HTML5", icon: icon("html5/html5-original.svg") },
  { name: "CSS3", icon: icon("css3/css3-original.svg") },
  { name: "Tailwind CSS", icon: icon("tailwindcss/tailwindcss-original.svg") },
  { name: "Redux", icon: icon("redux/redux-original.svg") },
  { name: "Node.js", icon: icon("nodejs/nodejs-original.svg") },
  { name: "Express.js", icon: icon("express/express-original.svg"), tone: "mono-icon" },
  { name: "Python", icon: icon("python/python-original.svg") },
  { name: "Django / DRF", icon: icon("django/django-plain.svg"), tone: "mono-icon" },
  { name: "Ruby on Rails", icon: icon("rails/rails-plain.svg") },
  { name: "PostgreSQL", icon: icon("postgresql/postgresql-original.svg") },
  { name: "MongoDB", icon: icon("mongodb/mongodb-original.svg") },
  { name: "AWS Lambda", icon: awsLambda },
  { name: "Git", icon: icon("git/git-original.svg") },
  { name: "GitHub", icon: icon("github/github-original.svg"), tone: "mono-icon" },
  { name: "CI/CD", icon: icon("githubactions/githubactions-original.svg") },
];

export const techCategories = [
  {
    label: "Frontend",
    description: "UI systems, dashboards, and reusable components",
    techs: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Redux"],
  },
  {
    label: "Backend & APIs",
    description: "Services, REST APIs, and domain workflows",
    techs: ["Node.js", "Express.js", "Python", "Django / DRF", "Ruby on Rails", "AWS Lambda"],
  },
  {
    label: "Databases",
    description: "Persistent data for product and ops workflows",
    techs: ["PostgreSQL", "MongoDB"],
  },
  {
    label: "Engineering Tools",
    description: "Version control, delivery, and collaboration",
    techs: ["Git", "GitHub", "CI/CD"],
  },
];

/* ---------------- EXPERIENCE (aligned to resume) ----------------
   `uses` feeds the stack explorer and must match names in `technologies`. */

export const chapters = [
  {
    id: "finance",
    industry: "Finance",
    roles: [
      {
        title: "Senior Software Engineer",
        company: "ValueLabs",
        date: "Feb 2024 – Present",
        place: "Hyderabad",
        logo: valuelabs,
        logoBg: "#0B1F1C",
        summary: "Financial services · React / Node.js · feature development",
        points: [
          "Build and enhance a financial-services platform with React and Node.js — new features and production bug fixes",
          "Develop React screens and operational dashboards for financial and partner-processing workflows",
          "Develop AWS Lambda functions for batch-oriented processing and related data workflows",
          "Troubleshoot batch-job failures and partner data-feed issues to restore expected processing",
          "Ship enhancements for internal business applications, including payment-status and portal workflows",
          "Investigate API and database issues and coordinate with teams to drive them to resolution",
        ],
        techStack: ["React", "Node.js", "AWS Lambda", "REST APIs"],
        uses: ["React.js", "Node.js", "AWS Lambda"],
      },
    ],
  },
  {
    id: "health",
    industry: "Healthcare",
    roles: [
      {
        title: "Software Engineer",
        company: "Oracle Cerner",
        date: "Jan 2022 – Feb 2024",
        place: "Bangalore",
        logo: oracleCerner,
        logoBg: "#FFFFFF",
        summary: "Healthcare web apps · RBAC · production releases",
        points: [
          "Developed healthcare web applications with React.js, Node.js, Ruby on Rails, HTML, CSS, and JavaScript",
          "Implemented Role-Based Access Control (RBAC) for secure, role-specific feature access",
          "Delivered features, enhancements, and bug fixes with cross-functional teams into production",
          "Participated in code reviews focused on maintainability, performance, and application security",
        ],
        techStack: ["React", "Node.js", "Ruby on Rails", "RBAC"],
        uses: ["React.js", "Node.js", "Ruby on Rails", "JavaScript", "HTML5", "CSS3"],
      },
    ],
  },
  {
    id: "aviation",
    industry: "Aviation",
    roles: [
      {
        title: "Software Development Engineer",
        company: "AeroSimple Technologies",
        date: "Dec 2019 – Jan 2022",
        place: "Visakhapatnam",
        logo: aerosimple,
        logoBg: "#FFFFFF",
        summary: "Aviation SaaS (formerly UnoSimple) · microservices · React/TypeScript",
        points: [
          "Built aviation SaaS features with React, Python, Django REST Framework, Node.js, and Express",
          "Contributed to microservice-based airport operations and related workflows",
          "Implemented RBAC and standardized reusable React/TypeScript components across the frontend",
          "Optimized backend APIs and reduced unnecessary client–server data transfer",
        ],
        techStack: ["React", "TypeScript", "Django", "Node.js", "Express"],
        uses: ["React.js", "TypeScript", "Python", "Django / DRF", "Node.js", "Express.js"],
      },
      {
        title: "Software Development Engineer Trainee",
        company: "UnoSimple Technologies",
        date: "Sep 2019 – Dec 2019",
        place: "Visakhapatnam",
        logo: aerosimple,
        logoBg: "#FFFFFF",
        summary: "AeroSimple predecessor · early-stage product",
        points: [
          "Contributed to early-stage product development and built foundational experience in React.js, Node.js, and full-stack engineering",
        ],
        techStack: ["React", "Node.js"],
        uses: ["React.js", "Node.js"],
      },
    ],
  },
];

/* ---------------- PROJECTS ---------------- */

export const projects = [
  {
    name: "GlobalCalqulate",
    description:
      "Client-side calculator platform with 500 calculators across multiple countries — shared calculation logic, reusable UI, Cloudflare deployment, and ongoing ownership.",
    tags: ["Next.js", "React", "Cloudflare"],
    type: "SaaS",
    impact: "500 calculators · multi-country · live at globalcalqulate.com",
    visual: "calculator",
    hue: "#10b981",
    live: "https://www.globalcalqulate.com",
    uses: ["Next.js", "React.js"],
  },
  {
    name: "Techinifinity",
    description:
      "IT consulting site with 10 service pages, MDX blog, dark/light mode, and a Zod-validated contact form powered by Resend.",
    tags: ["Next.js", "TypeScript", "Tailwind", "MDX"],
    type: "Personal",
    impact: "10 service pages · MDX blog · production contact API",
    visual: "site",
    hue: "#4f8cff",
    source: "https://github.com/PavanKusunuri/techinifinity",
    live: "https://techinifinity.vercel.app/",
    uses: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "NewLife IT Consultancy",
    description:
      "Apple-inspired HR consultancy site in vanilla HTML/CSS/JS + GSAP — custom cursor, magnetic buttons, and scroll-triggered motion with zero frameworks.",
    tags: ["HTML5", "CSS3", "GSAP", "Vanilla JS"],
    type: "Personal",
    impact: "Zero frameworks · GSAP motion system · live demo",
    visual: "cursor",
    hue: "#a66bff",
    source: "https://github.com/PavanKusunuri/newlife_consultancy",
    live: "https://pavankusunuri.github.io/newlife_consultancy/",
    uses: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    name: "WorkPlace – Job Discovery",
    description:
      "Full-stack job discovery app for searching listings, estimating salaries, and filtering opportunities by location.",
    tags: ["React", "Node.js", "Express"],
    type: "Personal",
    impact: "MERN stack · search & salary estimates",
    visual: "search",
    hue: "#22b8d6",
    source: "https://github.com/PavanKusunuri/Job_portal",
    uses: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    name: "Metaverse Experience",
    description:
      "Interactive marketing experience with layered Framer Motion scenes and a responsive Next.js + Tailwind layout.",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    type: "Personal",
    impact: "Motion-led UI · responsive landing experience",
    visual: "layers",
    hue: "#ff6f91",
    source: "https://github.com/PavanKusunuri/metaverse",
    uses: ["Next.js", "Tailwind CSS"],
  },
];

/* ---------------- TESTIMONIALS ---------------- */

export const testimonials = [
  {
    quote:
      "Pavan played a key role in improving the performance of our financial systems. He identified bottlenecks in APIs and optimized them effectively, which noticeably reduced latency in production workflows. He's someone who takes ownership and delivers reliably.",
    name: "Venkat Sampara",
    title: "Engineering Manager",
    company: "ValueLabs",
  },
  {
    quote:
      "At Oracle Cerner, Pavan worked on critical healthcare modules where stability and reliability were essential. He was quick to debug production issues and consistently delivered secure and scalable solutions, especially around access control and system workflows.",
    name: "Sarvanan",
    title: "Senior Technical Lead",
    company: "Oracle Cerner",
  },
  {
    quote:
      "During our early SaaS phase, Pavan helped us build core backend APIs and improve frontend structure. He was able to take complex requirements and turn them into clean, working features without overcomplicating things.",
    name: "Vishu",
    title: "Co-founder & CTO",
    company: "AeroSimple",
  },
];
