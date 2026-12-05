import type { ImageBlock } from '@/shared/content/types'
import { cx } from '@/shared/lib/cx'

import s from './ImageBlockView.module.css'

interface ImageBlockViewProps {
  block: ImageBlock
}

export const ImageBlockView = ({ block }: ImageBlockViewProps) => (
  <img
    className={cx(s.image, { [s.bordered]: block.bordered })}
    src={block.src}
    alt={block.alt}
    width={block.width}
    height={block.height}
    loading="lazy"
    decoding="async"
  />
)
