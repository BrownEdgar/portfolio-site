import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react'
import { useRef } from 'react'
import { Link } from 'react-router'

import { APPS } from '@/shared/content/apps'
import { cx } from '@/shared/lib/cx'
import { useAudioStore } from '@/shared/lib/audio.store'
import { useWindowsStore } from '@/shared/lib/windows.store'

import { DOCK_ICONS } from '../lib/icon-registry'
import { prepareDockMagnify, resetDockMagnify, updateDockMagnify } from '../lib/dock-magnify'
import s from './Dock.module.css'

// Док (раздел 5): ряд плиток-приложений с «резиновой» магнификацией под курсором; клик по приложению
// открывает окно в windows.store, у Portfolio есть href — это обычная ссылка на /work
export const Dock = () => {
  const windows = useWindowsStore((state) => state.windows)
  const openWindow = useWindowsStore((state) => state.openWindow)
  const isAudioPlaying = useAudioStore((state) => state.isPlaying)
  const toggleAudio = useAudioStore((state) => state.toggle)
  const itemsRef = useRef(new Map<string, HTMLLIElement>())
  const rafId = useRef<number | null>(null)

  const handlePointerEnter = () => {
    prepareDockMagnify(itemsRef.current)
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLUListElement>) => {
    const clientX = event.clientX
    if (rafId.current !== null) {
      cancelAnimationFrame(rafId.current)
    }
    rafId.current = requestAnimationFrame(() => {
      updateDockMagnify(itemsRef.current, clientX)
      rafId.current = null
    })
  }

  const handlePointerLeave = () => {
    if (rafId.current !== null) {
      cancelAnimationFrame(rafId.current)
      rafId.current = null
    }
    resetDockMagnify(itemsRef.current)
  }

  return (
    <nav className={s.dockNav} aria-label="Desktop dock">
      <ul
        className={s.dock}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {APPS.map((app) => {
          const Icon = DOCK_ICONS[app.icon]
          const isOpen = Boolean(windows[app.id]?.open)
          const tileStyle = { '--dock-tile-color': app.accent } as CSSProperties

          const content = (
            <>
              <span className={s.tile} style={tileStyle}>
                {app.iconSrc ? (
                  <img
                    src={app.iconSrc}
                    alt={app.label}
                    className={s.iconImg}
                    draggable={false}
                    width={58}
                    height={58}
                  />
                ) : (
                  Icon && <Icon className={s.icon} aria-hidden="true" />
                )}
              </span>
              <span className={s.label} aria-hidden="true">
                {app.label}
              </span>
            </>
          )

          return (
            <li
              key={app.id}
              ref={(element) => {
                if (!element) {
                  itemsRef.current.delete(app.id)
                  return
                }
                itemsRef.current.set(app.id, element)
              }}
              className={s.item}
            >
              {app.href ? (
                <Link className={s.button} to={app.href} aria-label={app.label}>
                  {content}
                  <span className={s.indicator} aria-hidden="true" />
                </Link>
              ) : (
                <button
                  type="button"
                  className={s.button}
                  onClick={() => openWindow(app.id)}
                  aria-label={app.label}
                >
                  {content}
                  <span
                    className={cx(s.indicator, { [s.indicatorActive]: isOpen })}
                    aria-hidden="true"
                  />
                </button>
              )}
            </li>
          )
        })}
      </ul>
      <button
        type="button"
        className={s.moreButton}
        onClick={toggleAudio}
        aria-label={isAudioPlaying ? 'Mute background music' : 'Play background music'}
        title={isAudioPlaying ? 'Mute music' : 'Play music'}
      >
        <span className={s.moreDots} aria-hidden="true">
          <span className={isAudioPlaying ? s.soundWave1 : s.moreDot} />
          <span className={isAudioPlaying ? s.soundWave2 : s.moreDot} />
          <span className={isAudioPlaying ? s.soundWave3 : s.moreDot} />
        </span>
      </button>
    </nav>
  )
}
