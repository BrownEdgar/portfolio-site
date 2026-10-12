import { useState } from 'react'

import { UI_COPY } from '@/shared/content/ui-copy'
import type { Project } from '@/shared/content/types'

import { BottomBar } from './BottomBar'
import { CoverStack } from './CoverStack'
import { MetaBlock } from './MetaBlock'
import s from './PortfolioView.module.css'

// Вид Portfolio: тёмный фон со статичным градиентом + стопка обложек, meta-блок и нижняя панель
export const PortfolioView = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  return (
    <main className={s.view}>
      <h1 className={s.visuallyHidden}>{UI_COPY.portfolio.heading}</h1>
      <MetaBlock project={activeProject} />
      <CoverStack onHoverProject={setActiveProject} />
      <BottomBar />
    </main>
  )
}
