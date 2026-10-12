import type { Project } from '../types'

export const cobalt: Project = {
  slug: 'cobalt',
  title: 'Cobalt',
  subtitle: 'A design system for a fintech platform',
  company: 'Greymatter',
  type: 'Design system',
  year: 2022,
  order: 4,
  accent: '#3d5bff',
  cover: {
    src: '/media/mock/cover-cobalt.svg',
    alt: 'Mock cover for the Cobalt project',
    width: 1000,
    height: 625,
  },
  blocks: [
    {
      type: 'hero',
      src: '/media/mock/cover-cobalt.svg',
      alt: 'Cobalt case study hero image',
      width: 1000,
      height: 625,
    },
    {
      type: 'intro',
      summary: 'Greymatter needed a shared design system to keep a growing fintech product consistent across teams.',
      role: 'Design systems lead',
      team: ['Design systems', 'Engineering', 'QA'],
      deliverables: ['Component library', 'Design tokens', 'Documentation site'],
    },
  ],
}
