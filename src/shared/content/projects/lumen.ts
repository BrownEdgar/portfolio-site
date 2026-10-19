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
    src: '/media/covers/cover-lumen.webp',
    alt: 'Mock cover for the Lumen project',
    width: 1000,
    height: 625,
  },
  blocks: [
    {
      type: 'hero',
      src: '/media/covers/cover-lumen.webp',
      alt: 'Lumen case study hero image',
      width: 1000,
      height: 625,
    },
    {
      type: 'intro',
      summary:
        'Harbor & Co asked for an identity that felt as warm and considered as the lighting fixtures they design.',
      role: 'Brand designer',
      team: ['Brand design', 'Copywriting'],
      deliverables: ['Visual identity', 'Packaging', 'Brand guidelines'],
    },
    { type: 'heading', level: 1, text: 'Context' },
    {
      type: 'text',
      text: 'Harbor & Co designs lighting fixtures by hand, but their brand still looked like a generic hardware catalogue. The identity needed to carry the same warmth as the objects themselves.\n\nWe began with a material study — photographing the brass, walnut and frosted glass the studio actually works with.',
    },
    {
      type: 'image',
      src: '/media/mock/cover-lumen.svg',
      alt: 'Material studies collected during the Lumen research phase',
      width: 1000,
      height: 625,
    },
    { type: 'heading', level: 2, text: 'Approach' },
    {
      type: 'text',
      text: "The mark borrows the soft falloff of a lit bulb rather than a literal lamp icon. A warm, slightly uneven color palette mirrors how the fixtures look once they're switched on.",
    },
    {
      type: 'image-full',
      variant: 'natural',
      src: '/media/mock/cover-lumen.svg',
      alt: 'Logo mark for Lumen at native resolution',
      width: 1000,
      height: 625,
    },
    {
      type: 'image-grid',
      items: [
        {
          src: '/media/mock/cover-lumen.svg',
          alt: 'Business card and letterhead stationery',
          width: 1000,
          height: 625,
        },
        {
          src: '/media/mock/cover-lumen.svg',
          alt: 'Packaging mockup for a desk lamp',
          width: 1000,
          height: 625,
        },
        {
          src: '/media/mock/cover-lumen.svg',
          alt: 'Signage mockup for the studio entrance',
          width: 1000,
          height: 625,
        },
      ],
    },
    { type: 'heading', level: 2, text: 'Motion details' },
    {
      type: 'video',
      poster: '/media/mock/cover-lumen.svg',
      alt: 'Logo animation fading up like a dimmer switch',
    },
    {
      type: 'video-full',
      poster: '/media/mock/cover-lumen.svg',
      alt: 'Full-width reel of the Lumen packaging system',
    },
    {
      type: 'video-pair',
      items: [
        { poster: '/media/mock/cover-lumen.svg', alt: 'Unboxing sequence' },
        { poster: '/media/mock/cover-lumen.svg', alt: 'Business card detail shot' },
      ],
    },
    {
      type: 'scroll-video',
      poster: '/media/mock/cover-lumen.svg',
    },
    { type: 'heading', level: 2, text: 'Results' },
    { type: 'html', component: 'stat-grid' },
    { type: 'html', component: 'team-quote' },
    { type: 'spacer', size: 'lg' },
  ],
}
