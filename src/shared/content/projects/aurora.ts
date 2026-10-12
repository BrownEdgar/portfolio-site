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
      summary:
        'Northwind Labs asked us to rebuild the booking flow that was losing a third of its users before checkout.',
      role: 'Lead product designer',
      team: ['Product design', 'Engineering', 'User research'],
      deliverables: ['Flow redesign', 'Design system updates', 'Usability testing'],
    },
    { type: 'heading', level: 1, text: 'Context' },
    {
      type: 'text',
      text: 'Northwind Labs ran a booking flow that leaked a third of its visitors before they ever reached checkout. Support tickets blamed a confusing date picker and a multi-step form that reset on every back button press.\n\nWe started with a two-week research sprint: session recordings, support ticket tagging and five moderated interviews with recent drop-offs.',
    },
    {
      type: 'image',
      src: '/media/mock/cover-aurora.svg',
      alt: 'Early wireframe exploration for the Aurora booking flow',
      width: 1000,
      height: 625,
    },
    { type: 'heading', level: 2, text: 'Approach' },
    {
      type: 'text',
      text: 'The team collapsed the five-step form into a single scrollable flow with persistent state, so leaving and returning never lost progress. A new date picker surfaced availability inline instead of hiding it behind a modal.',
    },
    {
      type: 'image-full',
      variant: 'full',
      src: '/media/mock/cover-aurora.svg',
      alt: 'Full-bleed screen of the redesigned Aurora checkout',
      width: 1000,
      height: 625,
    },
    {
      type: 'image-grid',
      items: [
        {
          src: '/media/mock/cover-aurora.svg',
          alt: 'Component variants for the new date picker',
          width: 1000,
          height: 625,
        },
        {
          src: '/media/mock/cover-aurora.svg',
          alt: 'Empty and error states for the booking form',
          width: 1000,
          height: 625,
        },
        {
          src: '/media/mock/cover-aurora.svg',
          alt: 'Confirmation screen after a successful booking',
          width: 1000,
          height: 625,
        },
      ],
    },
    { type: 'heading', level: 2, text: 'Motion details' },
    {
      type: 'video',
      poster: '/media/mock/cover-aurora.svg',
      alt: 'Micro-interaction on the Aurora date picker',
    },
    {
      type: 'video-full',
      poster: '/media/mock/cover-aurora.svg',
      alt: 'Full-width walkthrough of the Aurora booking flow',
    },
    {
      type: 'video-pair',
      items: [
        { poster: '/media/mock/cover-aurora.svg', alt: 'Hover state on the calendar grid' },
        { poster: '/media/mock/cover-aurora.svg', alt: 'Transition between the booking steps' },
      ],
    },
    {
      type: 'scroll-video',
      poster: '/media/mock/cover-aurora.svg',
    },
    { type: 'heading', level: 2, text: 'Results' },
    { type: 'html', component: 'stat-grid' },
    { type: 'html', component: 'team-quote' },
    { type: 'spacer', size: 'lg' },
  ],
}
