import type { HeroBlock } from '@/shared/content/types'
import { cx } from '@/shared/lib/cx'

import s from './HeroBlockView.module.css'

interface HeroBlockViewProps {
  block: HeroBlock
}

// data-hero — якорь для FLIP-перехода (раздел 4.9): по нему lib/flip.ts находит цель анимации
export const HeroBlockView = ({ block }: HeroBlockViewProps) => (
  <img
    className={cx(s.hero, { [s.bordered]: block.bordered })}
    data-hero=""
    src={block.src}
    alt={block.alt}
    width={block.width}
    height={block.height}
    loading="eager"
    decoding="async"
  />
)
