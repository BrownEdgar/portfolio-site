import { Layers, List } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { UI_COPY } from '@/shared/content/ui-copy'
import { cx } from '@/shared/lib/cx'
import u from '@/shared/styles/utilities.module.css'

import { VIEW_MODES, useViewModeStore } from '../model/view-mode.store'
import type { ViewMode } from '../model/view-mode.store'
import s from './ViewSwitcher.module.css'

interface ViewOption {
  label: string
  Icon: LucideIcon
}

const VIEW_OPTIONS: Record<ViewMode, ViewOption> = {
  tunnel: { label: UI_COPY.portfolio.viewSwitcher.tunnel, Icon: Layers },
  index: { label: UI_COPY.portfolio.viewSwitcher.index, Icon: List },
}

// Переключатель раскладки страницы /work; выбор запоминается в localStorage
export const ViewSwitcher = () => {
  const mode = useViewModeStore((state) => state.mode)
  const setMode = useViewModeStore((state) => state.setMode)

  return (
    <fieldset className={s.switcher}>
      <legend className={u.visuallyHidden}>{UI_COPY.portfolio.viewSwitcher.label}</legend>
      {VIEW_MODES.map((option) => {
        const { label, Icon } = VIEW_OPTIONS[option]
        return (
          <button
            key={option}
            type="button"
            className={cx(s.option, { [s.active]: option === mode })}
            aria-pressed={option === mode}
            onClick={() => setMode(option)}
          >
            <Icon className={s.icon} aria-hidden="true" />
            <span className={s.label}>{label}</span>
          </button>
        )
      })}
    </fieldset>
  )
}
