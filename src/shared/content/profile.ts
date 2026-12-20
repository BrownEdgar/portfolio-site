export interface Profile {
  name: string
  role: string
  location: string
  paragraphs: string[]
}

export const PROFILE: Profile = {
  name: 'Edgar Nikoghosyan',
  role: 'Senior Full-Stack JavaScript Engineer',
  location: 'Yerevan, Armenia — open to remote, on-site or hybrid work worldwide',
  paragraphs: [
    'Full-stack JavaScript engineer with 8 years of experience owning a product end-to-end — UI, APIs, data modeling and infrastructure. The last year has been focused on React/Next.js and Node.js paired with AI features: RAG pipelines, vector search, and LLM API integration (Claude).',
    'At OrangeLab I was the sole engineer behind two production platforms from scratch — a telehealth product and a multi-agent orchestration system — owning architecture, backend, frontend and deployment. Before that I led a remote team at AraratChess LLC, splitting a monolithic backend into microservices.',
    'Outside of client work I founded and ran CUBE SOLUTIONS, a coding school for aspiring full-stack developers. Together with my part-time tutoring at Smart Technology, I taught the MERN stack to 400+ students in total, from fundamentals to production-ready applications. Leading that team and mentoring juniors on real projects shaped how I work with people now: clear communication, hands-on mentoring, and being comfortable owning a project end-to-end, solo or as part of a team.',
    'When I’m not at the keyboard: I read a lot and keep a fairly large personal library, stay active with regular sports, and keep an ant colony at home — watching a formicarium grow turns out to have a lot in common with debugging a distributed system.',
  ],
}
