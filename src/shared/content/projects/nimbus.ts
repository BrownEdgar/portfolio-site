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
    src: '/media/covers/cover-nimbus.webp',
    alt: 'Mock cover for the Nimbus project',
    width: 1000,
    height: 625,
  },
  blocks: [
    {
      type: 'hero',
      src: '/media/covers/cover-nimbus.webp',
      alt: 'Nimbus case study hero image',
      width: 1000,
      height: 625,
    },
    {
      type: 'intro',
      summary:
        'Fieldstone needed a single workspace where distributed teams could plan, review and ship together.',
      role: 'Product designer',
      team: ['Product design', 'Frontend engineering'],
      deliverables: ['Information architecture', 'Component library', 'Onboarding flow'],
    },
    { type: 'heading', level: 1, text: 'Context' },
    {
      type: 'text',
      text: "Fieldstone's team was spread across four time zones, stitching together a spreadsheet, a chat app and three different task trackers. Nothing agreed with anything else, and status updates always arrived a day late.\n\nWe spent the first few weeks mapping how work actually moved between people, not how the org chart said it should.",
    },
    {
      type: 'image',
      src: '/media/mock/cover-nimbus.svg',
      alt: 'Early concept sketches for the Nimbus workspace',
      width: 1000,
      height: 625,
    },
    { type: 'heading', level: 2, text: 'Approach' },
    {
      type: 'text',
      text: 'Nimbus centers on a single shared timeline that every view — planning, review, shipping — reads from. Comments and status changes write back to that timeline instead of living in a separate thread.',
    },
    {
      type: 'image-full',
      variant: 'capped',
      src: '/media/mock/cover-nimbus.svg',
      alt: 'Capped-width screen of the Nimbus planning board',
      width: 1000,
      height: 625,
    },
    {
      type: 'image-grid',
      items: [
        {
          src: '/media/mock/cover-nimbus.svg',
          alt: 'Review queue with inline comments',
          width: 1000,
          height: 625,
        },
        {
          src: '/media/mock/cover-nimbus.svg',
          alt: 'Keyboard shortcuts overlay',
          width: 1000,
          height: 625,
        },
        {
          src: '/media/mock/cover-nimbus.svg',
          alt: 'Dark and light theme side by side',
          width: 1000,
          height: 625,
        },
      ],
    },
    { type: 'heading', level: 2, text: 'Motion details' },
    {
      type: 'video',
      poster: '/media/mock/cover-nimbus.svg',
      alt: 'Drag-and-drop reordering on the Nimbus board',
    },
    {
      type: 'video-full',
      poster: '/media/mock/cover-nimbus.svg',
      alt: 'Full-width walkthrough of a planning session',
    },
    {
      type: 'video-pair',
      items: [
        { poster: '/media/mock/cover-nimbus.svg', alt: 'Status change animation' },
        { poster: '/media/mock/cover-nimbus.svg', alt: 'Notification toast appearing' },
      ],
    },
    {
      type: 'scroll-video',
      poster: '/media/mock/cover-nimbus.svg',
    },
    { type: 'heading', level: 2, text: 'Results' },
    { type: 'html', component: 'stat-grid' },
    { type: 'html', component: 'team-quote' },
    { type: 'spacer', size: 'lg' },
  ],
}
