export interface ExperienceEntry {
  id: string
  company: string
  role: string
  period: string
  highlights: string[]
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'northwind',
    company: 'Northwind Labs',
    role: 'Lead product designer',
    period: '2023 — present',
    highlights: [
      'Redesigned the core booking flow, cutting checkout drop-off by a third',
      'Built and maintained the shared design system used across three product teams',
    ],
  },
  {
    id: 'cobalt-systems',
    company: 'Cobalt Systems',
    role: 'Senior product designer',
    period: '2020 — 2023',
    highlights: [
      'Owned end-to-end design for the billing and subscriptions surface',
      'Ran a quarterly research program that shaped the product roadmap',
    ],
  },
  {
    id: 'fathom-health',
    company: 'Fathom Health',
    role: 'Product designer',
    period: '2018 — 2020',
    highlights: [
      'Designed the onboarding flow for a clinician-facing scheduling tool',
      'Partnered directly with engineering to ship weekly releases',
    ],
  },
]
