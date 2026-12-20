// Визуальные константы «резиновой» магнификации дока (раздел 5), подбираются глазами
export const DOCK_MAX_SCALE = 1.3
export const DOCK_INFLUENCE_RADIUS = 110

// Слово, которое нужно ввести в форме Contact для подтверждения отправки — лёгкий антиспам (раздел 5)
export const CONTACT_CONFIRM_WORD = 'send'

// Геометрия SVG-имени на обоях (в единицах viewBox): кегль, шаг строк и базовая линия первой строки
export const NAME_VIEWBOX_WIDTH = 1200
export const NAME_VIEWBOX_HEIGHT = 370
export const NAME_BASELINE_Y = 165
export const NAME_LINE_HEIGHT = 160

// id SVG-градиента, которым красится бегущая по буквам линия
export const NAME_TRACE_GRADIENT_ID = 'name-trace-gradient'

// Градиентная заливка последних букв имени («yan»): число букв, id градиента и его горизонтальный
// диапазон в единицах viewBox — подбирается глазами под положение этих букв
export const NAME_FILL_TAIL_LETTERS = 3
export const NAME_FILL_GRADIENT_ID = 'name-fill-gradient'
export const NAME_FILL_GRADIENT_X1 = 720
export const NAME_FILL_GRADIENT_X2 = 1120

// Линии ветра на заднем фоне: высота в % экрана, длина в px, длительность пролёта и сдвиг старта в секундах.
// Отрицательный сдвиг — чтобы при загрузке линии уже были в полёте, а не выстраивались у левого края
export const WIND_STREAKS = [
  { id: 'wind-1', top: 12, length: 420, duration: 11, delay: -3 },
  { id: 'wind-2', top: 24, length: 300, duration: 14, delay: -9 },
  { id: 'wind-3', top: 30, length: 240, duration: 9, delay: -4 },
  { id: 'wind-4', top: 38, length: 520, duration: 12, delay: -6 },
  { id: 'wind-5', top: 52, length: 360, duration: 16, delay: -1 },
  { id: 'wind-6', top: 63, length: 460, duration: 10, delay: -7 },
  { id: 'wind-7', top: 76, length: 320, duration: 13, delay: -11 },
] as const

// id градиента, которым красятся все линии ветра (прозрачные края, плотная середина)
export const WIND_GRADIENT_ID = 'wind-gradient'

// viewBox одной полосы ветра
export const WIND_STREAK_VIEWBOX = '0 0 420 24'
