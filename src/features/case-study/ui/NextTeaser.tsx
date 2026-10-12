import { ArrowDown } from 'lucide-react'

import type { Project } from '@/shared/content/types'
import { UI_COPY } from '@/shared/content/ui-copy'

import s from './NextTeaser.module.css'

interface NextTeaserProps {
  nextProject: Project | null
  onScrollNext: () => void
}

// Между кейсами: ссылка на следующий или финальная заглушка-«конец» (раздел 4.8)
export const NextTeaser = ({ nextProject, onScrollNext }: NextTeaserProps) => (
  <section className={s.teaser}>
    {nextProject ? (
      <button
        type="button"
        className={s.button}
        onClick={onScrollNext}
        data-cursor-label={UI_COPY.cursor.scrollDown}
      >
        <span>
          {UI_COPY.caseStudy.nextLabel} {nextProject.title}
        </span>
        <ArrowDown className={s.arrow} aria-hidden="true" />
      </button>
    ) : (
      <p className={s.end}>{UI_COPY.caseStudy.endLabel}</p>
    )}
  </section>
)
