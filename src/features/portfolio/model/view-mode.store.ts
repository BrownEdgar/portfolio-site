import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import { VIEW_MODE_STORAGE_KEY } from '../constants'

export const VIEW_MODES = ['tunnel', 'index'] as const

export type ViewMode = (typeof VIEW_MODES)[number]

interface ViewModeState {
  mode: ViewMode
  setMode: (mode: ViewMode) => void
}

// Выбор раскладки переживает перезагрузку страницы
export const useViewModeStore = create<ViewModeState>()(
  persist(
    (set) => ({
      mode: 'tunnel',
      setMode: (mode) => set({ mode }),
    }),
    { name: VIEW_MODE_STORAGE_KEY },
  ),
)
