import { aerosimple, oracleCerner, valuelabs } from "../assets";
import awsLambda from "../assets/tech/aws-lambda.svg";
import cloudwatch from "../assets/tech/cloudwatch.svg";
import newrelic from "../assets/tech/newrelic.svg";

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
export const NOTICE = "Currently at ValueLabs · 2-month notice period";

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
  "I started as a React developer and grew into Python, Node.js, Ruby on Rails, and AWS. I take production issues from investigation to resolution, improve existing codebases, and help teammates learn, across finance, healthcare, and aviation.";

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
    title: "APIs & Access Control",
    description: "REST APIs in Node.js and Django, with role-based access control.",
    icon: "api",
  },
  {
    title: "Mentoring & Code Quality",
    description: "Code reviews, onboarding, tests, and lint standards that help teams grow.",
    icon: "cloud",
  },
  {
    title: "Incident Response",
    description: "Handle payment-partner failures, tune alerts, and see production issues through.",
    icon: "reliability",
  },
];

/* ---------------- TECHNOLOGIES (from resume) ----------------
   Entries without an icon are shown as text only. */

const aws = icon("amazonwebservices/amazonwebservices-original-wordmark.svg");

export const technologies = [
  { name: "React.js", icon: icon("react/react-original.svg") },
  { name: "Next.js", icon: icon("nextjs/nextjs-original.svg"), tone: "invert-icon" },
  { name: "JavaScript", icon: icon("javascript/javascript-original.svg") },
  { name: "TypeScript", icon: icon("typescript/typescript-original.svg") },
  { name: "Redux", icon: icon("redux/redux-original.svg") },
  { name: "Context API", icon: icon("react/react-original.svg") },
  { name: "HTML5", icon: icon("html5/html5-original.svg") },
  { name: "CSS3", icon: icon("css3/css3-original.svg") },
  { name: "Tailwind CSS", icon: icon("tailwindcss/tailwindcss-original.svg") },
  { name: "Node.js", icon: icon("nodejs/nodejs-original.svg") },
  { name: "Express.js", icon: icon("express/express-original.svg"), tone: "mono-icon" },
  { name: "Python", icon: icon("python/python-original.svg") },
  { name: "Django / DRF", icon: icon("django/django-plain.svg"), tone: "mono-icon" },
  { name: "FastAPI", icon: icon("fastapi/fastapi-original.svg") },
  { name: "Ruby on Rails", icon: icon("rails/rails-plain.svg") },
  { name: "REST APIs" },
  { name: "GraphQL", icon: icon("graphql/graphql-plain.svg") },
  { name: "AWS Lambda", icon: awsLambda },
  { name: "AWS Elastic Beanstalk", icon: aws, tone: "mono-icon" },
  { name: "Amazon CloudFront", icon: aws, tone: "mono-icon" },
  { name: "Amazon CloudWatch", icon: cloudwatch },
  { name: "New Relic", icon: newrelic },
  { name: "PostgreSQL", icon: icon("postgresql/postgresql-original.svg") },
  { name: "MongoDB", icon: icon("mongodb/mongodb-original.svg") },
  { name: "Amazon DynamoDB", icon: icon("dynamodb/dynamodb-original.svg") },
  { name: "Incident response" },
  { name: "Alert tuning" },
  { name: "Payment reconciliation" },
  { name: "API debugging" },
  { name: "Performance optimization" },
  { name: "RBAC" },
  { name: "SSO" },
  { name: "Git", icon: icon("git/git-original.svg") },
  { name: "GitHub", icon: icon("github/github-original.svg"), tone: "mono-icon" },
  { name: "Docker", icon: icon("docker/docker-original.svg") },
  { name: "Jenkins", icon: icon("jenkins/jenkins-original.svg") },
  { name: "SonarQube", icon: icon("sonarqube/sonarqube-original.svg") },
  { name: "PyTest", icon: icon("pytest/pytest-original.svg") },
  { name: "ESLint", icon: icon("eslint/eslint-original.svg") },
  { name: "Prettier" },
  { name: "CI/CD", icon: icon("githubactions/githubactions-original.svg") },
  { name: "Agile / Scrum" },
  { name: "Codex" },
  { name: "Copilot" },
  { name: "Claude" },
  { name: "DeepSeek" },
];

export const techCategories = [
  {
    label: "Frontend",
    description: "UI systems, dashboards, and reusable components",
    techs: ["React.js", "Next.js", "JavaScript", "TypeScript", "Redux", "Context API", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    label: "Backend & APIs",
    description: "Services, APIs, and domain workflows",
    techs: ["Node.js", "Express.js", "Python", "Django / DRF", "FastAPI", "Ruby on Rails", "REST APIs", "GraphQL"],
  },
  {
    label: "Cloud & Monitoring",
    description: "Serverless processing, delivery, and observability",
    techs: ["AWS Lambda", "AWS Elastic Beanstalk", "Amazon CloudFront", "Amazon CloudWatch", "New Relic"],
  },
  {
    label: "Databases",
    description: "Persistent data for product and ops workflows",
    techs: ["PostgreSQL", "MongoDB", "Amazon DynamoDB"],
  },
  {
    label: "Engineering",
    description: "Keeping production systems healthy and secure",
    techs: ["Incident response", "Alert tuning", "Payment reconciliation", "API debugging", "Performance optimization", "RBAC", "SSO"],
  },
  {
    label: "Tools",
    description: "Version control, quality, delivery, and collaboration",
    techs: ["Git", "GitHub", "Docker", "Jenkins", "SonarQube", "PyTest", "ESLint", "Prettier", "CI/CD", "Agile / Scrum"],
  },
  {
    label: "AI Tools",
    description: "Assistants in my development workflow",
    techs: ["Codex", "Copilot", "Claude", "DeepSeek"],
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
        summary: "Financial services · React / Node.js · production incidents",
        points: [
          "Develop features and enhancements for a financial-services platform and internal business applications using React and Node.js, including operational dashboards for financial and partner-processing workflows",
          "Reconciled thousands of failed transactions after a bank connectivity issue caused a production payment outage, and wrote a Python script to automate exception and backout file generation",
          "Manage incidents involving bank and payment-partner failures: pause a failing partner to limit customer impact, share samples for investigation, and restore traffic gradually under monitoring",
          "Tuned New Relic alerting to require at least 20 transactions in 30 minutes before flagging low payment conversion, cutting off-hours false alarms without missing major incidents",
          "Trained and guide a five-person, rotating-shift monitoring team on log analysis, dashboards, escalation criteria, and payment retry logic (spaced retries with jitter)",
          "Develop and maintain AWS Lambda functions for batch processing, and troubleshoot batch-job and partner data-feed failures to restore processing and data availability",
          "Investigate customer login failures on a central SSO platform, using error logs and IP patterns to separate application faults, incorrect credentials, and suspicious access attempts",
          "Wrote step-by-step account-migration and login-recovery instructions that the support team shares with customers, allowing routine cases to be resolved without engineering escalation",
          "Support a partner-monitoring application that tracks incoming data volumes, partner status, processing failures, and downtime, using New Relic and Amazon CloudWatch to investigate anomalies",
          "Maintain legacy internal applications and SSL/SSO certificates on Windows servers; documented previously undocumented business logic with the team and proposed a version-upgrade plan with effort estimates",
        ],
        techStack: ["React", "Node.js", "Python", "AWS Lambda", "New Relic"],
        uses: ["React.js", "Node.js", "Python", "AWS Lambda", "Amazon CloudWatch", "New Relic", "Incident response", "Alert tuning", "Payment reconciliation", "SSO"],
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
        summary: "Healthcare application · React / Ruby on Rails · RBAC",
        points: [
          "Contributed to a healthcare application across both the React front end and Ruby on Rails back end, expanding into back-end work after joining as a React developer",
          "Learned Ruby on Rails on the job, delivering enhancements and bug fixes for about 1.5 years while sharing React knowledge with Rails engineers",
          "Migrated the first module of a legacy Pug (formerly Jade) project to Node.js, converting the full codebase and writing its test cases from scratch",
          "Shared the migration and testing approach with the team, who replicated it to reach about 80% test coverage",
          "Implemented Role-Based Access Control (RBAC) to provide secure, role-specific access to application features",
          "Reviewed code for maintainability, performance, and application security",
        ],
        techStack: ["React", "Ruby on Rails", "Node.js", "RBAC"],
        uses: ["React.js", "Node.js", "Ruby on Rails", "JavaScript", "HTML5", "CSS3", "RBAC"],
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
        summary: "Aviation SaaS (formerly UnoSimple) · React / Django / Node.js",
        points: [
          "Developed features for an aviation SaaS product for airport operations, starting in React and expanding into back-end work with Python, Django REST Framework APIs, and PyTest test cases",
          "Developed a client onboarding and management portal using React and Node.js, building the user interface and API integrations",
          "Traced recurring UI defects to multiple conflicting UI libraries, then resolved the conflicts and released the fix through test, staging, and production, preventing style overrides and unnecessary bundle growth",
          "Introduced ESLint, Prettier, and naming conventions with support from senior leadership, making the codebase more consistent and easier to maintain",
          "Mentored two junior front-end developers through onboarding, using documentation, sample tasks, and progressively harder assignments",
          "Reviewed React code for teammates new to the framework and exchanged feedback on Django code to build shared knowledge across the team",
          "Implemented RBAC and standardized reusable React/TypeScript components to improve consistency across the frontend",
          "Contributed to microservice-based development using Docker, Jenkins, SonarQube, and DynamoDB, and optimized backend APIs to reduce unnecessary data transfer",
        ],
        techStack: ["React", "TypeScript", "Django", "Node.js", "Docker"],
        uses: ["React.js", "TypeScript", "Python", "Django / DRF", "Node.js", "REST APIs", "PyTest", "ESLint", "Prettier", "Docker", "Jenkins", "SonarQube", "Amazon DynamoDB", "RBAC", "Performance optimization"],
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
          "Converted UI designs into React.js screens for an early-stage product, working in a five-person team alongside engineers building Django APIs",
        ],
        techStack: ["React"],
        uses: ["React.js"],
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
    name: "ScaleLab",
    description:
      "Interview-prep platform for system design, machine coding, CS fundamentals, and behavioural rounds — every topic pairs a live simulator with a plain-English explanation, real code, and a quick quiz.",
    tags: ["System Design", "Simulators", "Interview Prep"],
    type: "Personal",
    impact: "724+ interactive topics · 10 case studies · live demo",
    visual: "layers",
    hue: "#f59e0b",
    live: "https://scalelab-chi.vercel.app/",
    uses: [],
  },
  {
    name: "AlgoLab",
    description:
      "Interactive algorithm visualizer — see algorithms think, step by step.",
    tags: ["Algorithms", "Visualization"],
    type: "Personal",
    impact: "Step-by-step algorithm visualizations · live demo",
    visual: "search",
    hue: "#38bdf8",
    live: "https://algolab-mu.vercel.app/",
    uses: [],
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
