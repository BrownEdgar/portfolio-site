import type { Media } from './types'

export const BOOK_PAGES: Media[] = Array.from({ length: 6 }, (_, index) => ({
  src: `/media/mock/book-page-${index + 1}.svg`,
  alt: `Mock book page ${index + 1}`,
  width: 800,
  height: 1040,
}))
