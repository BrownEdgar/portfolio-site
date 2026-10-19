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
    src: '/media/covers/cover-cobalt.webp',
    alt: 'Mock cover for the Cobalt project',
    width: 1000,
    height: 625,
  },
  blocks: [
    {
      type: 'hero',
      src: '/media/covers/cover-cobalt.webp',
      alt: 'Cobalt case study hero image',
      width: 1000,
      height: 625,
    },
    {
      type: 'intro',
      summary:
        'Greymatter needed a shared design system to keep a growing fintech product consistent across teams.',
      role: 'Design systems lead',
      team: ['Design systems', 'Engineering', 'QA'],
      deliverables: ['Component library', 'Design tokens', 'Documentation site'],
    },
    { type: 'heading', level: 1, text: 'Context' },
    {
      type: 'text',
      text: "Greymatter's fintech product had four teams shipping four slightly different button styles. Nobody disagreed on purpose — there just wasn't a shared source of truth to check against.\n\nWe audited every screen in production and grouped the drift into patterns worth keeping, merging or retiring.",
    },
    {
      type: 'image',
      src: '/media/mock/cover-cobalt.svg',
      alt: "Audit map of inconsistent components found across Cobalt's product",
      width: 1000,
      height: 625,
    },
    { type: 'heading', level: 2, text: 'Approach' },
    {
      type: 'text',
      text: 'Cobalt ships as a token-first library: color, spacing and type live in one package that both design and code import, so a palette change propagates without a redesign.',
    },
    {
      type: 'image-full',
      variant: 'full',
      src: '/media/mock/cover-cobalt.svg',
      alt: 'Full-bleed view of the Cobalt component library',
      width: 1000,
      height: 625,
    },
    {
      type: 'image-grid',
      items: [
        {
          src: '/media/mock/cover-cobalt.svg',
          alt: 'Token documentation page',
          width: 1000,
          height: 625,
        },
        {
          src: '/media/mock/cover-cobalt.svg',
          alt: 'Component states reference sheet',
          width: 1000,
          height: 625,
        },
        {
          src: '/media/mock/cover-cobalt.svg',
          alt: 'Accessibility contrast checks',
          width: 1000,
          height: 625,
        },
      ],
    },
    { type: 'heading', level: 2, text: 'Motion details' },
    {
      type: 'video',
      poster: '/media/mock/cover-cobalt.svg',
      alt: 'Interaction states on a Cobalt input field',
    },
    {
      type: 'video-full',
      poster: '/media/mock/cover-cobalt.svg',
      alt: 'Full-width tour of the Cobalt documentation site',
    },
    {
      type: 'video-pair',
      items: [
        { poster: '/media/mock/cover-cobalt.svg', alt: 'Theming switch between brands' },
        { poster: '/media/mock/cover-cobalt.svg', alt: 'Component playground in use' },
      ],
    },
    {
      type: 'scroll-video',
      poster: '/media/mock/cover-cobalt.svg',
    },
    { type: 'heading', level: 2, text: 'Results' },
    { type: 'html', component: 'stat-grid' },
    { type: 'html', component: 'team-quote' },
    { type: 'spacer', size: 'lg' },
  ],
}
