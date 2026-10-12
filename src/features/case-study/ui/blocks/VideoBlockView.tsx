import { VideoPlayer } from '@/entities/video'
import type { VideoBlock } from '@/shared/content/types'

import s from './VideoBlockView.module.css'

interface VideoBlockViewProps {
  block: VideoBlock
}

export const VideoBlockView = ({ block }: VideoBlockViewProps) => (
  <VideoPlayer media={block} className={s.column} />
)
