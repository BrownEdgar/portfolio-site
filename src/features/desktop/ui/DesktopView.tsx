import { APPS } from '@/shared/content/apps'
import { UI_COPY } from '@/shared/content/ui-copy'

import u from '@/shared/styles/utilities.module.css'

import { APP_VIEWS } from '../lib/app-registry'
import { Dock } from './Dock'
import s from './DesktopView.module.css'
import { Wallpaper } from './Wallpaper'
import { WindowFrame } from './WindowFrame'

const WINDOW_APPS = APPS.filter((app) => app.href === undefined)

// Рабочий стол: окна (их открывает док) + сам док внизу экрана
export const DesktopView = () => (
  <main className={s.view}>
    <h1 className={u.visuallyHidden}>{UI_COPY.desktop.heading}</h1>
    <Wallpaper />
    {WINDOW_APPS.map((app) => {
      const AppView = APP_VIEWS[app.id]
      if (!AppView) return null

      return (
        <WindowFrame key={app.id} appId={app.id} title={app.label}>
          <AppView />
        </WindowFrame>
      )
    })}
    <Dock />
  </main>
)
