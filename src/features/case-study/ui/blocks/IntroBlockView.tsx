import type { CSSProperties } from 'react'

import type { IntroBlock } from '@/shared/content/types'
import { UI_COPY } from '@/shared/content/ui-copy'
import { useInView } from '@/shared/hooks/use-in-view'
import { cx } from '@/shared/lib/cx'
import { resetEdgeLight, updateEdgeLight } from '@/shared/lib/edge-light'
import { EdgeLight } from '@/shared/ui/EdgeLight'

import s from './IntroBlockView.module.css'

interface IntroBlockViewProps {
  block: IntroBlock
  accent: string
}

// Две карточки — задача/роль и команда/результаты сдачи — с edge light и сдвигом по задержке появления (раздел 4.10)
export const IntroBlockView = ({ block, accent }: IntroBlockViewProps) => {
  const { ref, isInView } = useInView<HTMLDivElement>()
  const accentStyle = { '--edge-color': accent } as CSSProperties

  return (
    <div ref={ref} className={cx(s.intro, { [s.visible]: isInView })}>
      <div
        className={s.card}
        style={accentStyle}
        onPointerMove={(event) => updateEdgeLight(event.currentTarget, event)}
        onPointerLeave={(event) => resetEdgeLight(event.currentTarget)}
      >
        <span className={s.label}>{UI_COPY.caseStudy.intro.taskLabel}</span>
        <p className={s.summary}>{block.summary}</p>
        <span className={s.label}>{UI_COPY.caseStudy.intro.roleLabel}</span>
        <p className={s.role}>{block.role}</p>
        {block.link && (
          <>
            <span className={s.label}>{UI_COPY.caseStudy.intro.websiteLabel}</span>
            <a className={s.link} href={block.link.href} target="_blank" rel="noopener noreferrer">
              {block.link.label}
            </a>
          </>
        )}
        <EdgeLight />
      </div>
      <div
        className={s.card}
        style={accentStyle}
        onPointerMove={(event) => updateEdgeLight(event.currentTarget, event)}
        onPointerLeave={(event) => resetEdgeLight(event.currentTarget)}
      >
        <span className={s.label}>{UI_COPY.caseStudy.intro.teamLabel}</span>
        <ul className={s.list}>
          {block.team.map((member) => (
            <li key={member}>{member}</li>
          ))}
        </ul>
        <span className={s.label}>{UI_COPY.caseStudy.intro.deliverablesLabel}</span>
        <ul className={s.list}>
          {block.deliverables.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <EdgeLight />
      </div>
    </div>
  )
}
