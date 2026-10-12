interface PointerPoint {
  clientX: number
  clientY: number
}

// Угол в системе atan2 (0 = восток, по часовой стрелке) переводим в систему conic-gradient (0 = север)
const toConicAngle = (radians: number): number => {
  const degrees = (radians * 180) / Math.PI
  return (degrees + 90 + 360) % 360
}

// Пишет --edge-proximity и --cursor-angle прямо в DOM из обработчика pointermove —
// без React state, чтобы частые события указателя не вызывали ре-рендер (раздел 4.4)
export const updateEdgeLight = (element: HTMLElement, point: PointerPoint): void => {
  const rect = element.getBoundingClientRect()
  const offsetX = point.clientX - (rect.left + rect.width / 2)
  const offsetY = point.clientY - (rect.top + rect.height / 2)

  const normalizedX = Math.abs(offsetX) / (rect.width / 2)
  const normalizedY = Math.abs(offsetY) / (rect.height / 2)
  const proximity = Math.min(100, Math.max(normalizedX, normalizedY) * 100)
  const angle = toConicAngle(Math.atan2(offsetY, offsetX))

  element.style.setProperty('--edge-proximity', proximity.toFixed(1))
  element.style.setProperty('--cursor-angle', `${angle.toFixed(1)}deg`)
}

export const resetEdgeLight = (element: HTMLElement): void => {
  element.style.setProperty('--edge-proximity', '0')
}
