import { useEffect, useRef } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

import { useLocation } from 'react-router'

import { isCaseStudyPath } from '@/shared/config/routes'
import { useAudioStore } from '@/shared/lib/audio.store'
import { cx } from '@/shared/lib/cx'
import s from './BackgroundAudio.module.css'

const AUDIO_SRC = '/media/mock/Blue%20Door%20Silence.mp3'

export const BackgroundAudio = () => {
  const location = useLocation()
  const isCaseStudy = isCaseStudyPath(location.pathname)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const isPlaying = useAudioStore((state) => state.isPlaying)
  const toggle = useAudioStore((state) => state.toggle)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = 0.35
    audio.loop = true

    if (isPlaying) {
      if (!document.hidden) {
        const playPromise = audio.play()
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Браузеры блокируют автовоспроизведение до первого жеста пользователя
            const startOnGesture = () => {
              if (audioRef.current && useAudioStore.getState().isPlaying && !document.hidden) {
                audioRef.current.play().catch(() => {})
              }
              window.removeEventListener('pointerdown', startOnGesture)
              window.removeEventListener('keydown', startOnGesture)
            }

            window.addEventListener('pointerdown', startOnGesture, { once: true })
            window.addEventListener('keydown', startOnGesture, { once: true })
          })
        }
      }
    } else {
      audio.pause()
    }
  }, [isPlaying])

  // Остановка музыки при переходе на другую вкладку (visibilitychange) и возобновление при возврате
  useEffect(() => {
    const handleVisibilityChange = () => {
      const audio = audioRef.current
      if (!audio) return

      if (document.hidden) {
        audio.pause()
      } else if (useAudioStore.getState().isPlaying) {
        audio.play().catch(() => {})
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} preload="auto" />
      <button
        type="button"
        className={cx(s.audioToggle, { [s.caseStudyOffset]: isCaseStudy })}
        onClick={toggle}
        aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        <span className={s.soundWaves} aria-hidden="true">
          <span className={cx(s.bar, isPlaying ? s.barPlaying1 : s.barMuted)} />
          <span className={cx(s.bar, isPlaying ? s.barPlaying2 : s.barMuted)} />
          <span className={cx(s.bar, isPlaying ? s.barPlaying3 : s.barMuted)} />
          <span className={cx(s.bar, isPlaying ? s.barPlaying4 : s.barMuted)} />
        </span>
        {isPlaying ? (
          <Volume2 className={s.icon} aria-hidden="true" />
        ) : (
          <VolumeX className={s.icon} aria-hidden="true" />
        )}
        <span className={s.label}>{isPlaying ? 'Sound on' : 'Muted'}</span>
      </button>
    </>
  )
}
