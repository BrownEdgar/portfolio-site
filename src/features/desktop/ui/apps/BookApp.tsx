import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { BOOK_PAGES, CV_PDF_HREF } from '@/shared/content/book'
import { UI_COPY } from '@/shared/content/ui-copy'

import s from './BookApp.module.css'

// Окно Resume (id book) — листалка страниц CV и рекомендательного письма, кнопки prev/next дизейблятся на границах (раздел 5)
export const BookApp = () => {
  const [page, setPage] = useState(0)
  const image = BOOK_PAGES[page]
  const copy = UI_COPY.desktop.apps.book

  const handlePrev = () => setPage((current) => Math.max(0, current - 1))
  const handleNext = () => setPage((current) => Math.min(BOOK_PAGES.length - 1, current + 1))

  return (
    <div className={s.root}>
      <div className={s.frame}>
        <img
          key={image.src}
          className={s.page}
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
          disabled={page === 0}
          aria-label={copy.prevLabel}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <span className={s.counter}>{copy.counter(page + 1, BOOK_PAGES.length)}</span>
        <button
          type="button"
          className={s.navButton}
          onClick={handleNext}
          disabled={page === BOOK_PAGES.length - 1}
          aria-label={copy.nextLabel}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <a className={s.download} href={CV_PDF_HREF} download>
        {copy.downloadLabel}
      </a>
    </div>
  )
}
