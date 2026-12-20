import { EXPERIENCE } from '@/shared/content/experience'
import { UI_COPY } from '@/shared/content/ui-copy'
import u from '@/shared/styles/utilities.module.css'

import s from './ExperienceApp.module.css'

// Окно Experience — список позиций с периодом и ключевыми результатами (раздел 5)
export const ExperienceApp = () => (
  <ul className={s.list}>
    {EXPERIENCE.map((entry) => (
      <li key={entry.id} className={s.entry}>
        <div className={s.head}>
          <h3 className={s.company}>{entry.company}</h3>
          <span className={s.period}>
            <span className={u.visuallyHidden}>
              {UI_COPY.desktop.apps.experience.periodLabel}:{' '}
            </span>
            {entry.period}
          </span>
        </div>
        <p className={s.role}>{entry.role}</p>
        <ul className={s.highlights}>
          {entry.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </li>
    ))}
  </ul>
)
