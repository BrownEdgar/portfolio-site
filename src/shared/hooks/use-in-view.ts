import type { RefObject } from 'react'
import { useEffect, useRef, useState } from 'react'

import { IN_VIEW_THRESHOLD } from '@/shared/config/constants'

interface UseInViewResult<T extends Element> {
  ref: RefObject<T | null>
  isInView: boolean
}

// Один раз фиксирует попадание элемента в viewport — используется для reveal-анимации блоков кейса (раздел 4.10)
export const useInView = <T extends Element>(threshold = IN_VIEW_THRESHOLD): UseInViewResult<T> => {
  const ref = useRef<T>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || isInView) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      { threshold },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [isInView, threshold])

  return { ref, isInView }
}
