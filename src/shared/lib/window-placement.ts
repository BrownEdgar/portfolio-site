import {
  WINDOW_DOCK_RESERVE,
  WINDOW_PLACEMENT_GAP,
  WINDOW_PLACEMENT_MARGIN,
  WINDOW_PLACEMENT_STEP,
} from '@/shared/config/constants'

export interface WindowRect {
  x: number
  y: number
  w: number
  h: number
}

interface Point {
  x: number
  y: number
}

const getOverlapArea = (a: WindowRect, b: WindowRect): number => {
  const width = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)
  const height = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y)
  return width > 0 && height > 0 ? width * height : 0
}

// Зазор между окнами учитывается расширением занятых прямоугольников, а не самого кандидата
const inflate = (rect: WindowRect): WindowRect => ({
  x: rect.x - WINDOW_PLACEMENT_GAP,
  y: rect.y - WINDOW_PLACEMENT_GAP,
  w: rect.w + WINDOW_PLACEMENT_GAP * 2,
  h: rect.h + WINDOW_PLACEMENT_GAP * 2,
})

export const getTotalOverlap = (candidate: WindowRect, occupied: WindowRect[]): number =>
  occupied.reduce((sum, rect) => sum + getOverlapArea(candidate, inflate(rect)), 0)

// Ищет первое свободное место сканом сетки слева направо и сверху вниз; если места нет совсем,
// берёт позицию с наименьшим перекрытием — окна всё равно откроются, но лягут как можно мягче
export const findFreePosition = (
  size: Pick<WindowRect, 'w' | 'h'>,
  occupied: WindowRect[],
  viewport: { width: number; height: number },
): Point => {
  const maxX = Math.max(WINDOW_PLACEMENT_MARGIN, viewport.width - size.w - WINDOW_PLACEMENT_MARGIN)
  const maxY = Math.max(WINDOW_PLACEMENT_MARGIN, viewport.height - size.h - WINDOW_DOCK_RESERVE)

  let best: Point = { x: WINDOW_PLACEMENT_MARGIN, y: WINDOW_PLACEMENT_MARGIN }
  let bestOverlap = Infinity

  for (let y = WINDOW_PLACEMENT_MARGIN; y <= maxY; y += WINDOW_PLACEMENT_STEP) {
    for (let x = WINDOW_PLACEMENT_MARGIN; x <= maxX; x += WINDOW_PLACEMENT_STEP) {
      const overlap = getTotalOverlap({ x, y, ...size }, occupied)
      if (overlap === 0) return { x, y }
      if (overlap < bestOverlap) {
        bestOverlap = overlap
        best = { x, y }
      }
    }
  }
  return best
}
