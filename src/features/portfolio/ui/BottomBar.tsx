import { Link } from 'react-router'
import { X } from 'lucide-react'

import { ROUTES } from '@/shared/config/routes'
import { SOCIALS } from '@/shared/content/socials'
import { UI_COPY } from '@/shared/content/ui-copy'
import { useClock } from '@/shared/hooks/use-clock'

import { formatClock } from '../lib/format-clock'
import s from './BottomBar.module.css'

export const BottomBar = () => {
  const now = useClock()
  const { date, time } = formatClock(now)

  return (
    <footer className={s.bar}>
      <Link className={s.logo} to={ROUTES.desktop}>
        {UI_COPY.bottomBar.logo}
      </Link>
      <Link
        className={s.backLink}
        to={ROUTES.desktop}
        data-cursor-label={UI_COPY.cursor.backToDesktop}
      >
        {UI_COPY.portfolio.backToDesktop}
      </Link>
      {/* На мобильных текстовая ссылка заменяется компактной кнопкой-крестиком (раздел 4.6) */}
      <Link
        className={s.mobileBackLink}
        to={ROUTES.desktop}
        aria-label={UI_COPY.cursor.backToDesktop}
      >
        <X className={s.mobileBackIcon} aria-hidden="true" />
      </Link>
      <div className={s.right}>
        <ul className={s.socials}>
          {SOCIALS.map((social) => (
            <li key={social.id}>
              <a className={s.social} href={social.href} aria-label={social.label}>
                <svg className={s.socialIcon} aria-hidden="true">
                  <use href={`/icons.svg#${social.icon}`} />
                </svg>
              </a>
            </li>
          ))}
        </ul>
        <span className={s.divider} aria-hidden="true" />
        <time className={s.clock} dateTime={now.toISOString()}>
          {date} · {time}
        </time>
      </div>
    </footer>
  )
}
