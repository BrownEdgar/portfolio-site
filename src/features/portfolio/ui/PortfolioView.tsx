import type { ComponentType } from 'react'

import { UI_COPY } from '@/shared/content/ui-copy'
import u from '@/shared/styles/utilities.module.css'

import { useViewModeStore } from '../model/view-mode.store'
import type { ViewMode } from '../model/view-mode.store'
import { BottomBar } from './BottomBar'
import { IndexView } from './IndexView'
import s from './PortfolioView.module.css'
import { TunnelView } from './TunnelView'
import { ViewSwitcher } from './ViewSwitcher'

const VIEWS: Record<ViewMode, ComponentType> = {
  tunnel: TunnelView,
  index: IndexView,
}

// Вид Portfolio: тёмный фон со статичным градиентом + выбранная раскладка обложек, переключатель и нижняя панель
export const PortfolioView = () => {
  const View = VIEWS[useViewModeStore((state) => state.mode)]

  return (
    <main className={s.view}>
      <h1 className={u.visuallyHidden}>{UI_COPY.portfolio.heading}</h1>
      <View />
      <ViewSwitcher />
      <BottomBar />
    </main>
  )
}
