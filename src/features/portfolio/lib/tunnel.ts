import { REDUCED_MOTION_QUERY } from '@/shared/config/constants'

// Положение карточки по центру тоннеля как доля общего хода скролла. Окно каждой карточки
// (кроме первой) — 3 шага, центр на полутора; первая стартует уже по центру, чтобы экран не был пуст
export const getTunnelProgress = (index: number, count: number): number =>
  index === 0 ? 0 : (index + 0.5) / (count + 1)

// Тоннель анимируется только там, где есть scroll-driven animations и не включено уменьшение движения;
// иначе CSS отдаёт обычную вертикальную ленту, и ничего прокручивать вручную не нужно
export const isTunnelAnimated = (): boolean =>
  CSS.supports('animation-timeline', 'scroll()') && !window.matchMedia(REDUCED_MOTION_QUERY).matches
