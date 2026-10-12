import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'

import { ROUTES } from '@/shared/config/routes'
import { useMediaQuery } from '@/shared/hooks/use-media-query'
import type { CursorInfo } from '@/shared/lib/cursor'
import { IDLE_CURSOR_INFO, resolveCursorInfo } from '@/shared/lib/cursor'
import { cx } from '@/shared/lib/cx'

import s from './CursorDot.module.css'

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'

const isWorkRoute = (pathname: string): boolean =>
  pathname === ROUTES.work || pathname.startsWith(`${ROUTES.work}/`)

// Кастомный курсор-точка (раздел 4.5): только на тонком указателе и только на /work*,
// на тач-устройствах компонент не монтируется вообще
export const CursorDot = () => {
  const location = useLocation()
  const supportsFinePointer = useMediaQuery(FINE_POINTER_QUERY)
  const shouldTrack = supportsFinePointer && isWorkRoute(location.pathname)

  const dotRef = useRef<HTMLDivElement>(null)
  const lastInfoRef = useRef<CursorInfo>(IDLE_CURSOR_INFO)
  const [info, setInfo] = useState<CursorInfo>(IDLE_CURSOR_INFO)

  useEffect(() => {
    if (!shouldTrack) return

    // Позиция пишется в DOM раз за кадр через rAF, без lerp — точное положение курсора
    const position = { x: -9999, y: -9999 }
    let frame = 0

    const tick = () => {
      const dot = dotRef.current
      if (dot) {
        dot.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`
      }
      frame = requestAnimationFrame(tick)
    }

    const handlePointerMove = (event: PointerEvent) => {
      position.x = event.clientX
      position.y = event.clientY

      const nextInfo = resolveCursorInfo(event.target)
      const prevInfo = lastInfoRef.current
      if (nextInfo.state !== prevInfo.state || nextInfo.label !== prevInfo.label) {
        lastInfoRef.current = nextInfo
        setInfo(nextInfo)
      }
    }

    window.addEventListener('pointermove', handlePointerMove)
    frame = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      cancelAnimationFrame(frame)
    }
  }, [shouldTrack])

  if (!shouldTrack) return null

  return (
    <div
      ref={dotRef}
      className={cx(s.dot, { [s.hover]: info.state === 'hover', [s.pill]: info.state === 'pill' })}
      aria-hidden="true"
    >
      {info.state === 'pill' && info.label}
    </div>
  )
}
