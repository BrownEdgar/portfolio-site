import type { CSSProperties } from 'react'
import { useEffect, useRef } from 'react'
import { Play } from 'lucide-react'

import { VIDEO_AUTOPLAY_THRESHOLD } from '@/shared/config/constants'
import type { VideoMedia } from '@/shared/content/types'
import { cx } from '@/shared/lib/cx'

import s from './VideoPlayer.module.css'

interface VideoPlayerProps {
  media: VideoMedia
  className?: string
  portrait?: boolean
}

// Автозапуск, когда видео входит во viewport, и пауза при выходе; без src — просто poster со значком play
// (используется и case-study-блоками, и Reel на рабочем столе, поэтому живёт в entities)
export const VideoPlayer = ({ media, className, portrait = false }: VideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: VIDEO_AUTOPLAY_THRESHOLD },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  // Пропорции рамки передаются CSS-переменной, значения зависят от данных (как --edge-color у обложки)
  const wrapperStyle =
    media.width && media.height
      ? ({ '--video-ratio': `${media.width} / ${media.height}` } as CSSProperties)
      : undefined

  if (!media.src) {
    return (
      <div className={className}>
        <div className={cx(s.wrapper, { [s.portrait]: portrait })} style={wrapperStyle}>
          <img
            className={s.poster}
            src={media.poster}
            alt={media.alt}
            loading="lazy"
            decoding="async"
          />
          <Play className={s.playIcon} aria-hidden="true" />
        </div>
      </div>
    )
  }

  return (
    <div className={className}>
      <div className={cx(s.wrapper, { [s.portrait]: portrait })} style={wrapperStyle}>
        <video
          ref={videoRef}
          className={s.video}
          src={media.src}
          poster={media.poster}
          aria-label={media.alt}
          muted
          loop
          playsInline
          preload="none"
        />
      </div>
    </div>
  )
}
