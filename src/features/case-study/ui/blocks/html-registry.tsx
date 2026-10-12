import type { ComponentType } from 'react'

import { StatGrid } from './StatGrid'
import { TeamQuote } from './TeamQuote'

// Реестр произвольных React-вставок для html-блоков — ключ приходит из content/projects, не сырой HTML (раздел 4.10)
export const HTML_COMPONENT_REGISTRY: Record<string, ComponentType> = {
  'team-quote': TeamQuote,
  'stat-grid': StatGrid,
}
