import type { IntroBlock } from '@/shared/content/types'

import s from './IntroBlockView.module.css'

interface IntroBlockViewProps {
  block: IntroBlock
}

// Упрощённая заглушка — карточки с edge light и двухколоночная вёрстка появятся в шаге 7
export const IntroBlockView = ({ block }: IntroBlockViewProps) => (
  <div className={s.intro}>
    <p className={s.summary}>{block.summary}</p>
    <p className={s.role}>{block.role}</p>
    <ul className={s.list}>
      {block.team.map((member) => (
        <li key={member}>{member}</li>
      ))}
    </ul>
    <ul className={s.list}>
      {block.deliverables.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
)
