import type { ReactNode } from 'react'

import type { Block, Project } from '@/shared/content/types'

import { BLOCK_TYPES_WITHOUT_REVEAL } from '../../constants'
import { Reveal } from '../Reveal'
import { HeadingBlockView } from './HeadingBlockView'
import { HeroBlockView } from './HeroBlockView'
import { HtmlBlockView } from './HtmlBlockView'
import { ImageBlockView } from './ImageBlockView'
import { ImageFullBlockView } from './ImageFullBlockView'
import { ImageGridBlockView } from './ImageGridBlockView'
import { IntroBlockView } from './IntroBlockView'
import { MediaGridBlockView } from './MediaGridBlockView'
import { ScrollVideoBlockView } from './ScrollVideoBlockView'
import { SpacerBlockView } from './SpacerBlockView'
import { TextBlockView } from './TextBlockView'
import { VideoBlockView } from './VideoBlockView'
import { VideoFullBlockView } from './VideoFullBlockView'
import { VideoPairBlockView } from './VideoPairBlockView'

type BlockRendererMap = {
  [Type in Block['type']]?: (block: Extract<Block, { type: Type }>, project: Project) => ReactNode
}

const blockRenderers: BlockRendererMap = {
  hero: (block) => <HeroBlockView block={block} />,
  intro: (block, project) => <IntroBlockView block={block} accent={project.accent} />,
  heading: (block) => <HeadingBlockView block={block} />,
  text: (block) => <TextBlockView block={block} />,
  image: (block) => <ImageBlockView block={block} />,
  'image-full': (block) => <ImageFullBlockView block={block} />,
  'image-grid': (block) => <ImageGridBlockView block={block} />,
  video: (block) => <VideoBlockView block={block} />,
  'video-full': (block) => <VideoFullBlockView block={block} />,
  'video-pair': (block) => <VideoPairBlockView block={block} />,
  'media-grid': (block) => <MediaGridBlockView block={block} />,
  'scroll-video': (block) => <ScrollVideoBlockView block={block} />,
  html: (block) => <HtmlBlockView block={block} />,
  spacer: (block) => <SpacerBlockView block={block} />,
}

const BLOCK_TYPES_WITHOUT_REVEAL_SET: ReadonlySet<Block['type']> = new Set(
  BLOCK_TYPES_WITHOUT_REVEAL,
)

export const renderBlock = (block: Block, project: Project): ReactNode => {
  const renderer = blockRenderers[block.type] as
    ((value: Block, project: Project) => ReactNode) | undefined
  if (!renderer) return null

  const content = renderer(block, project)
  if (BLOCK_TYPES_WITHOUT_REVEAL_SET.has(block.type)) return content

  return <Reveal>{content}</Reveal>
}
