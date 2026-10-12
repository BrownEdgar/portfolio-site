import { useEffect, useRef } from 'react'
import { Play } from 'lucide-react'

import type { ScrollVideoBlock } from '@/shared/content/types'
import { useReducedMotion } from '@/shared/hooks/use-reduced-motion'

import { SCROLL_VIDEO_INTERSECTION_STEPS } from '../../constants'
import s from './ScrollVideoBlockView.module.css'

interface ScrollVideoBlockViewProps {
  block: ScrollVideoBlock
}

// Доля пересечения секции с viewport ведёт currentTime видео — проигрывание синхронно со скроллом (раздел 4.10).
// Это разновидность parallax, поэтому при prefers-reduced-motion скрабинг не подключается — видео остаётся на первом кадре
export const ScrollVideoBlockView = ({ block }: ScrollVideoBlockViewProps) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const video = videoRef.current
    if (!video || !block.src || prefersReducedMotion) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!Number.isFinite(video.duration)) return
        video.currentTime = entry.intersectionRatio * video.duration
      },
      { threshold: SCROLL_VIDEO_INTERSECTION_STEPS },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [block.src, prefersReducedMotion])

  if (!block.src) {
    return (
      <div className={s.wrapper} aria-hidden="true">
        <img className={s.poster} src={block.poster} alt="" loading="lazy" decoding="async" />
        <Play className={s.playIcon} aria-hidden="true" />
      </div>
    )
  }

  return (
    <div className={s.wrapper} aria-hidden="true">
      <video
        ref={videoRef}
        className={s.video}
        src={block.src}
        poster={block.poster}
        muted
        playsInline
        preload="none"
      />
    </div>
  )
}
