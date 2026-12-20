import type { Project } from '../types'

export const intima: Project = {
  slug: 'intima',
  title: 'Intima',
  subtitle: 'Redefining sexology and confidential wellness care',
  company: 'OrangeLab',
  type: 'Digital health platform',
  year: 2026,
  order: 1,
  accent: '#e07a5f',
  cover: {
    src: '/media/intima/intima-cover.webp',
    alt: 'Intima digital platform cover',
    width: 1440,
    height: 900,
  },
  blocks: [
    {
      type: 'hero',
      src: '/media/intima/intima-cover.webp',
      alt: 'Intima digital platform cover',
      width: 1440,
      height: 900,
    },
    {
      type: 'intro',
      summary:
        'Intima is a digital clinic and knowledge platform for sexology and relationship care. I designed and built it on my own, from architecture to interface, to make asking for help easy and comfortable, without stigma or anxiety.',
      role: 'Product Designer and Full-Stack Engineer',
      team: ['Product Strategy', 'UI/UX Design', 'Full-Stack Engineering'],
      deliverables: [
        'End-to-end platform UX',
        'Editorial knowledge hub',
        'Specialist directory and matching',
        'Confidential intake flow',
        'Design system and tokens',
      ],
    },
    { type: 'heading', level: 1, text: 'Context' },
    {
      type: 'text',
      text: 'Healthcare often treats sexology either with clinical coldness or with awkward taboos. People dealing with desire mismatch, performance anxiety, relationship crises or physical tension often wait years before asking for help.\n\nThe task was a private, medically credible platform without stigma. Privacy is part of the product from the start: anonymous sessions, no mandatory real name and discreet notifications.',
    },
    {
      type: 'video-full',
      src: '/media/intima/intima-walkthrough-home.webm',
      poster: '/media/intima/poster-walkthrough-home.webp',
      alt: 'Full walkthrough of the Intima home experience and core value proposition',
    },
    { type: 'heading', level: 2, text: 'Knowledge hub as the entry point' },
    {
      type: 'text',
      text: 'Most patients do not book a session right away. They start with anxious late-night questions, so the knowledge hub is the first thing they see.\n\nGuides are grouped by topic: “Myths and Facts”, “Desire & Libido”, “Couples Therapy”, “Recovery”. Warm, non-judgmental typography and pill-shaped category chips make the content easy to approach.',
    },
    {
      type: 'image-full',
      variant: 'full',
      src: '/media/intima/intima-blog-overview.webp',
      alt: 'Intima Editorial Knowledge Hub with topic category filters',
      width: 1440,
      height: 900,
    },
    {
      type: 'video',
      src: '/media/intima/intima-walkthrough-blog.webm',
      poster: '/media/intima/poster-walkthrough-blog.webp',
      alt: 'Interactive topic navigation and article browsing in the Intima blog',
    },
    { type: 'heading', level: 2, text: 'Finding a specialist' },
    {
      type: 'text',
      text: 'Choosing a therapist is intimidating. Users can filter specialists by therapy method, gender, language and specific concern, or answer a short questionnaire that suggests a match.',
    },
    {
      type: 'image-full',
      variant: 'capped',
      src: '/media/intima/intima-catalog.webp',
      alt: 'Specialist catalog view with active filter controls',
      width: 1440,
      height: 900,
    },
    {
      type: 'video',
      src: '/media/intima/intima-walkthrough-catalog.webm',
      poster: '/media/intima/poster-walkthrough-catalog.webp',
      alt: 'Browsing and filtering practitioners in the catalog',
    },
    { type: 'heading', level: 2, text: 'Specialist profiles built on trust' },
    {
      type: 'text',
      text: 'In sensitive health services, openness builds trust. Each profile is designed to show credentials, years of practice, supervision status and client reviews, so trust is built before the first session.\n\nPatients choose between video, audio-only or structured chat, so they control how comfortable and anonymous the session is.',
    },
    {
      type: 'scroll-video',
      src: '/media/intima/intima-walkthrough-specialist.webm',
      poster: '/media/intima/poster-walkthrough-specialist.webp',
    },
    {
      type: 'image-full',
      variant: 'capped',
      src: '/media/intima/intima-specialist.webp',
      alt: 'Detailed specialist profile displaying qualifications and trust indicators',
      width: 1440,
      height: 900,
    },
    { type: 'heading', level: 2, text: 'Mobile experience' },
    {
      type: 'text',
      text: 'Many users look for discreet advice on a phone, so every screen is designed for one-handed use: AI triage, diagnostic self-reflection, the Sexology A-Z glossary and anonymous client feedback.',
    },
    {
      type: 'media-grid',
      items: [
        {
          kind: 'video',
          src: '/media/intima/intima-mobile-tests.webm',
          poster: '/media/intima/intima-mobile-tests.webp',
          alt: 'Interactive relationship and psychological assessment tests',
        },
        {
          kind: 'video',
          src: '/media/intima/intima-mobile-glossary.webm',
          poster: '/media/intima/intima-mobile-glossary.webp',
          alt: 'Sexology A-Z glossary and clinical directory',
        },
        {
          kind: 'video',
          src: '/media/intima/intima-mobile-reviews.webm',
          poster: '/media/intima/intima-mobile-reviews.webp',
          alt: 'Anonymous client reviews and aggregated rating distribution',
        },
      ],
    },
    { type: 'spacer', size: 'lg' },
  ],
}
