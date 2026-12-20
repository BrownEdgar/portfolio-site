import type { CSSProperties } from 'react'
import { useState } from 'react'

import { PROFILE } from '@/shared/content/profile'
import { UI_COPY } from '@/shared/content/ui-copy'
import { cx } from '@/shared/lib/cx'

import {
  NAME_BASELINE_Y,
  NAME_FILL_GRADIENT_ID,
  NAME_FILL_GRADIENT_X1,
  NAME_FILL_GRADIENT_X2,
  NAME_FILL_TAIL_LETTERS,
  NAME_TRACE_GRADIENT_ID,
  NAME_LINE_HEIGHT,
  NAME_VIEWBOX_HEIGHT,
  NAME_VIEWBOX_WIDTH,
} from '../constants'
import { buildNameLines } from '../lib/name-letters'
import { pickNextLetter } from '../lib/pick-next-letter'
import s from './Wallpaper.module.css'
import { WindLines } from './WindLines'

const NAME_LINES = buildNameLines(PROFILE.name, NAME_FILL_TAIL_LETTERS)
const LETTER_COUNT = NAME_LINES.reduce((sum, line) => sum + line.letters.length, 0)

// Градиенты линии и заливки отличаются только диапазоном по горизонтали
const NAME_GRADIENTS = [
  { id: NAME_TRACE_GRADIENT_ID, x1: 0, x2: NAME_VIEWBOX_WIDTH },
  { id: NAME_FILL_GRADIENT_ID, x1: NAME_FILL_GRADIENT_X1, x2: NAME_FILL_GRADIENT_X2 },
] as const

// Обои рабочего стола: огромное имя бледными буквами. Цветная линия пробегает по контуру одной буквы,
// гаснет, затем вспыхивает на другой — и так бесконечно
export const Wallpaper = () => {
  const [activeLetter, setActiveLetter] = useState(0)

  // Следующая буква выбирается по окончании анимации предыдущей: длительность живёт только в CSS
  const handleTraceEnd = () =>
    setActiveLetter((current) => pickNextLetter(current, LETTER_COUNT))

  return (
    <div className={s.wallpaper}>
      <WindLines />
      <p className={s.eyebrow}>{UI_COPY.desktop.wallpaper.eyebrow}</p>
      <svg
        className={s.name}
        viewBox={`0 0 ${NAME_VIEWBOX_WIDTH} ${NAME_VIEWBOX_HEIGHT}`}
        style={
          {
            '--trace-stroke': `url(#${NAME_TRACE_GRADIENT_ID})`,
            '--name-fill': `url(#${NAME_FILL_GRADIENT_ID})`,
          } as CSSProperties
        }
      >
        <title>{PROFILE.name}</title>
        <defs>
          {/* Градиент задан в координатах имени: цвет линии зависит от места буквы, а не от вспышки */}
          {NAME_GRADIENTS.map((gradient) => (
            <linearGradient
              key={gradient.id}
              id={gradient.id}
              gradientUnits="userSpaceOnUse"
              x1={gradient.x1}
              x2={gradient.x2}
              y1="0"
              y2="0"
            >
              <stop className={s.stopStart} offset="0" />
              <stop className={s.stopMiddle} offset="0.5" />
              <stop className={s.stopEnd} offset="1" />
            </linearGradient>
          ))}
        </defs>
        {NAME_LINES.map(({ word, letters }, lineIndex) => {
          const y = NAME_BASELINE_Y + lineIndex * NAME_LINE_HEIGHT
          return (
            <g
              key={word}
              className={s.word}
              style={{ '--word-index': lineIndex } as CSSProperties}
              aria-hidden="true"
            >
              <text className={s.ghost} x="0" y={y}>
                {letters.map((letter) => (
                  <tspan key={letter.id} className={cx({ [s.tail]: letter.isTail })}>
                    {letter.char}
                  </tspan>
                ))}
              </text>
              <text className={s.trace} x="0" y={y}>
                {letters.map((letter) => (
                  <tspan
                    key={letter.id}
                    className={cx({ [s.active]: letter.index === activeLetter })}
                    onAnimationEnd={letter.index === activeLetter ? handleTraceEnd : undefined}
                  >
                    {letter.char}
                  </tspan>
                ))}
              </text>
            </g>
          )
        })}
      </svg>
      <p className={s.role}>{PROFILE.role}</p>
      <p className={s.tagline}>{UI_COPY.desktop.wallpaper.tagline}</p>
    </div>
  )
}
