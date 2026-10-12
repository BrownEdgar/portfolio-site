import { Link } from 'react-router'

import { ROUTES } from '@/shared/config/routes'
import { UI_COPY } from '@/shared/content/ui-copy'

import s from './DesktopView.module.css'

// Заглушка рабочего стола — окна и док появятся в шагах 10–12
export const DesktopView = () => (
  <main className={s.view}>
    <Link className={s.link} to={ROUTES.work}>
      {UI_COPY.desktop.openWorkLink}
    </Link>
  </main>
)
