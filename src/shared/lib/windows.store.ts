import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import { APPS } from '@/shared/content/apps'
import type { AppId } from '@/shared/content/apps'

import {
  WINDOW_DEFAULT_HEIGHT,
  WINDOW_DEFAULT_WIDTH,
  WINDOWS_STORAGE_KEY,
} from '@/shared/config/constants'

import { findFreePosition, getTotalOverlap } from './window-placement'
import type { WindowRect } from './window-placement'

export interface WindowState {
  open: boolean
  minimized: boolean
  shaded: boolean
  x: number
  y: number
  w: number
  h: number
  z: number
}

interface WindowsStoreState {
  windows: Partial<Record<AppId, WindowState>>
  zCounter: number
  openWindow: (id: AppId) => void
  closeWindow: (id: AppId) => void
  toggleMinimize: (id: AppId) => void
  toggleShade: (id: AppId) => void
  raiseWindow: (id: AppId) => void
  moveWindow: (id: AppId, x: number, y: number) => void
}

const getDefaultSize = (id: AppId): Pick<WindowRect, 'w' | 'h'> => {
  const app = APPS.find((candidate) => candidate.id === id)
  return { w: app?.width ?? WINDOW_DEFAULT_WIDTH, h: app?.height ?? WINDOW_DEFAULT_HEIGHT }
}

// Рамки окон, которые сейчас видны на экране: закрытые и свёрнутые места не занимают
const getVisibleRects = (
  windows: Partial<Record<AppId, WindowState>>,
  exceptId: AppId,
): WindowRect[] =>
  Object.entries(windows).flatMap(([windowId, windowState]) =>
    windowState && windowId !== exceptId && windowState.open && !windowState.minimized
      ? [windowState]
      : [],
  )

// Состояние окон рабочего стола: открыто/свёрнуто/свёрнуто-к-заголовку, позиция, размер, z-индекс —
// сохраняется в localStorage через zustand/persist (раздел 5). На мобильных позиция не применяется,
// это решается на уровне WindowFrame через CSS, не здесь.
export const useWindowsStore = create<WindowsStoreState>()(
  persist(
    (set) => ({
      windows: {},
      zCounter: 0,

      // Новое окно ложится на свободное место. Закрытое окно возвращается туда, где его оставил
      // пользователь, если место не занято, иначе тоже ищет свободное. Видимое окно не двигаем
      openWindow: (id) =>
        set((state) => {
          const nextZ = state.zCounter + 1
          const existing = state.windows[id]
          if (existing?.open) {
            return {
              zCounter: nextZ,
              windows: {
                ...state.windows,
                [id]: { ...existing, minimized: false, z: nextZ },
              },
            }
          }

          const size = existing ? { w: existing.w, h: existing.h } : getDefaultSize(id)
          const occupied = getVisibleRects(state.windows, id)
          const viewport = { width: window.innerWidth, height: window.innerHeight }
          const keepsOldSpot = existing && getTotalOverlap({ ...existing }, occupied) === 0
          const position = keepsOldSpot
            ? { x: existing.x, y: existing.y }
            : findFreePosition(size, occupied, viewport)

          return {
            zCounter: nextZ,
            windows: {
              ...state.windows,
              [id]: {
                shaded: false,
                ...existing,
                ...size,
                ...position,
                open: true,
                minimized: false,
                z: nextZ,
              },
            },
          }
        }),

      closeWindow: (id) =>
        set((state) => {
          const existing = state.windows[id]
          if (!existing) return state
          return { windows: { ...state.windows, [id]: { ...existing, open: false } } }
        }),

      toggleMinimize: (id) =>
        set((state) => {
          const existing = state.windows[id]
          if (!existing) return state
          return {
            windows: { ...state.windows, [id]: { ...existing, minimized: !existing.minimized } },
          }
        }),

      toggleShade: (id) =>
        set((state) => {
          const existing = state.windows[id]
          if (!existing) return state
          return { windows: { ...state.windows, [id]: { ...existing, shaded: !existing.shaded } } }
        }),

      raiseWindow: (id) =>
        set((state) => {
          const existing = state.windows[id]
          if (!existing) return state
          const nextZ = state.zCounter + 1
          return { zCounter: nextZ, windows: { ...state.windows, [id]: { ...existing, z: nextZ } } }
        }),

      moveWindow: (id, x, y) =>
        set((state) => {
          const existing = state.windows[id]
          if (!existing) return state
          return { windows: { ...state.windows, [id]: { ...existing, x, y } } }
        }),
    }),
    {
      name: WINDOWS_STORAGE_KEY,
      // Версия поднята во второй раз — у окон появились собственные размеры по умолчанию (apps.ts),
      // старые закэшированные w/h сбрасываются вместе с остальным состоянием
      version: 2,
    },
  ),
)
