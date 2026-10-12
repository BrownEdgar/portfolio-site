export type CursorState = 'idle' | 'hover' | 'pill'

export interface CursorInfo {
  state: CursorState
  label: string | null
}

export const IDLE_CURSOR_INFO: CursorInfo = { state: 'idle', label: null }

const HOVER_SELECTOR = 'a, button, video'

// Состояние курсора по DOM под указателем: data-cursor-label даёт пилюлю с текстом,
// иначе a/button/video — рост точки, иначе — обычная точка (раздел 4.5)
export const resolveCursorInfo = (target: EventTarget | null): CursorInfo => {
  if (!(target instanceof Element)) return IDLE_CURSOR_INFO

  const pillElement = target.closest<HTMLElement>('[data-cursor-label]')
  if (pillElement) {
    return { state: 'pill', label: pillElement.dataset.cursorLabel ?? null }
  }

  if (target.closest(HOVER_SELECTOR)) {
    return { state: 'hover', label: null }
  }

  return IDLE_CURSOR_INFO
}
