import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import { APPS } from '@/shared/content/apps'
import type { AppId } from '@/shared/content/apps'

import {
  WINDOW_CASCADE_BASE,
  WINDOW_CASCADE_STEP,
  WINDOW_DEFAULT_HEIGHT,
  WINDOW_DEFAULT_WIDTH,
  WINDOWS_STORAGE_KEY,
} from '@/shared/config/constants'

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

// Каскадное смещение новых окон по числу уже открытых — чтобы не открывались друг на друге (раздел 5)
const createDefaultWindow = (id: AppId, openCount: number, z: number): WindowState => {
  const app = APPS.find((candidate) => candidate.id === id)
  return {
    open: true,
    minimized: false,
    shaded: false,
    x: WINDOW_CASCADE_BASE + openCount * WINDOW_CASCADE_STEP,
    y: WINDOW_CASCADE_BASE + openCount * WINDOW_CASCADE_STEP,
    w: app?.width ?? WINDOW_DEFAULT_WIDTH,
    h: app?.height ?? WINDOW_DEFAULT_HEIGHT,
    z,
  }
}

// Состояние окон рабочего стола: открыто/свёрнуто/свёрнуто-к-заголовку, позиция, размер, z-индекс —
// сохраняется в localStorage через zustand/persist (раздел 5). На мобильных позиция не применяется,
// это решается на уровне WindowFrame через CSS, не здесь.
export const useWindowsStore = create<WindowsStoreState>()(
  persist(
    (set) => ({
      windows: {},
      zCounter: 0,

      openWindow: (id) =>
        set((state) => {
          const nextZ = state.zCounter + 1
          const existing = state.windows[id]
          if (existing) {
            return {
              zCounter: nextZ,
              windows: {
                ...state.windows,
                [id]: { ...existing, open: true, minimized: false, z: nextZ },
              },
            }
          }
          const openCount = Object.values(state.windows).filter((window) => window?.open).length
          return {
            zCounter: nextZ,
            windows: { ...state.windows, [id]: createDefaultWindow(id, openCount, nextZ) },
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
