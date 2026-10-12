import { Fragment } from 'react'

import type { Project } from '@/shared/content/types'

import { renderBlock } from './blocks'
import s from './CaseSection.module.css'

interface CaseSectionProps {
  project: Project
  sectionRef: (element: HTMLElement | null) => void | (() => void)
}

// Один кейс в общем скроллере оверлея — контентная колонка с блоками (раздел 4.10)
export const CaseSection = ({ project, sectionRef }: CaseSectionProps) => (
  <section className={s.section} data-slug={project.slug} ref={sectionRef}>
    <div className={s.content}>
      {project.blocks.map((block, index) => (
        <Fragment key={index}>{renderBlock(block)}</Fragment>
      ))}
    </div>
  </section>
)
