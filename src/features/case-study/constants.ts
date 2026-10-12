// Текущим считается кейс, чья секция пересекла эту долю высоты viewport (раздел 4.8)
export const ACTIVE_SECTION_THRESHOLD_RATIO = 1 / 3

// Шаги intersection ratio для синхронизации currentTime видео со скроллом секции (раздел 4.10)
export const SCROLL_VIDEO_INTERSECTION_STEPS = Array.from({ length: 21 }, (_, step) => step / 20)

// Блоки без reveal-эффекта: hero — цель FLIP, intro и spacer анимируют/не анимируют себя сами
export const BLOCK_TYPES_WITHOUT_REVEAL = ['hero', 'intro', 'spacer'] as const

// Запас сверх измеренной CSS-длительности для таймаута-страховки, если transitionend не придёт (раздел 4.9)
export const FLIP_SAFETY_TIMEOUT_MS = 100
