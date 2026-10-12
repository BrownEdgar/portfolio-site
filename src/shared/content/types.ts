export interface Media {
  src: string
  alt: string
  width: number
  height: number
}

interface BlockBase<Type extends string> {
  type: Type
}

export interface HeroBlock extends BlockBase<'hero'>, Media {}

export interface IntroBlock extends BlockBase<'intro'> {
  summary: string
  role: string
  team: string[]
  deliverables: string[]
}

export interface HeadingBlock extends BlockBase<'heading'> {
  text: string
  level: 1 | 2
}

export interface TextBlock extends BlockBase<'text'> {
  text: string
}

export interface ImageBlock extends BlockBase<'image'>, Media {}

export type ImageFullVariant = 'full' | 'capped' | 'natural'

export interface ImageFullBlock extends BlockBase<'image-full'>, Media {
  variant: ImageFullVariant
}

export interface ImageGridBlock extends BlockBase<'image-grid'> {
  items: Media[]
}

export interface VideoMedia {
  src?: string
  poster: string
  alt: string
}

export interface VideoBlock extends BlockBase<'video'>, VideoMedia {}

export interface VideoFullBlock extends BlockBase<'video-full'>, VideoMedia {}

export interface VideoPairBlock extends BlockBase<'video-pair'> {
  items: [VideoMedia, VideoMedia]
}

export interface ScrollVideoBlock extends BlockBase<'scroll-video'> {
  src?: string
  poster: string
}

export interface HtmlBlock extends BlockBase<'html'> {
  component: string
}

export type SpacerSize = 'sm' | 'md' | 'lg'

export interface SpacerBlock extends BlockBase<'spacer'> {
  size?: SpacerSize
}

export type Block =
  | HeroBlock
  | IntroBlock
  | HeadingBlock
  | TextBlock
  | ImageBlock
  | ImageFullBlock
  | ImageGridBlock
  | VideoBlock
  | VideoFullBlock
  | VideoPairBlock
  | ScrollVideoBlock
  | HtmlBlock
  | SpacerBlock

export interface Project {
  slug: string
  title: string
  subtitle: string
  company: string
  type: string
  year: number
  order: number
  accent: string
  cover: Media
  blocks: Block[]
}
