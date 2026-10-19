import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import { useRef } from 'react'
import { ChevronDown, Minus, X } from 'lucide-react'

import { BREAKPOINT_MOBILE } from '@/shared/config/constants'
import type { AppId } from '@/shared/content/apps'
import { UI_COPY } from '@/shared/content/ui-copy'
import { useMediaQuery } from '@/shared/hooks/use-media-query'
import { cx } from '@/shared/lib/cx'
import { useWindowsStore } from '@/shared/lib/windows.store'

import s from './WindowFrame.module.css'

interface WindowFrameProps {
  appId: AppId
  title: string
  children: ReactNode
}

const MOBILE_QUERY = `(max-width: ${BREAKPOINT_MOBILE}px)`

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max)

interface DragState {
  pointerId: number
  startX: number
  startY: number
  originX: number
  originY: number
  x: number
  y: number
}

// Окно рабочего стола: перетаскивание за заголовок пишет позицию прямо в DOM (transform через CSS-переменные),
// в store она коммитится только на pointerup — частые pointermove не должны идти через state (раздел 5)
export const WindowFrame = ({ appId, title, children }: WindowFrameProps) => {
  const windowState = useWindowsStore((state) => state.windows[appId])
  const closeWindow = useWindowsStore((state) => state.closeWindow)
  const toggleMinimize = useWindowsStore((state) => state.toggleMinimize)
  const toggleShade = useWindowsStore((state) => state.toggleShade)
  const raiseWindow = useWindowsStore((state) => state.raiseWindow)
  const moveWindow = useWindowsStore((state) => state.moveWindow)
  const isMobile = useMediaQuery(MOBILE_QUERY)

  const frameRef = useRef<HTMLDivElement>(null)
  const titleBarRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<DragState | null>(null)

  if (!windowState || !windowState.open || windowState.minimized) return null

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    raiseWindow(appId)
    if (isMobile) return
    // Клик по кнопке в шапке не должен начинать драг — иначе setPointerCapture на titleBar
    // перехватывает последующий pointerup и клик по кнопке не долетает до её onClick
    if ((event.target as HTMLElement).closest('button')) return

    const titleBar = titleBarRef.current
    if (!titleBar) return

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: windowState.x,
      originY: windowState.y,
      x: windowState.x,
      y: windowState.y,
    }
    titleBar.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    const frame = frameRef.current
    if (!drag || !frame) return

    const maxX = Math.max(0, window.innerWidth - windowState.w)
    const maxY = Math.max(0, window.innerHeight - windowState.h)
    const nextX = clamp(drag.originX + (event.clientX - drag.startX), 0, maxX)
    const nextY = clamp(drag.originY + (event.clientY - drag.startY), 0, maxY)

    drag.x = nextX
    drag.y = nextY
    frame.style.setProperty('--window-x', `${nextX}px`)
    frame.style.setProperty('--window-y', `${nextY}px`)
  }

  const handlePointerUp = () => {
    const drag = dragRef.current
    const titleBar = titleBarRef.current
    if (!drag || !titleBar) return

    titleBar.releasePointerCapture(drag.pointerId)
    moveWindow(appId, drag.x, drag.y)
    dragRef.current = null
  }

  const frameStyle = {
    '--window-x': `${windowState.x}px`,
    '--window-y': `${windowState.y}px`,
    '--window-w': `${windowState.w}px`,
    '--window-h': `${windowState.h}px`,
    '--window-z': windowState.z,
  } as CSSProperties

  return (
    <div
      ref={frameRef}
      className={cx(s.frame, { [s.shaded]: windowState.shaded })}
      style={frameStyle}
    >
      <div
        ref={titleBarRef}
        className={s.titleBar}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <div className={s.controls}>
          <button
            type="button"
            className={cx(s.control, s.controlClose)}
            onClick={() => closeWindow(appId)}
            aria-label={UI_COPY.desktop.window.closeLabel}
          >
            <X className={s.controlIcon} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={cx(s.control, s.controlMinimize)}
            onClick={() => toggleMinimize(appId)}
            aria-label={UI_COPY.desktop.window.minimizeLabel}
          >
            <Minus className={s.controlIcon} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={cx(s.control, s.controlShade)}
            onClick={() => toggleShade(appId)}
            aria-label={UI_COPY.desktop.window.shadeLabel}
          >
            <ChevronDown className={s.controlIcon} aria-hidden="true" />
          </button>
        </div>
        <span className={s.title}>{title}</span>
      </div>
      {!windowState.shaded && <div className={s.body}>{children}</div>}
    </div>
  )
}
