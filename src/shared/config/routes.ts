export const ROUTES = {
  desktop: '/',
  work: '/work',
  caseStudy: '/work/:slug',
} as const

export const buildCaseStudyPath = (slug: string): string => `/work/${slug}`
