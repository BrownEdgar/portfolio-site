// Брейкпоинт синхронизирован с @media (max-width: 768px) в CSS — JS не умеет читать переменные из медиа-условий
export const BREAKPOINT_MOBILE = 768

// Единый запрос для prefers-reduced-motion — используется и хуком, и императивными проверками вне React (flip.ts, CaseStudyOverlay)
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

// Раз в минуту, как указано в разделе 4.6 спеки
export const CLOCK_INTERVAL_MS = 60_000

// Порог срабатывания IntersectionObserver для reveal-анимации блоков кейса (раздел 4.10)
export const IN_VIEW_THRESHOLD = 0.2

// Доля видимости видео, после которой entities/video начинает автопроигрывание (раздел 4.10, раздел 5)
export const VIDEO_AUTOPLAY_THRESHOLD = 0.5

// Ключ localStorage для состояния окон рабочего стола (раздел 5)
export const WINDOWS_STORAGE_KEY = 'portfolio:windows'

// Размер и каскадное смещение новых окон по умолчанию — визуальные константы, подбираются глазами
export const WINDOW_DEFAULT_WIDTH = 420
export const WINDOW_DEFAULT_HEIGHT = 320

// Автораскладка новых окон: поле от краёв, шаг сетки поиска, зазор между окнами и запас снизу под док
export const WINDOW_PLACEMENT_MARGIN = 48
export const WINDOW_PLACEMENT_STEP = 24
export const WINDOW_PLACEMENT_GAP = 16
export const WINDOW_DOCK_RESERVE = 110
