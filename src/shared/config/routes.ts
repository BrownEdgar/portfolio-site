export const ROUTES = {
  desktop: '/',
  work: '/work',
  caseStudy: '/work/:slug',
} as const

export const buildCaseStudyPath = (slug: string): string => `/work/${slug}`

export const isCaseStudyPath = (pathname: string): boolean => pathname.startsWith(`${ROUTES.work}/`)

// slug текущего открытого кейса из пути, или null, если кейс не открыт (раздел 4.9 — scatter-состояние стопки)
export const extractCaseStudySlug = (pathname: string): string | null =>
  isCaseStudyPath(pathname) ? pathname.slice(ROUTES.work.length + 1) : null
