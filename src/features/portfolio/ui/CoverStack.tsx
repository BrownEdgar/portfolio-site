import type { CSSProperties } from 'react'
import { Link } from 'react-router'

import { buildCaseStudyPath } from '@/shared/config/routes'
import { PROJECTS } from '@/shared/content/projects'
import type { Project } from '@/shared/content/types'
import { UI_COPY } from '@/shared/content/ui-copy'
import { resetEdgeLight, updateEdgeLight } from '@/shared/lib/edge-light'
import { useTransitionStore } from '@/shared/lib/transition.store'

import s from './CoverStack.module.css'

interface CoverStackProps {
  onHoverProject: (project: Project | null) => void
}

// 3D-стопка обложек (раздел 4.2): позиция и lift на hover — чистый CSS через :has(), без JS.
// onHoverProject нужен только для текста MetaBlock, на сам lift не влияет.
export const CoverStack = ({ onHoverProject }: CoverStackProps) => (
  <ul className={s.stack}>
    {PROJECTS.map((project) => (
      <li key={project.slug} className={s.item}>
        <Link
          className={s.cover}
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
          <span className={s.edgeLight} aria-hidden="true" />
        </Link>
      </li>
    ))}
  </ul>
)
