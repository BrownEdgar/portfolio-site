import type { HeroBlock } from '@/shared/content/types'

import s from './HeroBlockView.module.css'

interface HeroBlockViewProps {
  block: HeroBlock
}

// data-hero — якорь для FLIP-перехода (раздел 4.9): по нему lib/flip.ts находит цель анимации
export const HeroBlockView = ({ block }: HeroBlockViewProps) => (
  <img
    className={s.hero}
    data-hero=""
    src={block.src}
    alt={block.alt}
    width={block.width}
    height={block.height}
    loading="eager"
    decoding="async"
  />
)
