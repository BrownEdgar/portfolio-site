import type { CSSProperties, FocusEvent, MouseEvent } from 'react'
import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'

import { buildCaseStudyPath, extractCaseStudySlug } from '@/shared/config/routes'
import { PROJECTS } from '@/shared/content/projects'
import type { Project } from '@/shared/content/types'
import { UI_COPY } from '@/shared/content/ui-copy'
import { cx } from '@/shared/lib/cx'
import { resetEdgeLight, updateEdgeLight } from '@/shared/lib/edge-light'
import { useTransitionStore } from '@/shared/lib/transition.store'
import { EdgeLight } from '@/shared/ui/EdgeLight'

import { getTunnelProgress, isTunnelAnimated } from '../lib/tunnel'
import s from './TunnelView.module.css'

// Раскладка «Тоннель»: камеру ведёт обычный нативный скролл (scroll-timeline в CSS), поэтому
// колесо, тач, клавиши и полоса прокрутки работают одинаково, без перехвата событий
export const TunnelView = () => {
  const openSlug = extractCaseStudySlug(useLocation().pathname)
  const scrollerRef = useRef<HTMLDivElement>(null)

  const scrollToCard = (index: number, behavior: ScrollBehavior) => {
    const scroller = scrollerRef.current
    if (!scroller || !isTunnelAnimated()) return
    const range = scroller.scrollHeight - scroller.clientHeight
    scroller.scrollTo({ top: getTunnelProgress(index, PROJECTS.length) * range, behavior })
  }

  // Прямой заход на /work/:slug: подводим камеру к открытой обложке, чтобы закрывающему FLIP было куда лететь
  useEffect(() => {
    if (!openSlug || useTransitionStore.getState().sourceSlug === openSlug) return
    const index = PROJECTS.findIndex((project) => project.slug === openSlug)
    if (index >= 0) scrollToCard(index, 'instant')
  }, [openSlug])

  // Фокус с клавиатуры на обложке за кадром: камера подъезжает к ней, иначе она останется невидимой
  const handleFocus = (index: number, event: FocusEvent<HTMLAnchorElement>) => {
    if (event.currentTarget.matches(':focus-visible')) scrollToCard(index, 'smooth')
  }

  const handleClick = (project: Project, event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    useTransitionStore.getState().setSource(project.slug, rect, event.currentTarget)
  }

  return (
    <div ref={scrollerRef} className={s.scroller}>
      <div className={s.track} style={{ '--count': PROJECTS.length } as CSSProperties}>
        {/* Открытый кейс: остальные обложки гаснут, его место на время FLIP занимает клон (раздел 4.9) */}
        <div className={cx(s.stage, { [s.scatter]: openSlug !== null })}>
          <ul className={s.cards}>
            {PROJECTS.map((project, index) => (
              <li
                key={project.slug}
                className={s.card}
                style={{ '--i': index, '--edge-color': project.accent } as CSSProperties}
              >
                <Link
                  className={cx(s.cover, { [s.hidden]: project.slug === openSlug })}
                  to={buildCaseStudyPath(project.slug)}
                  data-cursor-label={UI_COPY.cursor.viewProject}
                  data-project={project.slug}
                  data-company={project.company}
                  data-type={project.type}
                  data-year={project.year}
                  onFocus={(event) => handleFocus(index, event)}
                  onClick={(event) => handleClick(project, event)}
                  onPointerMove={(event) => updateEdgeLight(event.currentTarget, event)}
                  onPointerLeave={(event) => resetEdgeLight(event.currentTarget)}
                >
                  <img
                    className={s.image}
                    src={project.cover.src}
                    alt={project.cover.alt}
                    width={project.cover.width}
                    height={project.cover.height}
                    loading="eager"
                    decoding="async"
                  />
                  <span className={s.caption}>
                    <span className={s.captionTitle}>{project.title}</span>
                    <span className={s.captionMeta}>
                      {project.type} · {project.year}
                    </span>
                  </span>
                  <EdgeLight />
                </Link>
              </li>
            ))}
          </ul>
          <p className={s.hint}>{UI_COPY.portfolio.scrollHint}</p>
          <div className={s.progress} aria-hidden="true">
            <span className={s.progressFill} />
          </div>
        </div>
      </div>
    </div>
  )
}
