import type { Project } from '../types'

export const aurora: Project = {
  slug: 'aurora',
  title: 'Aurora',
  subtitle: 'Redesigning the core booking flow',
  company: 'Northwind Labs',
  type: 'Product design',
  year: 2024,
  order: 1,
  accent: '#ff6a3d',
  cover: {
    src: '/media/mock/cover-aurora.svg',
    alt: 'Mock cover for the Aurora project',
    width: 1000,
    height: 625,
  },
  blocks: [
    {
      type: 'hero',
      src: '/media/mock/cover-aurora.svg',
      alt: 'Aurora case study hero image',
      width: 1000,
      height: 625,
    },
    {
      type: 'intro',
      summary: 'Northwind Labs asked us to rebuild the booking flow that was losing a third of its users before checkout.',
      role: 'Lead product designer',
      team: ['Product design', 'Engineering', 'User research'],
      deliverables: ['Flow redesign', 'Design system updates', 'Usability testing'],
    },
  ],
}
