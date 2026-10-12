import { VideoPlayer } from '@/entities/video'
import type { VideoFullBlock } from '@/shared/content/types'

import s from './VideoFullBlockView.module.css'

interface VideoFullBlockViewProps {
  block: VideoFullBlock
}

export const VideoFullBlockView = ({ block }: VideoFullBlockViewProps) => (
  <VideoPlayer media={block} className={s.full} />
)
