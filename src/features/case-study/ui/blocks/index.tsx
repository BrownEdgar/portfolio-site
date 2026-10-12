import type { ReactNode } from 'react'

import type { Block } from '@/shared/content/types'

import { HeroBlockView } from './HeroBlockView'
import { IntroBlockView } from './IntroBlockView'

type BlockRendererMap = {
  [Type in Block['type']]?: (block: Extract<Block, { type: Type }>) => ReactNode
}

// Остальные 11 типов блоков регистрируются здесь в шаге 7
const blockRenderers: BlockRendererMap = {
  hero: (block) => <HeroBlockView block={block} />,
  intro: (block) => <IntroBlockView block={block} />,
}

export const renderBlock = (block: Block): ReactNode => {
  const renderer = blockRenderers[block.type] as ((value: Block) => ReactNode) | undefined
  return renderer ? renderer(block) : null
}
