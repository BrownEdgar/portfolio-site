import { PROFILE } from '@/shared/content/profile'
import { UI_COPY } from '@/shared/content/ui-copy'

import s from './AboutApp.module.css'

// Окно About — простой текстовый документ (раздел 5: «About — текстовый редактор»)
export const AboutApp = () => (
  <article className={s.root}>
    <h2 className={s.name}>{PROFILE.name}</h2>
    <dl className={s.meta}>
      <div className={s.metaRow}>
        <dt>{UI_COPY.desktop.apps.about.roleLabel}</dt>
        <dd>{PROFILE.role}</dd>
      </div>
      <div className={s.metaRow}>
        <dt>{UI_COPY.desktop.apps.about.locationLabel}</dt>
        <dd>{PROFILE.location}</dd>
      </div>
    </dl>
    {PROFILE.paragraphs.map((paragraph) => (
      <p key={paragraph} className={s.paragraph}>
        {paragraph}
      </p>
    ))}
  </article>
)
