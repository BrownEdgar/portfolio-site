import type { Project } from '../types'

export const fathom: Project = {
  slug: 'fathom',
  title: 'Fathom',
  subtitle: 'A mobile app for tracking dives',
  company: 'Solstice Group',
  type: 'Mobile app',
  year: 2022,
  order: 5,
  accent: '#2fcf8e',
  cover: {
    src: '/media/mock/cover-fathom.svg',
    alt: 'Mock cover for the Fathom project',
    width: 1000,
    height: 625,
  },
  blocks: [
    {
      type: 'hero',
      src: '/media/mock/cover-fathom.svg',
      alt: 'Fathom case study hero image',
      width: 1000,
      height: 625,
    },
    {
      type: 'intro',
      summary: 'Solstice Group wanted a mobile app that divers could trust to log dives accurately, even offline.',
      role: 'Product designer',
      team: ['Product design', 'Mobile engineering'],
      deliverables: ['App redesign', 'Offline sync flow', 'App store assets'],
    },
  ],
}
