import type { CSSProperties, FocusEvent, MouseEvent, RefObject } from 'react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'

import { buildCaseStudyPath, extractCaseStudySlug } from '@/shared/config/routes'
import { PROJECTS } from '@/shared/content/projects'
import type { Project } from '@/shared/content/types'
import { UI_COPY } from '@/shared/content/ui-copy'
import { cx } from '@/shared/lib/cx'
import { useTransitionStore } from '@/shared/lib/transition.store'

import { INDEX_ACTIVE_ROOT_MARGIN, INDEX_NUMBER_DIGITS } from '../constants'
import s from './IndexView.module.css'

// ref-колбэк для карты «slug → элемент»: сам убирает элемент при размонтировании
const registerElement =
  <T extends HTMLElement>(registry: RefObject<Map<string, T>>, slug: string) =>
  (element: T | null) => {
    if (!element) {
      registry.current.delete(slug)
      return
    }
    registry.current.set(slug, element)
  }

// Раскладка «Индекс»: список крупных названий, строка по центру скроллера становится активной,
// справа (на мобильных — фоном) сменяется её обложка. Скролл обычный нативный
export const IndexView = () => {
  const openSlug = extractCaseStudySlug(useLocation().pathname)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const rowsRef = useRef(new Map<string, HTMLLIElement>())
  const panesRef = useRef(new Map<string, HTMLDivElement>())
  const [activeSlug, setActiveSlug] = useState<string>(PROJECTS[0]?.slug ?? '')

  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const slug = (entry.target as HTMLElement).dataset.slug
          if (slug) setActiveSlug(slug)
        }
      },
      { root: scroller, rootMargin: INDEX_ACTIVE_ROOT_MARGIN },
    )

    rowsRef.current.forEach((row) => observer.observe(row))
    return () => observer.disconnect()
  }, [])

  // Прямой заход на /work/:slug: ставим открытую строку в центр, чтобы закрывающему FLIP было куда лететь
  useEffect(() => {
    if (!openSlug || useTransitionStore.getState().sourceSlug === openSlug) return
    rowsRef.current.get(openSlug)?.scrollIntoView({ block: 'center', behavior: 'instant' })
  }, [openSlug])

  const handleFocus = (project: Project, event: FocusEvent<HTMLAnchorElement>) => {
    setActiveSlug(project.slug)
    if (event.currentTarget.matches(':focus-visible')) {
      event.currentTarget.scrollIntoView({ block: 'center', behavior: 'smooth' })
    }
  }

  // Рамку для FLIP берём у панели с обложкой, а не у строки: именно туда кейс должен схлопнуться при закрытии
  const handleClick = (project: Project, event: MouseEvent<HTMLAnchorElement>) => {
    const pane = panesRef.current.get(project.slug)
    if (!pane) return
    useTransitionStore
      .getState()
      .setSource(project.slug, pane.getBoundingClientRect(), event.currentTarget)
  }

  return (
    <div ref={scrollerRef} className={s.scroller}>
      <div className={s.layout}>
        <ul className={cx(s.list, { [s.scatter]: openSlug !== null })}>
          {PROJECTS.map((project, index) => (
            <li
              key={project.slug}
              data-slug={project.slug}
              ref={registerElement(rowsRef, project.slug)}
            >
              <Link
                className={cx(s.row, { [s.rowActive]: project.slug === activeSlug })}
                to={buildCaseStudyPath(project.slug)}
                style={{ '--accent': project.accent } as CSSProperties}
                data-cursor-label={UI_COPY.cursor.viewProject}
                onFocus={(event) => handleFocus(project, event)}
                onClick={(event) => handleClick(project, event)}
              >
                <span className={s.number}>{String(index + 1).padStart(INDEX_NUMBER_DIGITS, '0')}</span>
                <span className={s.name}>
                  <span className={s.title}>{project.title}</span>
                  <span className={s.meta}>
                    {project.type} · {project.year}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className={s.preview} aria-hidden="true">
          {PROJECTS.map((project) => (
            <div
              key={project.slug}
              ref={registerElement(panesRef, project.slug)}
              className={cx(s.pane, {
                [s.paneActive]: project.slug === activeSlug,
                [s.hidden]: project.slug === openSlug,
              })}
              data-project={project.slug}
            >
              <img
                className={s.image}
                src={project.cover.src}
                alt=""
                width={project.cover.width}
                height={project.cover.height}
                loading="eager"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
