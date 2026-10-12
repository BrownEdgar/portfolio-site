import type { Project } from '../types'

export const lumen: Project = {
  slug: 'lumen',
  title: 'Lumen',
  subtitle: 'A brand identity for a lighting studio',
  company: 'Harbor & Co',
  type: 'Brand identity',
  year: 2023,
  order: 3,
  accent: '#ffd23d',
  cover: {
    src: '/media/mock/cover-lumen.svg',
    alt: 'Mock cover for the Lumen project',
    width: 1000,
    height: 625,
  },
  blocks: [
    {
      type: 'hero',
      src: '/media/mock/cover-lumen.svg',
      alt: 'Lumen case study hero image',
      width: 1000,
      height: 625,
    },
    {
      type: 'intro',
      summary: 'Harbor & Co asked for an identity that felt as warm and considered as the lighting fixtures they design.',
      role: 'Brand designer',
      team: ['Brand design', 'Copywriting'],
      deliverables: ['Visual identity', 'Packaging', 'Brand guidelines'],
    },
  ],
}
