import { useState } from 'react'
import { Link } from 'react-router'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { VideoPlayer } from '@/entities/video'
import { buildCaseStudyPath } from '@/shared/config/routes'
import { GALLERY, REEL } from '@/shared/content/media'
import { PROJECTS } from '@/shared/content/projects'
import { UI_COPY } from '@/shared/content/ui-copy'
import { cx } from '@/shared/lib/cx'

import s from './MediaApp.module.css'

type MediaTab = 'gallery' | 'reel'

// Окно Media: вкладки Gallery (обложки кейсов) и Reel (walkthrough-видео), у каждой своя позиция
export const MediaApp = () => {
  const [tab, setTab] = useState<MediaTab>('gallery')
  const [indexes, setIndexes] = useState<Record<MediaTab, number>>({ gallery: 0, reel: 0 })
  const copy = UI_COPY.desktop.apps.media

  const isGallery = tab === 'gallery'
  const total = isGallery ? GALLERY.length : REEL.length
  const index = indexes[tab]
  const galleryEntry = GALLERY[index]
  const reelEntry = REEL[index]
  const slug = isGallery ? galleryEntry.slug : reelEntry.slug
  const project = PROJECTS.find((item) => item.slug === slug)

  const handleStep = (step: number) =>
    setIndexes((current) => ({ ...current, [tab]: (current[tab] + step + total) % total }))
  const handlePrev = () => handleStep(-1)
  const handleNext = () => handleStep(1)

  const tabs = [
    { id: 'gallery', label: copy.galleryTab },
    { id: 'reel', label: copy.reelTab },
  ] as const

  return (
    <div className={s.root}>
      <div className={s.tabs} role="tablist" aria-label={copy.tablistLabel}>
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`media-tab-${item.id}`}
            aria-selected={tab === item.id}
            aria-controls="media-panel"
            className={cx(s.tab, { [s.tabActive]: tab === item.id })}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        className={s.frame}
        role="tabpanel"
        id="media-panel"
        aria-labelledby={`media-tab-${tab}`}
      >
        {isGallery ? (
          <img
            key={galleryEntry.media.src}
            className={s.image}
            src={galleryEntry.media.src}
            alt={galleryEntry.media.alt}
            width={galleryEntry.media.width}
            height={galleryEntry.media.height}
            decoding="async"
          />
        ) : (
          <VideoPlayer key={reelEntry.media.src} media={reelEntry.media} className={s.player} />
        )}
      </div>
      {project && (
        <div className={s.caption}>
          <span>{copy.caption(project.title, project.type)}</span>
          <Link className={s.link} to={buildCaseStudyPath(project.slug)}>
            {copy.openCaseStudy}
          </Link>
        </div>
      )}
      <div className={s.controls}>
        <button
          type="button"
          className={s.navButton}
          onClick={handlePrev}
          aria-label={isGallery ? copy.prevImageLabel : copy.prevVideoLabel}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <span className={s.counter}>{copy.counter(index + 1, total)}</span>
        <button
          type="button"
          className={s.navButton}
          onClick={handleNext}
          aria-label={isGallery ? copy.nextImageLabel : copy.nextVideoLabel}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
