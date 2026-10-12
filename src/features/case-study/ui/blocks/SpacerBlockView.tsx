import type { SpacerBlock } from '@/shared/content/types'
import { cx } from '@/shared/lib/cx'

import s from './SpacerBlockView.module.css'

interface SpacerBlockViewProps {
  block: SpacerBlock
}

const SIZE_CLASS_NAME: Record<NonNullable<SpacerBlock['size']>, string> = {
  sm: s.sm,
  md: s.md,
  lg: s.lg,
}

export const SpacerBlockView = ({ block }: SpacerBlockViewProps) => (
  <div className={cx(s.spacer, SIZE_CLASS_NAME[block.size ?? 'md'])} aria-hidden="true" />
)
