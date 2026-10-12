// Читает значение CSS-переменной токена, заданного в tokens.css, с живого элемента
export const readCssToken = (name: string, element: Element = document.documentElement): string =>
  getComputedStyle(element).getPropertyValue(name).trim()

// Длительности в tokens.css заданы в ms/s — переводим в число миллисекунд для setTimeout/rAF-логики
export const readCssDuration = (name: string, element?: Element): number => {
  const value = readCssToken(name, element)
  if (value.endsWith('ms')) return Number.parseFloat(value)
  if (value.endsWith('s')) return Number.parseFloat(value) * 1000
  return Number.parseFloat(value)
}
