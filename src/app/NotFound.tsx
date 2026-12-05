import { UI_COPY } from '@/shared/content/ui-copy'
import { ROUTES } from '@/shared/config/routes'

import s from './NotFound.module.css'

export const NotFound = () => (
  <main className={s.view}>
    <h1>{UI_COPY.seo.notFoundTitle}</h1>
    <a className={s.link} href={ROUTES.desktop}>
      {UI_COPY.cursor.backToDesktop}
    </a>
  </main>
)
