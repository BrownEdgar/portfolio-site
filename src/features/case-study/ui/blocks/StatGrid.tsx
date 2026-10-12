import { UI_COPY } from '@/shared/content/ui-copy'

import s from './html-registry.module.css'

export const StatGrid = () => (
  <dl className={s.stats}>
    {UI_COPY.caseStudy.html.stats.map((stat) => (
      <div key={stat.label} className={s.stat}>
        <dt>{stat.label}</dt>
        <dd>{stat.value}</dd>
      </div>
    ))}
  </dl>
)
