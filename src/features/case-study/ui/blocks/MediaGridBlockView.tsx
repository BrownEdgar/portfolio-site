import type { CSSProperties } from 'react'

import { VideoPlayer } from '@/entities/video'
import type { MediaGridBlock } from '@/shared/content/types'

import s from './MediaGridBlockView.module.css'

interface MediaGridBlockViewProps {
  block: MediaGridBlock
}

export const MediaGridBlockView = ({ block }: MediaGridBlockViewProps) => {
  // Пропорции зависят от данных блока, поэтому передаются CSS-переменной (как --edge-color у обложки)
  const gridStyle = block.ratio
    ? ({ '--media-ratio': `${block.ratio[0]} / ${block.ratio[1]}` } as CSSProperties)
    : undefined

  return (
    <div className={s.grid} style={gridStyle}>
      {block.items.map((item, index) => (
        <div key={index} className={s.frame}>
          {item.kind === 'video' ? (
            <VideoPlayer media={item} portrait />
          ) : (
            <img
              className={s.image}
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              loading="lazy"
              decoding="async"
            />
          )}
        </div>
      ))}
    </div>
  )
}
