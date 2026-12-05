import { extractCaseStudySlug, ROUTES } from '@/shared/config/routes'
import { PROFILE } from '@/shared/content/profile'
import { PROJECTS } from '@/shared/content/projects'
import { UI_COPY } from '@/shared/content/ui-copy'

export interface RouteMeta {
  title: string
  description: string
  // Неизвестный путь не должен попадать в индекс
  noindex: boolean
}

const DESKTOP_DESCRIPTION = PROFILE.paragraphs[0] ?? ''

// Title и description для текущего маршрута: данные берём из контента, а не из JSX
export const getRouteMeta = (pathname: string): RouteMeta => {
  const { name, role } = PROFILE

  if (pathname === ROUTES.desktop) {
    return {
      title: UI_COPY.seo.desktopTitle(name, role),
      description: DESKTOP_DESCRIPTION,
      noindex: false,
    }
  }

  if (pathname === ROUTES.work) {
    return {
      title: UI_COPY.seo.workTitle(name),
      description: UI_COPY.seo.workDescription,
      noindex: false,
    }
  }

  const project = PROJECTS.find((item) => item.slug === extractCaseStudySlug(pathname))
  if (project) {
    return {
      title: UI_COPY.seo.caseStudyTitle(project.title, name),
      description: `${project.subtitle}. ${project.company}, ${project.year}.`,
      noindex: false,
    }
  }

  return {
    title: UI_COPY.seo.notFoundTitle,
    description: UI_COPY.seo.notFoundDescription,
    noindex: true,
  }
}
