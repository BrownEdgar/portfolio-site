import { Fragment, useEffect, useRef } from 'react'
import type { NavigateFunction } from 'react-router'
import { useNavigate, useParams } from 'react-router'
import { X } from 'lucide-react'

import { ROUTES, buildCaseStudyPath } from '@/shared/config/routes'
import { PROJECTS } from '@/shared/content/projects'
import { UI_COPY } from '@/shared/content/ui-copy'
import { useTransitionStore } from '@/shared/lib/transition.store'

import { ACTIVE_SECTION_THRESHOLD_RATIO } from '../constants'
import { CaseSection } from './CaseSection'
import s from './CaseStudyOverlay.module.css'
import { NextTeaser } from './NextTeaser'

// Функция вне компонента — стабильная ссылка, не требует memo-обвязки для эффектов
const closeCaseStudy = (navigate: NavigateFunction): void => {
  const { sourceElement, clearSource } = useTransitionStore.getState()
  navigate(ROUTES.work)
  if (sourceElement && document.contains(sourceElement)) {
    sourceElement.focus()
  }
  clearSource()
}

// Оверлей кейса: один скроллер со всеми кейсами подряд, URL синхронизируется со скроллом (раздел 4.8)
export const CaseStudyOverlay = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()

  const scrollerRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const sectionsRef = useRef(new Map<string, HTMLElement>())
  const currentSlugRef = useRef<string | null>(slug ?? null)
  const isInternalScrollRef = useRef(false)

  // Фокус внутрь оверлея при открытии — один раз на монтирование, не на каждую смену slug
  useEffect(() => {
    closeButtonRef.current?.focus()
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCaseStudy(navigate)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [navigate])

  useEffect(() => {
    currentSlugRef.current = slug ?? null
  }, [slug])

  // Переход на новый slug снаружи (прямой заход, навигация извне) — мгновенный скролл к секции.
  // Если slug сменился из-за нашего же replaceState при скролле — пропускаем, позиция уже верная.
  useEffect(() => {
    if (isInternalScrollRef.current) {
      isInternalScrollRef.current = false
      return
    }
    const section = sectionsRef.current.get(slug ?? '')
    section?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [slug])

  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return

    let frame = 0

    const handleScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const thresholdY = scroller.getBoundingClientRect().top + scroller.clientHeight * ACTIVE_SECTION_THRESHOLD_RATIO
        let visibleSlug: string | null = null
        for (const project of PROJECTS) {
          const section = sectionsRef.current.get(project.slug)
          if (!section) continue
          const rect = section.getBoundingClientRect()
          if (rect.top <= thresholdY && rect.bottom > thresholdY) {
            visibleSlug = project.slug
            break
          }
        }
        if (visibleSlug && visibleSlug !== currentSlugRef.current) {
          isInternalScrollRef.current = true
          navigate(buildCaseStudyPath(visibleSlug), { replace: true })
        }
      })
    }

    scroller.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      scroller.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(frame)
    }
  }, [navigate])

  return (
    <div className={s.overlay} role="dialog" aria-modal="true" aria-label={UI_COPY.caseStudy.dialogLabel}>
      <button
        ref={closeButtonRef}
        type="button"
        className={s.close}
        onClick={() => closeCaseStudy(navigate)}
        aria-label={UI_COPY.caseStudy.closeLabel}
      >
        <X className={s.closeIcon} aria-hidden="true" />
      </button>
      <div className={s.scroller} ref={scrollerRef}>
        {PROJECTS.map((project, index) => (
          <Fragment key={project.slug}>
            <CaseSection
              project={project}
              sectionRef={(element) => {
                if (!element) return
                sectionsRef.current.set(project.slug, element)
                return () => {
                  sectionsRef.current.delete(project.slug)
                }
              }}
            />
            <NextTeaser
              nextProject={PROJECTS[index + 1] ?? null}
              onScrollNext={() => {
                const nextProject = PROJECTS[index + 1]
                if (!nextProject) return
                sectionsRef.current
                  .get(nextProject.slug)
                  ?.scrollIntoView({ block: 'start', behavior: 'smooth' })
              }}
            />
          </Fragment>
        ))}
      </div>
    </div>
  )
}
