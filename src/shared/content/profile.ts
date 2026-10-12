export interface Profile {
  name: string
  role: string
  location: string
  paragraphs: string[]
}

export const PROFILE: Profile = {
  name: 'Jordan Vale',
  role: 'Product & interaction designer',
  location: 'Based in Lisbon, working with teams worldwide',
  paragraphs: [
    'I design interfaces for products that people use every day — booking flows, dashboards, onboarding. My focus is the gap between a working prototype and something that feels inevitable.',
    'Before going independent I spent six years inside product teams at early-stage startups, shipping fast and learning what breaks at scale. These days I partner with a handful of teams at a time, usually for a single release cycle.',
    'Outside of client work I keep a small studio practice: generative posters, type experiments, the occasional woodworking project.',
  ],
}
