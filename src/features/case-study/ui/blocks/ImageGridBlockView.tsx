import type { ImageGridBlock } from '@/shared/content/types'
import { cx } from '@/shared/lib/cx'

import s from './ImageGridBlockView.module.css'

interface ImageGridBlockViewProps {
  block: ImageGridBlock
}

export const ImageGridBlockView = ({ block }: ImageGridBlockViewProps) => (
  <div className={s.grid}>
    {block.items.map((item, index) => {
      const isPortrait = item.height > item.width
      return (
        <img
          key={index}
          className={cx(s.item, isPortrait ? s.portrait : s.landscape)}
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          loading="lazy"
          decoding="async"
        />
      )
    })}
  </div>
)

