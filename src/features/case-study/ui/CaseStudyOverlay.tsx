import { Fragment, useEffect, useLayoutEffect, useRef } from 'react'
import type { NavigateFunction } from 'react-router'
import { useNavigate, useParams } from 'react-router'
import { X } from 'lucide-react'

import { BREAKPOINT_MOBILE, REDUCED_MOTION_QUERY } from '@/shared/config/constants'
import { ROUTES, buildCaseStudyPath } from '@/shared/config/routes'
import { PROJECTS } from '@/shared/content/projects'
import { UI_COPY } from '@/shared/content/ui-copy'
import { useTransitionStore } from '@/shared/lib/transition.store'

import { ACTIVE_SECTION_THRESHOLD_RATIO } from '../constants'
import { isFlipInProgress, runCloseFade, runCloseFlip, runOpenFade, runOpenFlip } from '../lib/flip'
import { CaseSection } from './CaseSection'
import s from './CaseStudyOverlay.module.css'
import { NextTeaser } from './NextTeaser'

const MOBILE_QUERY = `(max-width: ${BREAKPOINT_MOBILE}px)`

const prefersReducedMotion = (): boolean => window.matchMedia(REDUCED_MOTION_QUERY).matches
const isMobileViewport = (): boolean => window.matchMedia(MOBILE_QUERY).matches

// Закрытие: на мобильных — упрощённый кросс-фейд, на десктопе — зеркальный FLIP (клон от hero к обложке);
// в обоих случаях затем переход на /work и возврат фокуса (разделы 4.7, 4.9)
const closeCaseStudy = async (
  navigate: NavigateFunction,
  overlayElement: HTMLDivElement | null,
  heroElement: HTMLElement | null,
  slug: string | undefined,
): Promise<void> => {
  if (isFlipInProgress()) return

  if (overlayElement && !prefersReducedMotion()) {
    if (isMobileViewport()) {
      await runCloseFade(overlayElement)
    } else {
      const coverElement = slug
        ? document.querySelector<HTMLElement>(`[data-project="${slug}"]`)
        : null
      if (heroElement && coverElement) {
        await runCloseFlip({ overlayElement, heroElement, coverElement })
      }
    }
  }

  const { sourceElement, clearSource } = useTransitionStore.getState()
  navigate(ROUTES.work)
  // При прямом заходе на /work/:slug (без клика по обложке) sourceElement пуст — фокус возвращаем
  // на подходящую обложку по slug, иначе он после закрытия улетает в document.body
  const focusTarget =
    sourceElement && document.contains(sourceElement)
      ? sourceElement
      : (slug && document.querySelector<HTMLElement>(`[data-project="${slug}"]`)) || null
  focusTarget?.focus()
  clearSource()
}

// Оверлей кейса: один скроллер со всеми кейсами подряд, URL синхронизируется со скроллом (раздел 4.8)
export const CaseStudyOverlay = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()

  const overlayRef = useRef<HTMLDivElement>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const sectionsRef = useRef(new Map<string, HTMLElement>())
  const currentSlugRef = useRef<string | null>(slug ?? null)
  const isInternalScrollRef = useRef(false)
  const hasHandledOpenRef = useRef(false)

  const getHeroElement = (): HTMLElement | null =>
    sectionsRef.current.get(slug ?? '')?.querySelector<HTMLElement>('[data-hero]') ?? null

  // Фокус внутрь оверлея при открытии — один раз на монтирование, не на каждую смену slug
  useEffect(() => {
    closeButtonRef.current?.focus()
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      const hero =
        sectionsRef.current.get(slug ?? '')?.querySelector<HTMLElement>('[data-hero]') ?? null
      closeCaseStudy(navigate, overlayRef.current, hero, slug)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [navigate, slug])

  useEffect(() => {
    currentSlugRef.current = slug ?? null
  }, [slug])

  // Позиционирование секции (мгновенное) + однократный запуск открывающего FLIP при первом монтировании.
  // useLayoutEffect — чтобы правильная секция и клон появились в одном кадре, без мигания реального hero.
  useLayoutEffect(() => {
    if (isInternalScrollRef.current) {
      isInternalScrollRef.current = false
      return
    }

    const section = sectionsRef.current.get(slug ?? '')
    section?.scrollIntoView({ block: 'start', behavior: 'instant' })

    if (hasHandledOpenRef.current) return
    hasHandledOpenRef.current = true

    const overlay = overlayRef.current
    const hero = section?.querySelector<HTMLElement>('[data-hero]')
    const { sourceSlug, sourceRect } = useTransitionStore.getState()
    const project = PROJECTS.find((candidate) => candidate.slug === slug)

    if (
      !overlay ||
      !hero ||
      !sourceRect ||
      !project ||
      sourceSlug !== slug ||
      prefersReducedMotion()
    )
      return

    if (isMobileViewport()) {
      runOpenFade(overlay)
      return
    }

    runOpenFlip({
      coverRect: sourceRect,
      coverSrc: project.cover.src,
      heroElement: hero,
      overlayElement: overlay,
    })
  }, [slug])

  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return

    let frame = 0

    const handleScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const thresholdY =
          scroller.getBoundingClientRect().top +
          scroller.clientHeight * ACTIVE_SECTION_THRESHOLD_RATIO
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

  const handleClose = () => {
    closeCaseStudy(navigate, overlayRef.current, getHeroElement(), slug)
  }

  return (
    <div
      ref={overlayRef}
      className={s.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={UI_COPY.caseStudy.dialogLabel}
    >
      <button
        ref={closeButtonRef}
        type="button"
        className={s.close}
        onClick={handleClose}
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
