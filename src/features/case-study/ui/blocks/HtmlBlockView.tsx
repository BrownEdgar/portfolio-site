import type { HtmlBlock } from '@/shared/content/types'

import { HTML_COMPONENT_REGISTRY } from './html-registry'

interface HtmlBlockViewProps {
  block: HtmlBlock
}

export const HtmlBlockView = ({ block }: HtmlBlockViewProps) => {
  const Component = HTML_COMPONENT_REGISTRY[block.component]
  return Component ? <Component /> : null
}
