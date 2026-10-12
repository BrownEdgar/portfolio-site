import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { GALLERY } from '@/shared/content/gallery'
import { UI_COPY } from '@/shared/content/ui-copy'

import s from './GalleryApp.module.css'

// Окно Gallery — простой просмотрщик изображений с кнопками prev/next (раздел 5)
export const GalleryApp = () => {
  const [index, setIndex] = useState(0)
  const image = GALLERY[index]
  const copy = UI_COPY.desktop.apps.gallery

  const handlePrev = () => setIndex((current) => (current - 1 + GALLERY.length) % GALLERY.length)
  const handleNext = () => setIndex((current) => (current + 1) % GALLERY.length)

  return (
    <div className={s.root}>
      <div className={s.frame}>
        <img
          key={image.src}
          className={s.image}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          decoding="async"
        />
      </div>
      <div className={s.controls}>
        <button
          type="button"
          className={s.navButton}
          onClick={handlePrev}
          aria-label={copy.prevLabel}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <span className={s.counter}>{copy.counter(index + 1, GALLERY.length)}</span>
        <button
          type="button"
          className={s.navButton}
          onClick={handleNext}
          aria-label={copy.nextLabel}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
