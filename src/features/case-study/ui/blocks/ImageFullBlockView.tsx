import type { ImageFullBlock } from '@/shared/content/types'
import { cx } from '@/shared/lib/cx'

import s from './ImageFullBlockView.module.css'

interface ImageFullBlockViewProps {
  block: ImageFullBlock
}

const VARIANT_CLASS_NAME: Record<ImageFullBlock['variant'], string> = {
  full: s.full,
  capped: s.capped,
  natural: s.natural,
}

export const ImageFullBlockView = ({ block }: ImageFullBlockViewProps) => (
  <img
    className={cx(s.image, VARIANT_CLASS_NAME[block.variant], { [s.bordered]: block.bordered })}
    src={block.src}
    alt={block.alt}
    width={block.width}
    height={block.height}
    loading="lazy"
    decoding="async"
  />
)
