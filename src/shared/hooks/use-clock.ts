import { useEffect, useState } from 'react'

import { CLOCK_INTERVAL_MS } from '@/shared/config/constants'

// Живые дата/время для BottomBar — обновление раз в минуту через таймер
export const useClock = (): Date => {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), CLOCK_INTERVAL_MS)
    return () => clearInterval(id)
  }, [])

  return now
}
