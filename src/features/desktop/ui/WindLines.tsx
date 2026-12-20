import type { CSSProperties } from 'react'

import { WIND_GRADIENT_ID, WIND_STREAK_VIEWBOX, WIND_STREAKS } from '../constants'
import s from './WindLines.module.css'

// Волнистая линия с плавным изгибом; одинаковая для всех полос, различаются длиной, высотой и скоростью
const STREAK_PATH = 'M0 16 C70 16 110 6 170 8 S260 22 320 14 S380 2 420 10'

// Линии ветра на заднем фоне: полосы с прозрачными краями проплывают за именем, не перекрывая его
export const WindLines = () => (
  <div className={s.wind} aria-hidden="true">
    <svg className={s.defs} width="0" height="0">
      <defs>
        <linearGradient id={WIND_GRADIENT_ID} x1="0" x2="1" y1="0" y2="0">
          <stop className={s.edge} offset="0" />
          <stop className={s.core} offset="0.5" />
          <stop className={s.edge} offset="1" />
        </linearGradient>
      </defs>
    </svg>
    {WIND_STREAKS.map((streak) => (
      <svg
        key={streak.id}
        className={s.streak}
        viewBox={WIND_STREAK_VIEWBOX}
        preserveAspectRatio="none"
        style={
          {
            '--top': `${streak.top}%`,
            '--length': `${streak.length}px`,
            '--duration': `${streak.duration}s`,
            '--delay': `${streak.delay}s`,
          } as CSSProperties
        }
      >
        <path className={s.line} d={STREAK_PATH} stroke={`url(#${WIND_GRADIENT_ID})`} />
      </svg>
    ))}
  </div>
)
