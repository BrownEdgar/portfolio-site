import type { CSSProperties } from 'react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'

import { BREAKPOINT_MOBILE } from '@/shared/config/constants'
import { buildCaseStudyPath, extractCaseStudySlug } from '@/shared/config/routes'
import { PROJECTS } from '@/shared/content/projects'
import type { Project } from '@/shared/content/types'
import { UI_COPY } from '@/shared/content/ui-copy'
import { useMediaQuery } from '@/shared/hooks/use-media-query'
import { cx } from '@/shared/lib/cx'
import { resetEdgeLight, updateEdgeLight } from '@/shared/lib/edge-light'
import { useTransitionStore } from '@/shared/lib/transition.store'
import { EdgeLight } from '@/shared/ui/EdgeLight'

import { MOBILE_ACTIVE_COVER_ROOT_MARGIN, STACK_SCROLL_TOP_RESERVE_RATIO } from '../constants'
import s from './CoverStack.module.css'

const MOBILE_QUERY = `(max-width: ${BREAKPOINT_MOBILE}px)`

interface CoverStackProps {
  onHoverProject: (project: Project | null) => void
}

// 3D-стопка обложек (раздел 4.2): позиция и lift на hover — чистый CSS через :has(), без JS.
// onHoverProject нужен только для текста MetaBlock, на сам lift не влияет.
// openSlug — текущий открытый кейс из URL: он прячется (его заменяет клон при FLIP), остальные «разбегаются» (раздел 4.9)
export const CoverStack = ({ onHoverProject }: CoverStackProps) => {
  const openSlug = extractCaseStudySlug(useLocation().pathname)
  const isMobile = useMediaQuery(MOBILE_QUERY)

  const stackRef = useRef<HTMLUListElement>(null)
  const itemsRef = useRef(new Map<string, HTMLLIElement>())
  const [activeSlug, setActiveSlug] = useState<string | null>(null)

  // Мобильная раскладка (раздел 4.7): активная обложка — та, что попала в центральную полосу
  // скроллера; по ней обновляется meta-блок через тот же onHoverProject, что и hover на десктопе
  useEffect(() => {
    if (!isMobile) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const slug = (entry.target as HTMLElement).dataset.slug
          const project = PROJECTS.find((candidate) => candidate.slug === slug)
          if (!project) continue
          setActiveSlug(project.slug)
          onHoverProject(project)
        }
      },
      { rootMargin: MOBILE_ACTIVE_COVER_ROOT_MARGIN },
    )

    itemsRef.current.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [isMobile, onHoverProject])

  // Стопка выше окна: колесо сдвигает её вниз и открывает верхние обложки. Пишем прямо в DOM, без state
  useEffect(() => {
    const stack = stackRef.current
    if (!stack || isMobile || openSlug !== null) return

    let offset = 0
    const applyOffset = (next: number) => {
      const maxOffset = Math.max(
        0,
        stack.offsetHeight - window.innerHeight * (1 - STACK_SCROLL_TOP_RESERVE_RATIO),
      )
      offset = Math.min(maxOffset, Math.max(0, next))
      stack.style.setProperty('--scroll-y', `${offset}px`)
    }

    // Скролл вверх (deltaY < 0) — к верхним обложкам, как у обычной страницы
    const handleWheel = (event: WheelEvent) => applyOffset(offset - event.deltaY)
    // Фокус с клавиатуры на обложке за краем экрана: иначе она останется невидимой
    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target as HTMLElement
      const rect = target.getBoundingClientRect()
      if (rect.top < 0) applyOffset(offset - rect.top)
    }

    window.addEventListener('wheel', handleWheel, { passive: true })
    stack.addEventListener('focusin', handleFocusIn)
    return () => {
      window.removeEventListener('wheel', handleWheel)
      stack.removeEventListener('focusin', handleFocusIn)
    }
  }, [isMobile, openSlug])

  return (
    <ul ref={stackRef} className={s.stack}>
      {PROJECTS.map((project) => (
        <li
          key={project.slug}
          data-slug={project.slug}
          ref={(element) => {
            if (!element) {
              itemsRef.current.delete(project.slug)
              return
            }
            itemsRef.current.set(project.slug, element)
          }}
          className={cx(s.item, {
            [s.scatter]: openSlug !== null && project.slug !== openSlug,
            [s.isActive]: isMobile && project.slug === activeSlug,
          })}
        >
          <Link
            className={cx(s.cover, { [s.hidden]: project.slug === openSlug })}
            to={buildCaseStudyPath(project.slug)}
            style={{ '--edge-color': project.accent } as CSSProperties}
            data-cursor-label={UI_COPY.cursor.viewProject}
            data-project={project.slug}
            data-company={project.company}
            data-type={project.type}
            data-year={project.year}
            onMouseEnter={() => onHoverProject(project)}
            onMouseLeave={() => onHoverProject(null)}
            onFocus={() => onHoverProject(project)}
            onBlur={() => onHoverProject(null)}
            onPointerMove={(event) => updateEdgeLight(event.currentTarget, event)}
            onPointerLeave={(event) => resetEdgeLight(event.currentTarget)}
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect()
              useTransitionStore.getState().setSource(project.slug, rect, event.currentTarget)
            }}
          >
            <img
              className={s.coverImage}
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.width}
              height={project.cover.height}
              loading="eager"
              decoding="async"
            />
            <EdgeLight />
          </Link>
        </li>
      ))}
    </ul>
  )
}
