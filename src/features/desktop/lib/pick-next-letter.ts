// Случайная буква для следующей вспышки, но не та же самая подряд
export const pickNextLetter = (current: number, total: number): number => {
  if (total < 2) return current
  const next = Math.floor(Math.random() * (total - 1))
  return next >= current ? next + 1 : next
}
