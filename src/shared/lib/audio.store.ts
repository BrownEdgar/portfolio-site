import { create } from 'zustand'

interface AudioStoreState {
  isPlaying: boolean
  toggle: () => void
  setPlaying: (playing: boolean) => void
}

export const useAudioStore = create<AudioStoreState>((set) => ({
  isPlaying: true,
  toggle: () => set((state) => ({ isPlaying: !state.isPlaying })),
  setPlaying: (playing: boolean) => set({ isPlaying: playing }),
}))
