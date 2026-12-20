export interface ExperienceEntry {
  id: string
  company: string
  role: string
  period: string
  highlights: string[]
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'orange-lab',
    company: 'OrangeLab',
    role: 'Founding Full-Stack Engineer / System Architect',
    period: '2026 — present',
    highlights: [
      'Sole engineer behind two production platforms built from scratch — a telehealth product and a multi-agent orchestration system — owning architecture, backend, frontend and deployment',
      'Built an AI intake + RAG pipeline feeding a versioned deterministic rule engine that routes cases between medical and coaching tracks without the LLM making clinical decisions',
      'Designed the multi-agent core: a need-based planner / executor / re-planner over a registry of 51 LLM agents, with model-cascade routing, per-run token budgets, SSE streaming and human-in-the-loop approval gates',
    ],
  },
  {
    id: 'lavka',
    company: 'lavka LLC',
    role: 'Freelance Full-Stack Developer',
    period: '2026 — present',
    highlights: [
      'Built a monorepo from scratch as the sole engineer on a fixed-scope contract (Next.js, React, TypeScript, Express, PostgreSQL)',
      'Designed a pricing calculator engine supporting 20+ calculation types on a normalized PostgreSQL schema, with a dedicated CRUD admin panel for pricing coefficients',
      'Migrated order-management workflows from mock data to a live REST API across 5 business domains',
    ],
  },
  {
    id: 'vecto-digital',
    company: 'VECTO Digital',
    role: 'Full-Stack Developer',
    period: '2025 — 2026',
    highlights: [
      'Worked on two production products: built Sentigraph AI (AI-powered sentiment analysis) full-stack on Next.js, Node.js and MongoDB, and developed the Next.js frontend of Athletes411 (social networking platform for athletes)',
      'Integrated the Claude API with a RAG pipeline for context-aware AI features via vector search, and introduced Cursor AI into the team’s workflow',
    ],
  },
  {
    id: 'araratchess',
    company: 'AraratChess LLC',
    role: 'Technical Lead / Full-Stack Developer',
    period: '2024 — 2025',
    highlights: [
      'Led a remote team of developers and participated in technical decision-making',
      'Split a monolithic backend into independent microservices and introduced Feature-Sliced Design',
      'Managed AWS infrastructure (EC2, S3) supporting production services',
    ],
  },
  {
    id: 'cube-solutions',
    company: 'CUBE SOLUTIONS LLC',
    role: 'CEO / Founder',
    period: '2024 — 2025',
    highlights: [
      'Founded and ran a programming school for aspiring full-stack developers',
      'Taught practical MERN stack development and mentored junior developers through real-world projects',
      'Designed courses covering SOLID principles, design patterns, Web Workers and software architecture',
    ],
  },
  {
    id: 'ithire',
    company: 'ITHire Information Technology Company',
    role: 'React (Next.js) Developer',
    period: '2022 — 2024',
    highlights: [
      'Refactored legacy modules, reducing application load time by approximately 30%',
      'Built Docker-based development environments and CI/CD pipelines',
      'Developed new features using React, Next.js and TypeScript',
    ],
  },
  {
    id: 'abm',
    company: 'Armenian Bold Mind (ABM)',
    role: 'Full Stack Developer',
    period: '2020 — 2022',
    highlights: [
      'Developed full-stack web applications using React, Node.js and MongoDB for AlfaPharm, Ashley Home and Grand Candy',
      'Built REST APIs for frontend and backend services, working with Docker, Kafka and Agile workflows',
    ],
  },
  {
    id: 'smart-technology',
    company: '“Smart Technology” LLC',
    role: 'MERN Stack Tutor (part-time)',
    period: '2019 — 2024',
    highlights: [
      'Taught modern MERN stack development part-time, reaching 400+ students in total together with CUBE SOLUTIONS',
      'Delivered courses on HTML, CSS, JavaScript, TypeScript, React, Redux, Node.js and Express',
      'Mentored students from fundamentals to production-ready applications',
    ],
  },
  {
    id: 'mvs-soft',
    company: '“MVS Soft” Company',
    role: 'Web Developer',
    period: '2018 — 2019',
    highlights: [
      'Developed internal web applications using JavaScript and maintained existing projects',
      'Taught JavaScript fundamentals to junior developers',
    ],
  },
]
