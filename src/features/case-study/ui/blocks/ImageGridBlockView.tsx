import type { ImageGridBlock } from '@/shared/content/types'

import s from './ImageGridBlockView.module.css'

interface ImageGridBlockViewProps {
  block: ImageGridBlock
}

export const ImageGridBlockView = ({ block }: ImageGridBlockViewProps) => (
  <div className={s.grid}>
    {block.items.map((item, index) => (
      <img
        key={index}
        className={s.item}
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        loading="lazy"
        decoding="async"
      />
    ))}
  </div>
)
