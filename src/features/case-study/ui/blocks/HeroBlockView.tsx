import type { HeroBlock } from '@/shared/content/types'

import s from './HeroBlockView.module.css'

interface HeroBlockViewProps {
  block: HeroBlock
}

export const HeroBlockView = ({ block }: HeroBlockViewProps) => (
  <img
    className={s.hero}
    src={block.src}
    alt={block.alt}
    width={block.width}
    height={block.height}
    loading="eager"
    decoding="async"
  />
)
