import type { ImageBlock } from '@/shared/content/types'

import s from './ImageBlockView.module.css'

interface ImageBlockViewProps {
  block: ImageBlock
}

export const ImageBlockView = ({ block }: ImageBlockViewProps) => (
  <img
    className={s.image}
    src={block.src}
    alt={block.alt}
    width={block.width}
    height={block.height}
    loading="lazy"
    decoding="async"
  />
)
