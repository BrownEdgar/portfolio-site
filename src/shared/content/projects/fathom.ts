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
    src: '/media/covers/cover-fathom.webp',
    alt: 'Mock cover for the Fathom project',
    width: 1000,
    height: 625,
  },
  blocks: [
    {
      type: 'hero',
      src: '/media/covers/cover-fathom.webp',
      alt: 'Fathom case study hero image',
      width: 1000,
      height: 625,
    },
    {
      type: 'intro',
      summary:
        'Solstice Group wanted a mobile app that divers could trust to log dives accurately, even offline.',
      role: 'Product designer',
      team: ['Product design', 'Mobile engineering'],
      deliverables: ['App redesign', 'Offline sync flow', 'App store assets'],
    },
    { type: 'heading', level: 1, text: 'Context' },
    {
      type: 'text',
      text: "Solstice Group's divers were logging dives on paper slates underwater, then re-typing everything by hand once back on the boat. Entries drifted, numbers got misread, and nobody trusted the log.\n\nWe shadowed three dive trips to see exactly where the paper workflow broke down.",
    },
    {
      type: 'image',
      src: '/media/mock/cover-fathom.svg',
      alt: 'Field notes from shadowing a Fathom dive trip',
      width: 1000,
      height: 625,
    },
    { type: 'heading', level: 2, text: 'Approach' },
    {
      type: 'text',
      text: 'Fathom logs depth, time and gas automatically from a paired dive computer, queues entries offline and syncs the moment a connection returns — so nothing depends on memory after a long dive.',
    },
    {
      type: 'image-full',
      variant: 'capped',
      src: '/media/mock/cover-fathom.svg',
      alt: 'Capped-width screen of the Fathom dive log',
      width: 1000,
      height: 625,
    },
    {
      type: 'image-grid',
      items: [
        {
          src: '/media/mock/cover-fathom.svg',
          alt: 'Offline sync indicator states',
          width: 1000,
          height: 625,
        },
        {
          src: '/media/mock/cover-fathom.svg',
          alt: 'Dive profile chart detail',
          width: 1000,
          height: 625,
        },
        {
          src: '/media/mock/cover-fathom.svg',
          alt: 'Gear checklist screen',
          width: 1000,
          height: 625,
        },
      ],
    },
    { type: 'heading', level: 2, text: 'Motion details' },
    {
      type: 'video',
      poster: '/media/mock/cover-fathom.svg',
      alt: 'Sync animation once the app regains a connection',
    },
    {
      type: 'video-full',
      poster: '/media/mock/cover-fathom.svg',
      alt: 'Full-width walkthrough of logging a dive',
    },
    {
      type: 'video-pair',
      items: [
        { poster: '/media/mock/cover-fathom.svg', alt: 'Depth chart scrubbing' },
        { poster: '/media/mock/cover-fathom.svg', alt: 'Gear checklist interaction' },
      ],
    },
    {
      type: 'scroll-video',
      poster: '/media/mock/cover-fathom.svg',
    },
    { type: 'heading', level: 2, text: 'Results' },
    { type: 'html', component: 'stat-grid' },
    { type: 'html', component: 'team-quote' },
    { type: 'spacer', size: 'lg' },
  ],
}
