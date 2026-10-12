import type { HeadingBlock } from '@/shared/content/types'
import { cx } from '@/shared/lib/cx'

import s from './HeadingBlockView.module.css'

interface HeadingBlockViewProps {
  block: HeadingBlock
}

const HEADING_TAG = { 1: 'h2', 2: 'h3' } as const

export const HeadingBlockView = ({ block }: HeadingBlockViewProps) => {
  const Tag = HEADING_TAG[block.level]
  return <Tag className={cx(s.heading, { [s.level2]: block.level === 2 })}>{block.text}</Tag>
}
