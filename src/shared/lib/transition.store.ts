import { create } from 'zustand'

// Передаёт данные «обложка → кейс»: геометрию для FLIP (раздел 4.9) и элемент для возврата фокуса при закрытии
interface TransitionState {
  sourceSlug: string | null
  sourceRect: DOMRect | null
  sourceElement: HTMLElement | null
  setSource: (slug: string, rect: DOMRect, element: HTMLElement) => void
  clearSource: () => void
}

export const useTransitionStore = create<TransitionState>((set) => ({
  sourceSlug: null,
  sourceRect: null,
  sourceElement: null,
  setSource: (slug, rect, element) =>
    set({ sourceSlug: slug, sourceRect: rect, sourceElement: element }),
  clearSource: () => set({ sourceSlug: null, sourceRect: null, sourceElement: null }),
}))
