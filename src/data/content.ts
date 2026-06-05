export const profile = {
  name: "Keval Shah",
  role: "Full Stack Developer",
  location: "Etobicoke, ON",
  tagline:
    "I design, architect, and ship scalable, data-driven web applications — from pixel-precise React interfaces to serverless cloud backends that serve millions.",
  email: "kevalvirat@gmail.com",
  phone: "(647) 785-9760",
  links: {
    linkedin: "https://linkedin.com/in/keval-shah-67b74616b",
    github: "https://github.com/keval718",
  },
}

export const stats = [
  { value: "7+", label: "Years building for the web" },
  { value: "1M+", label: "Users served at scale" },
  { value: "40%", label: "Faster APIs through caching" },
  { value: "AA", label: "WCAG 2.1 accessibility" },
]

export const about = [
  "A full stack developer with 7+ years architecting enterprise-grade web applications and interactive, data-driven dashboards. My work lives at the intersection of refined front-end craft and resilient back-end engineering.",
  "Deep on the modern React stack — React 18+, Next.js, Hooks, and Redux (Toolkit / Saga / Thunk) — with a relentless focus on performance, component-driven architecture, and accessibility. Equally comfortable across Node.js services, cloud infrastructure on AWS and Azure, and SQL data layers.",
]

export type SkillGroup = { title: string; items: string[] }

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      "React 18+",
      "Next.js",
      "TypeScript",
      "Redux Toolkit / Saga",
      "Tailwind CSS",
      "Material UI",
      "SASS",
      "React Native",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express",
      "REST APIs",
      "GraphQL",
      "SOAP",
      "OAuth / OIDC / JWT",
      "Microservices",
      "BullMQ / Redis",
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "AWS Lambda",
      "DynamoDB",
      "CloudFront / S3",
      "Azure App Service",
      "GitHub Actions",
      "Docker",
      "CI/CD Pipelines",
      "CloudWatch",
    ],
  },
  {
    title: "Data & Viz",
    items: [
      "SQL Server",
      "PostgreSQL",
      "MongoDB",
      "AmCharts",
      "Chart.js / Recharts",
      "D3",
      "Mapbox",
      "Tableau",
    ],
  },
  {
    title: "Quality & AI",
    items: [
      "Jest / RTL",
      "Cypress",
      "Playwright",
      "ESLint / Prettier",
      "OpenAI APIs",
      "RAG patterns",
      "WCAG 2.1 AA",
      "OWASP",
    ],
  },
]

export type Experience = {
  company: string
  role: string
  location: string
  period: string
  points: string[]
  stack: string[]
}

export const experience: Experience[] = [
  {
    company: "Amdocs",
    role: "Full Stack Developer",
    location: "ON",
    period: "Mar 2021 — Present",
    points: [
      "Revamped core data workflows on the company web platform with React + Redux, optimizing authentication and API interactions for a faster, smoother user experience.",
      "Implemented AuthN/AuthZ flows (OAuth/OIDC, JWT) including Google/Apple/Facebook sign-in, and standardized API integration with Axios interceptors, global error handling, and retries.",
      "Designed and maintained microservices over REST and SOAP, plus Node.js APIs handling high-traffic data exchange between internal services and external partners.",
      "Owned CI/CD pipelines on AWS with branch policies, environment gating, and release approvals; cut page TTI and weight with code-splitting, memoization, and CDN strategy.",
    ],
    stack: ["ReactJS", "Next.js", "Node.js", "TypeScript", "Redux Saga", "AWS", "Azure SQL", "AmCharts", "OpenAI"],
  },
  {
    company: "Mosaic North America",
    role: "Full Stack Developer",
    location: "ON",
    period: "Aug 2020 — Mar 2021",
    points: [
      "Lifted conversion rate by 25% and grew audience by 50% through UI/UX and SEO improvements for small-business digital transformation clients.",
      "Reduced site load time by 15–20% with an impactful-text-over-heavy-imagery strategy; led stakeholder meetings and trained non-technical owners.",
      "Built SQL-backed reporting across MySQL and PostgreSQL, surfacing insights via Tableau and embedded AmCharts visualizations.",
      "Published reusable npm packages for microservices and cut average processing time by 20% with Node.js REST services.",
    ],
    stack: ["TypeScript", "React", "Webpack", "Redux", "Material UI", "MySQL", "PostgreSQL", "Tableau"],
  },
  {
    company: "Dare and Defy Strategic Consulting",
    role: "Full Stack Developer",
    location: "Toronto, ON",
    period: "Nov 2019 — Apr 2020",
    points: [
      "Drove a front-end overhaul migrating a C#/.NET UI to React + TypeScript with reusable, cross-platform components.",
      "Cut median API response time by ~50% using Node.js worker_threads, BullMQ background jobs, and Redis caching.",
      "Stood up modern FE foundations: Vite, React Router, Redux Toolkit / RTK Query, React Hook Form + Zod, and code-splitting.",
      "Built a robust Puppeteer + Cheerio scraper with graceful async error handling, and strengthened quality with Jest + RTL.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "Redux Toolkit", "Redis", "MongoDB", "Vite"],
  },
  {
    company: "Hybriona Technologies LLP",
    role: "Full Stack Developer",
    location: "India",
    period: "Feb 2018 — Mar 2019",
    points: [
      "Built web applications with React, Bootstrap, HTML5, and Semantic UI, with Express + Node.js APIs.",
      "Developed MongoDB and MySQL data layers with complex queries and stored procedures supporting the application.",
      "Reduced billing generation time by over 50% by building a billing system in Angular.",
      "Partnered with designers, UI, and QA teams to resolve bugs and ship new features across devices and browsers.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "MySQL", "Angular", "Bootstrap"],
  },
]

export type Project = {
  name: string
  blurb: string
  points: string[]
  stack: string[]
  accent: string
}

export const projects: Project[] = [
  {
    name: "Gotham Sports",
    blurb: "Live MLB, NBA & WNBA streaming for a 1M+ user base.",
    points: [
      "Built a responsive streaming app for live games and VOD with a seamless multi-view experience.",
      "Integrated Simplebet for real-time betting insights and EaseLive for interactive overlays.",
      "Designed AWS server-side caching that cut API response times by 40%.",
      "Scaled a serverless backend on AWS Lambda + DynamoDB; cut load time 35% via code-splitting and lazy loading.",
    ],
    stack: ["ReactJS", "Redux", "AWS Lambda", "DynamoDB", "TypeScript", "AmCharts"],
    accent: "#5b9dff",
  },
  {
    name: "Marquee Sports Network",
    blurb: "SSR sports streaming platform built on Next.js.",
    points: [
      "Built a feature-rich streaming platform with Next.js SSR for improved SEO and performance.",
      "Containerized with Docker for consistent dev and simplified, scalable deployment.",
      "Integrated GraphQL for efficient API communication plus a Node.js adapter for legacy SOAP feeds.",
      "Implemented WCAG 2.1 AA accessibility with semantic HTML and ARIA, tuned for page speed.",
    ],
    stack: ["Next.js", "React", "GraphQL", "Redux", "MongoDB", "Docker"],
    accent: "#7c8cff",
  },
  {
    name: "SEO Access",
    blurb: "Legacy .NET audit tool reborn as a React + TS SPA.",
    points: [
      "Migrated a C#/.NET MVC accessibility/SEO tool to React + TypeScript with a Node.js BFF using a strangler pattern.",
      "Replaced .NET scraping with a headless Chrome pipeline (Puppeteer, Cheerio, axe-core, Lighthouse).",
      "Built a Node.js crawl-and-validate framework persisting to MongoDB with filterable React dashboards.",
      "Ran scheduled crawls via BullMQ + Redis, containerized with Docker, automated CI/CD with GitHub Actions.",
    ],
    stack: ["React", "TypeScript", "Express", "Puppeteer", "Lighthouse", "Redis", "Docker"],
    accent: "#4fd1c5",
  },
]

export type Education = {
  school: string
  credential: string
  location: string
  period: string
}

export const education: Education[] = [
  {
    school: "Humber College",
    credential: "Post-Graduate Diploma, Information Technology Solutions",
    location: "Toronto, ON",
    period: "Sep 2018 — Apr 2020",
  },
  {
    school: "Gujarat University",
    credential: "Bachelor's, Computer Application & Information Technology",
    location: "Ahmedabad, India",
    period: "Jun 2015 — May 2018",
  },
]
