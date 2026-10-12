import type { Project } from '../types'

export const nimbus: Project = {
  slug: 'nimbus',
  title: 'Nimbus',
  subtitle: 'A web app for distributed teams',
  company: 'Fieldstone',
  type: 'Web app',
  year: 2023,
  order: 2,
  accent: '#3da9ff',
  cover: {
    src: '/media/mock/cover-nimbus.svg',
    alt: 'Mock cover for the Nimbus project',
    width: 1000,
    height: 625,
  },
  blocks: [
    {
      type: 'hero',
      src: '/media/mock/cover-nimbus.svg',
      alt: 'Nimbus case study hero image',
      width: 1000,
      height: 625,
    },
    {
      type: 'intro',
      summary: 'Fieldstone needed a single workspace where distributed teams could plan, review and ship together.',
      role: 'Product designer',
      team: ['Product design', 'Frontend engineering'],
      deliverables: ['Information architecture', 'Component library', 'Onboarding flow'],
    },
  ],
}
