import { DOCK_INFLUENCE_RADIUS, DOCK_MAX_SCALE } from '../constants'

// «Резиновая» магнификация дока (раздел 5): кэшируем центры иконок на pointerenter,
// чтобы устранить layout thrashing (getBoundingClientRect на каждый pointermove)
let cachedCenters: Map<string, number> | null = null

export const prepareDockMagnify = (items: Map<string, HTMLElement>): void => {
  cachedCenters = new Map()
  items.forEach((item, id) => {
    const rect = item.getBoundingClientRect()
    cachedCenters!.set(id, rect.left + rect.width / 2)
  })
}

export const updateDockMagnify = (items: Map<string, HTMLElement>, pointerX: number): void => {
  if (!cachedCenters) {
    prepareDockMagnify(items)
  }

  items.forEach((item, id) => {
    const center = cachedCenters?.get(id) ?? 0
    const distance = Math.abs(pointerX - center)
    const falloff = Math.max(0, 1 - distance / DOCK_INFLUENCE_RADIUS)
    const scale = 1 + (DOCK_MAX_SCALE - 1) * falloff
    item.style.setProperty('--dock-scale', scale.toFixed(3))
  })
}

export const resetDockMagnify = (items: Map<string, HTMLElement>): void => {
  cachedCenters = null
  items.forEach((item) => item.style.removeProperty('--dock-scale'))
}
