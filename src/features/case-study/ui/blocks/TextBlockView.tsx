import type { TextBlock } from '@/shared/content/types'

import s from './TextBlockView.module.css'

interface TextBlockViewProps {
  block: TextBlock
}

export const TextBlockView = ({ block }: TextBlockViewProps) => (
  <p className={s.text}>{block.text}</p>
)
