import { VideoPlayer } from '@/entities/video'
import type { VideoPairBlock } from '@/shared/content/types'

import s from './VideoPairBlockView.module.css'

interface VideoPairBlockViewProps {
  block: VideoPairBlock
}

export const VideoPairBlockView = ({ block }: VideoPairBlockViewProps) => (
  <div className={s.pair}>
    {block.items.map((media, index) => (
      <VideoPlayer key={index} media={media} className={s.item} />
    ))}
  </div>
)
