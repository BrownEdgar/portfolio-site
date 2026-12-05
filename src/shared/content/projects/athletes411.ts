import type { Project } from '../types'

export const athletes411: Project = {
  slug: 'athletes411',
  title: 'Athletes411',
  subtitle: 'A sports social network with live scores and statistics',
  company: 'VECTO Digital',
  type: 'Social platform',
  year: 2025,
  order: 5,
  accent: '#7c5cc4',
  cover: {
    src: '/media/athletes411/athletes-landing.webp',
    alt: 'Athletes411 landing page with the game stats section',
    width: 1920,
    height: 1080,
  },
  blocks: [
    {
      type: 'hero',
      src: '/media/athletes411/athletes-landing.webp',
      alt: 'Athletes411 landing page with the game stats section',
      width: 1920,
      height: 1080,
    },
    {
      type: 'intro',
      summary:
        'Athletes411 is a sports platform that combines a social network, a statistics portal and a news feed, with a mobile app for fans and athletes. It offers real-time updates, detailed stats and live scores across sports.',
      role: 'Frontend & Mobile Developer',
      team: ['Frontend Engineering', 'Mobile Engineering', 'Backend Engineering', 'UI/UX Design'],
      deliverables: [
        'Web application',
        'Mobile app',
        'Athlete profiles and feed',
        'Live scores and statistics',
      ],
    },
    { type: 'heading', level: 1, text: 'Context' },
    {
      type: 'text',
      text: 'Sports fans usually use several products: one for scores, one for news and another to talk to other people. Athletes have no single place for their profile, posts and audience.\n\nAthletes411 puts it all in one product: a feed, a stats database and live match tracking, on the web and on mobile.',
    },
    { type: 'heading', level: 2, text: 'Profiles and community' },
    {
      type: 'text',
      text: 'Every user has an account with favorite teams and sports, notification settings and a personal feed. Athletes get a full profile with cover, bio, workplace, certificates, subscribers and a stream of posts with galleries and polls.\n\nComments, likes and subscriptions turn match discussion into a community rather than a comment section under a score.',
    },
    {
      type: 'image-full',
      variant: 'capped',
      src: '/media/athletes411/athletes-profile.webp',
      alt: 'Athlete profile with bio, certificates, subscribers and a post feed with a live poll',
      width: 1920,
      height: 1080,
    },
    { type: 'heading', level: 2, text: 'Finding people by sport' },
    {
      type: 'text',
      text: 'The Discover tab shows people as cards with their sports, distance and a short tagline. A visitor sends a handwave to start a conversation. A settings panel narrows the search by geolocation, distance, age and who they want to meet.',
    },
    {
      type: 'image-full',
      variant: 'capped',
      src: '/media/athletes411/athletes-discover.webp',
      alt: 'Discover page with people cards, sport tags, Send Handwave buttons and a settings panel',
      width: 1862,
      height: 800,
    },
    { type: 'heading', level: 2, text: 'Marketplace and courses' },
    {
      type: 'text',
      text: 'A separate marketplace lets trainers and athletes publish courses and paid or free content. Cards show the level, duration, author and price. The side panel filters by interests (sports, fitness, betting), content type and rating, and the tabs separate the marketplace, purchases and the user own creations.',
    },
    {
      type: 'image-full',
      variant: 'capped',
      src: '/media/athletes411/athletes-marketplace.webp',
      alt: 'Marketplace in the dark theme with course cards, interest filters and a rating filter',
      width: 1438,
      height: 751,
    },
    { type: 'heading', level: 2, text: 'Live scores and statistics' },
    {
      type: 'text',
      text: 'Matches are grouped by competition and update in real time: scores, match statistics and live commentary, from major leagues to niche sports. Behind them is a database of historical data, player rankings and team information.\n\nReporting and predictive analytics use the same data, so a fan can go from a score to the numbers behind it without leaving the page.',
    },
    {
      type: 'image-full',
      variant: 'capped',
      src: '/media/athletes411/athletes-landing.webp',
      alt: 'Game stats section showing finished matches grouped by competition',
      width: 1920,
      height: 1080,
    },
    { type: 'heading', level: 2, text: 'Notifications and interaction' },
    {
      type: 'text',
      text: 'Push notifications are opt-in and tied to favorite teams and matches, so they stay relevant. Live polls on match outcomes and player performance let the audience take part, not only read.',
    },
    { type: 'heading', level: 2, text: 'Tech stack' },
    {
      type: 'text',
      text: 'Backend in C# and .NET, web frontend in React.js, mobile app in React Native. Data is stored in PostgreSQL, search runs on ElasticSearch, live events go through Kafka, and the services run in Docker.',
    },
    { type: 'spacer', size: 'lg' },
  ],
}
