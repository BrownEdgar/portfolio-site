import { VideoPlayer } from '@/entities/video'
import { SHOWREEL } from '@/shared/content/showreel'
import { UI_COPY } from '@/shared/content/ui-copy'

import s from './ReelApp.module.css'

// Окно Reel — показывает showreel через общий VideoPlayer (без src в mock — poster + play)
export const ReelApp = () => (
  <div className={s.root}>
    <h2 className={s.heading}>{UI_COPY.desktop.apps.reel.heading}</h2>
    <VideoPlayer media={SHOWREEL} className={s.player} />
  </div>
)
