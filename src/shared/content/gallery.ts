import type { Media } from './types'

export const GALLERY: Media[] = Array.from({ length: 6 }, (_, index) => ({
  src: `/media/mock/gallery-${index + 1}.svg`,
  alt: `Mock gallery image ${index + 1}`,
  width: 1000,
  height: 750,
}))
