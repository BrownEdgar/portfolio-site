# Portfolio-app: спецификация и план реализации (v2)

Обновлено 12 октября 2026. Основа: разбор rubens.design + ваши решения + реальное состояние проекта `REPOs/portfolio`.
Файл лежит в корне проекта `REPOs/portfolio`; правила кода — в `CLAUDE.md` (там же, в корне).

---

## 0. Решения по вашим ответам

| Вопрос | Решение |
|---|---|
| WebGL-фон и `backdrop-filter` | **Убраны полностью.** Фон portfolio — статичный CSS-градиент, панели — полупрозрачный `rgba()` без размытия |
| Чат «Ask me» | **Убран** |
| Astro или React | **React.** Astro не «лучше», это сборщик статических сайтов. У вас уже создан проект на Vite + React 19, а окна, док, переходы и состояние — интерактивное приложение, где React удобнее. Astro и Next.js не нужны |
| shadcn или нативный CSS | **Нативный CSS** (CSS Modules + токены). shadcn/Radix хорош для форм, диалогов и дропдаунов, но здесь нужны 3D-стопка, FLIP-переход, док и перетаскиваемые окна: их он не даёт, зато тянет Tailwind и заставляет перебивать стили. Если понадобится доступный `Dialog` или `Tooltip`, можно точечно взять Radix-примитив |
| Светлая и тёмная тема | **Без переключателя.** Две поверхности: рабочий стол — светлый, `/work` — тёмный. Токены пишем так, чтобы dark/light добавить позже |
| Иконки | **Свои, не копии** (см. раздел 3). Пока placeholder'ы, потом замените вашими |
| Приоритет | **Раздел Portfolio** — первым. Поведение повторяем точно, визуальная кожа ваша |
| Материалы | **Mock сейчас**, реальные потом: подмена файлов и `src/shared/content/` без правок кода |

---

## 1. Что подтверждено про оригинал

Не React, не Next.js, не Tailwind, не HeroUI, не shadcn. Это Astro (по комментарию в коде) + Vite + ванильный JavaScript + Three.js, свои CSS-переменные, хостинг Cloudflare Pages, форма через Formspree. Контент в `.md` и YAML → `case-studies.json`. Для вас важно одно: механику можно собрать на React и нативном CSS без WebGL.

---

## 2. Ваш стек (по факту проекта)

| Что | Состояние |
|---|---|
| Vite 8 + `@vitejs/plugin-react` 6 | установлено |
| React 19.2 + **React Compiler** | установлено и включено |
| TypeScript ~6.0 (`erasableSyntaxOnly`, `verbatimModuleSyntax`) | установлено |
| oxlint | установлено (`npm run lint`) |
| `react-router` | добавить на шаге 0 |
| `zustand` | добавить на шаге 0 |
| `clsx` | добавить на шаге 0 |
| `lucide-react` | добавить на шаге 0 (placeholder-иконки) |
| Стили | нативный CSS, CSS Modules |
| Git | репозиторий не инициализирован |

Из-за React Compiler не пишем `useMemo`/`useCallback`/`memo` и не читаем `ref.current` в рендере.

---

## 3. Что не делаем

- WebGL/Three.js, `backdrop-filter`, чат, переключатель эпох/тем, ретро-темы, игры, ASCII/VHS-эффекты.
- **Иконки, тексты, изображения, видео и логотипы Рубенса.** Это его авторские работы. Копировать их в ваш сайт я не буду: он станет не вашим, а чужие работы окажутся в вашем портфолио. Вместо этого: иконки дока — Lucide-глифы на цветных плитках (placeholder), потом ваши собственные файлы в `public/icons/dock/`; тексты и картинки — mock, потом ваши.
- Пиксель-в-пиксель копию его визуального дизайна. **Воспроизводим поведение** (структура, последовательность, тайминги), а цвета, типографика, пропорции и оформление — ваши. Числа в разделе 4 — стартовые значения, их подбираете глазами.

---

## 4. Раздел Portfolio — спецификация поведения (главное)

### 4.1 Маршруты и слои

| URL | Что видно |
|---|---|
| `/` | рабочий стол |
| `/work` | вид Portfolio: стопка обложек |
| `/work/:slug` | вид Portfolio остаётся под ним, поверх — оверлей кейса, прокрутка на секцию `slug` |

Вид Portfolio и оверлей кейса — `position: fixed; inset: 0`, поэтому лежат слоями, а не заменяют друг друга. Это нужно для FLIP-перехода. Прямой заход на `/work/:slug` открывает оверлей без анимации. Кнопка «назад» браузера работает как закрытие. Ссылки внутри — обычные `<a href>`; клик перехватывается роутером, `Ctrl/Cmd+click` открывает новую вкладку.

### 4.2 Стопка обложек

- Фон вида — тёмный; поверх него статичный мягкий градиент (замена световым лучам).
- Стопка — колонка из N обложек (в mock — 5), закреплённая у нижнего края, по центру, ширина примерно `min(1000px, 92vw)`, соотношение обложки около 16:10, радиус около 20px.
- 3D: у контейнера `perspective` около `1000px`, `perspective-origin: 50% 80%`. Обложки идут сверху вниз с большим **отрицательным `margin-bottom`**, так что каждая закрывает нижнюю часть предыдущей и торчит только верхняя полоса. У каждой своя глубина `translateZ`: первая дальше всех (≈ −400px), последняя ближе всех (шаг ≈ 80px).
- Позиция и глубина задаются CSS-переменными `--base-tz`, `--delta-tz`, `--delta-ty`; `transform: translateZ(calc(…)) translateY(var(--delta-ty))`.
- **Hover на обложку** (чистый CSS через `:has()`): эта обложка выезжает вперёд (`--delta-tz` ≈ +80px), **все последующие** уезжают вниз и назад (`--delta-tz` ≈ +300px, `--delta-ty` ≈ +500px). Transition около 600ms, `cubic-bezier(0.4, 0, 0.2, 1)`.
- Каждая обложка — `<a href="/work/:slug">` с `<img>`; у `<a>` есть data-атрибуты (`project`, `company`, `type`, `year`) для meta-блока.
- Во время перехода в кейс стопка замораживается (hover-смещения сбрасываются, класс `covers-frozen`).

### 4.3 Meta-блок в левом поле

Закреплён слева сверху (около `top: 56px; left: 60px`), по умолчанию невидим. При наведении на обложку плавно появляется: год (мелко, приглушённо), название проекта (крупно), строка «компания · тип». При переходе курсора на другую обложку текст **кроссфейдится**: есть два слоя — основной и «призрак»; новый текст пишется в скрытый слой, затем слои меняются прозрачностью (≈450ms). Это убирает мерцание.

### 4.4 «Edge light» — свечение края карточки у курсора

У карточки есть внутренний `<span class="edgeLight">`. На `pointermove` в обработчике считаются две величины и пишутся в CSS-переменные карточки:

- `--edge-proximity` (0–100): насколько курсор близок к краю карточки (центр = 0, край = 100);
- `--cursor-angle` (deg): направление от центра карточки на курсор.

В CSS свечение — это `box-shadow` на псевдоэлементе, маскированный `mask-image: conic-gradient(from var(--cursor-angle) at center, black 5%, transparent 18%, transparent 82%, black 95%)`; `opacity` растёт от порога `--edge-sensitivity` (≈ 20) до 100. `mix-blend-mode: plus-lighter`. На `pointerleave` — `--edge-proximity: 0`. Цвет свечения — акцент проекта (`accent`). Тот же эффект используется на карточках `intro` в кейсе.

### 4.5 Кастомный курсор-точка (только `(hover: hover) and (pointer: fine)`)

Маленькая точка следует за указателем 1:1 (`translate3d`, без lerp, один `requestAnimationFrame` на кадр). Активна только на `/work` и `/work/*`. Состояния:

| Состояние | Когда | Вид |
|---|---|---|
| idle | обычное | точка |
| hover | над `a`, `button`, видео | точка растёт |
| pill | над обложкой / «↑ Desktop» / тизером «следующий кейс» | точка превращается в пилюлю с текстом из content («View project», «Back to desktop», «Scroll down») |

На touch-устройствах курсор не создаётся вообще.

### 4.6 Нижняя панель вида Portfolio

Фиксированная полоса высотой ≈ 38px: слева логотип-ссылка, по центру ссылка «↑ Desktop» (на `/`), справа соцсети, разделитель, дата и время (живые, обновление раз в минуту). Фон — сплошной полупрозрачный, **без blur**. На мобильных появляется кнопка-крестик «назад на рабочий стол».

### 4.7 Мобильная версия (≤ 768px)

Стопка превращается в **горизонтальный scroll-snap**: обложки стоят в ряд, активная определяется `IntersectionObserver` (корень — scroller, `rootMargin: 0 -45%`), ей ставится `is-active`, и по ней обновляется meta-блок (виден всегда). Hover-эффекты и курсор выключены.

### 4.8 Оверлей кейса

- Fixed, поверх всего, тёмный фон; внутри один вертикальный `scroller` (`overflow-y: auto`, `overscroll-behavior: contain`, `scroll-behavior: smooth`).
- **В scroller лежат ВСЕ кейсы подряд**, у каждого `<section data-slug>`. После каждого кейса — секция-**тизер**: «Next: <название>» + стрелка «Scroll down». Последний тизер — «конец», без стрелки. Клик по тизеру плавно прокручивает к следующему кейсу.
- Когда пользователь прокручивает, текущий кейс определяется по `scrollTop` (кейс, чья секция пересекла ≈ треть высоты экрана). При смене вызывается `history.replaceState` — **URL обновляется на `/work/<slug>` без новых записей в истории**. Обновление — через `requestAnimationFrame`.
- Кнопка закрытия — круглая, фиксирована справа сверху. Закрытие = переход на `/work` (обратный FLIP). `Esc` делает то же самое.
- Контентная колонка секции: центр, `max-width` ≈ 1100px, вертикальный gap ≈ 56px, внутренние отступы ≈ 96px сверху и 240px снизу.

### 4.9 FLIP-переход обложка ⇄ кейс

**Открытие** (десктоп, без `prefers-reduced-motion`):

1. Клик по обложке: роутер запоминает `<img>` обложки как источник (`transition.store`).
2. Измерить `getBoundingClientRect()` обложки и рассчитать целевой прямоугольник hero-блока кейса (по центру, ширина `min(1100, vw − 2·pad)`, 16:9).
3. Создать **клон `<img>`** в `document.body` (`position: fixed`) ровно поверх обложки; исходной обложке — `visibility: hidden`.
4. Остальные обложки: класс «scatter» — уезжают вниз (`translateY(600px)`) и гаснут, ≈ 400ms.
5. Анимировать клон к целевому прямоугольнику (`top/left/width/height/border-radius`, ≈ 500ms, `cubic-bezier(0.4, 0, 0.2, 1)`); дождаться `transitionend` с таймаутом-страховкой.
6. Показать оверлей кейса (его hero временно скрыт), на следующем кадре (двойной `rAF`) включить fade-in контента, через ≈ 320ms убрать клон и вернуть hero.
7. Скрыть вид Portfolio под оверлеем.

**Закрытие** — зеркально: клон от hero к обложке, остальные обложки возвращаются.

**Fallbacks:** `prefers-reduced-motion` или прямой заход → мгновенное переключение без клона. Мобильная версия — упрощённый вариант (клон + fade). Пока идёт переход, повторные клики блокируются (флаг), `pointer-events: none` на слоях.

### 4.10 Блоки кейса

Кейс — массив `Block[]`; каждый блок рендерится своим компонентом. Блоки ниже первого экрана появляются с лёгким reveal (opacity + translateY ≈ 16px, один раз, `IntersectionObserver`).

| `type` | Поля | Как выглядит |
|---|---|---|
| `hero` | `src`, `alt`, `width`, `height` | Широкая 16:9 картинка с большим радиусом и тенью. Это цель FLIP |
| `intro` | `summary`, `role`, `team[]`, `deliverables[]` | Две карточки рядом: слева «задача» и «роль» (заголовки-капсы + абзацы), справа список «team / deliverables». Карточки с edge light, фон — полупрозрачный, без blur. Появляются со сдвигом по задержке |
| `heading` | `text`, `level` (1 или 2) | Заголовок в узкой колонке (≈ 720px) |
| `text` | `text` (абзацы, `pre-line`) | Узкая колонка, комфортный размер и межстрочный |
| `image` | `src`, `alt`, `width`, `height` | Колонка до ≈ 1100px |
| `image-full` | + `variant`: `full` / `capped` / `natural` | На всю ширину окна; `capped` ограничен `maxWidth`; `natural` — по размеру файла |
| `image-grid` | `items[]` | Сетка нескольких изображений |
| `video` | `src?`, `poster`, `alt` | Видео в колонке. Автозапуск при входе во viewport, пауза при выходе, без звука, `playsInline` |
| `video-full` | то же | На всю ширину окна |
| `video-pair` | `items[2]` | Два видео в ряд (на мобильных в столбик) |
| `scroll-video` | `src?`, `poster` | Видео, которое проигрывается синхронно с прокруткой секции |
| `html` | `component` (ключ реестра) | Произвольная React-вставка из реестра, не сырой HTML |
| `spacer` | `size?` | Пустой отступ |

Между блоками действует шкала отступов: больше после медиа, меньше после заголовка (задаётся токенами).

---

## 5. Рабочий стол (второй приоритет)

Окна и док. Светлая поверхность, окна — сплошные или полупрозрачные **без размытия**, радиус ≈ 16px, мягкая тень.

**Окна:** About (текстовый редактор), Awards (таблица), Experience (список/вкладки), Gallery (просмотрщик изображений), Reel (видео), Book (PDF-листалка), Contact (форма). **Поведение:**

- перетаскивание за title bar (pointer events, запись в `transform`/`left,top` из обработчика);
- клик по окну поднимает его (`z-index` растёт);
- кнопки «свернуть» и «вниз к заголовку» (shade);
- состояние (открыто, позиция, размер, z) сохраняется в `localStorage` через `zustand/persist`; на мобильных не восстанавливается;
- на мобильных окна открываются на весь экран.

**Док:** ряд кнопок-иконок. При наведении иконка под курсором увеличивается (до ≈ 1.3×), соседи плавно раздвигаются: `transform: scale()` + равный `margin-inline`, так что высота дока постоянна, а ширина растёт. У иконки подпись и индикатор «приложение открыто». Иконки — ваши (пока Lucide на цветных плитках).

**Contact:** поля From (имя, email), Subject, Message; проверка «type `send`» как лёгкий антиспам; отправка на ваш endpoint (Formspree/Web3Forms), состояния sending / sent / error.

**Связь с Portfolio:** ссылка-плитка в доке (или окно) ведёт на `/work`; переход рабочий стол → Portfolio — простая смена слоя с короткой анимацией.

---

## 6. Контент-модель и mock

Всё лежит в `src/shared/content/` (типы + данные). Заменить mock на реальное = править эти файлы и класть медиа в `public/media/`.

```ts
interface Media { src: string; alt: string; width: number; height: number }

interface Project {
  slug: string
  title: string
  subtitle: string
  company: string
  type: string
  year: number
  order: number
  accent: string          // oklch/hex для edge light
  cover: Media
  blocks: Block[]         // discriminated union по `type`
}
```

Остальные файлы: `profile.ts` (about), `experience.ts`, `awards.ts` (год | награда | проект), `gallery.ts`, `collaborations.ts`, `showreel.ts`, `apps.ts` (окна дока: id, подпись, иконка), `socials.ts`, `projects/*.ts` (по файлу на кейс), `ui-copy.ts` (все остальные видимые строки).

**Mock:** 5 проектов (чтобы воспроизвести стопку), по 10–25 блоков каждый, всех 13 типов. Изображения — собственные SVG-плейсхолдеры (градиент + подпись «Mock cover 16:10»), генерируются скриптом `scripts/generate-mocks.mjs` в `public/media/mock/`. Видео в mock — без `src`: блок показывает poster со значком play. Тексты — нейтральный lorem на английском, а не чужие.

---

## 7. Структура проекта

```
portfolio/
├─ CLAUDE.md
├─ rubens-portfolio-analysis.md
├─ scripts/generate-mocks.mjs
├─ public/media/{mock,projects,gallery,reel,book}/   public/icons/dock/
└─ src/
   ├─ app/                 main.tsx, App.tsx, router, Shell (слои-виды)
   ├─ features/
   │  ├─ portfolio/
   │  │  ├─ ui/            CoverStack, MetaBlock, BottomBar, CursorDot, MobileScroller
   │  │  ├─ model/         хуки и типы фичи
   │  │  ├─ constants.ts
   │  │  └─ index.ts
   │  ├─ case-study/
   │  │  ├─ ui/            CaseStudyOverlay, CaseSection, NextTeaser, blocks/*
   │  │  ├─ lib/           flip.ts (геометрия и последовательность перехода)
   │  │  ├─ constants.ts
   │  │  └─ index.ts
   │  └─ desktop/
   │     ├─ ui/            DesktopView, WindowFrame, Dock, apps/* (about, awards, …)
   │     ├─ model/         хуки и типы фичи
   │     ├─ constants.ts
   │     └─ index.ts
   ├─ entities/            пусто
   └─ shared/
      ├─ ui/               Button, IconButton, Spinner (по необходимости)
      ├─ lib/              cx.ts, css-token.ts, edge-light.ts, transition.store.ts, windows.store.ts
      ├─ hooks/            use-clock.ts, use-media-query.ts, use-in-view.ts, use-reduced-motion.ts
      ├─ config/           constants.ts, routes.ts
      ├─ content/          types.ts + все данные
      └─ styles/           reset.css, tokens.css, fonts.css
```

Правила по папкам:

- Сегменты внутри фичи создаются, когда в них появляется первый файл; пустых папок нет.
- `constants.ts` — только значения, нужные JS (брейкпоинт, пороги, ключи `localStorage`). Тайминги и easing живут в `tokens.css`, JS читает их через `readCssToken()` из `shared/lib/css-token.ts`.
- Фичи не импортируют друг друга. Передача «обложка → кейс» идёт через `shared/lib/transition.store.ts`.

---

## 8. Оценка времени

Моя оценка, а не измерение. Допущения: работаю по шагам из раздела 9, вы проверяете каждый шаг в браузере, материалы — mock.

| Блок | Часы |
|---|---|
| Шаг 0–1: каркас, токены, роутер, контент-модель, mock-генератор | 4–6 |
| Шаг 2–4: стопка обложек, meta-блок, edge light, нижняя панель | 6–9 |
| Шаг 5: курсор-точка | 1–2 |
| Шаг 6–7: оверлей кейса, URL-синхронизация, тизеры, 13 блоков | 8–12 |
| Шаг 8: FLIP открытие/закрытие + fallbacks | 4–6 |
| Шаг 9: мобильная версия Portfolio | 3–4 |
| **Раздел Portfolio целиком** | **≈ 26–39 ч** |
| Шаг 10–12: рабочий стол (окна, док, 7 приложений, переход) | 11–18 |
| Шаг 13: a11y, производительность, README, деплой | 4–6 |
| **Итого** | **≈ 41–63 ч** |

По календарю: раздел Portfolio в рабочем виде — 2–4 дня; всё вместе — 5–8 рабочих дней с вашими правками. Больше всего времени уйдёт на подбор ощущения (тайминги FLIP, физика hover) и подготовку реальных кейсов.

---

## 9. ПРОМПТ ДЛЯ CLAUDE CODE: пошаговая реализация

Запускайте из корня `REPOs/portfolio`. Файл `CLAUDE.md` подхватывается автоматически. Промпт написан на английском (так точнее и дешевле по токенам); ответы Claude Code он просит давать по-русски. Давайте промпт целиком один раз, потом пишите «step N».

~~~text
You are implementing a portfolio site in this project (Vite + React 19 + TypeScript + native CSS).
Read CLAUDE.md, then in rubens-portfolio-analysis.md (written in Russian) read sections 0, 3, 4, 6
and 7 — they define everything below. Read the rest of that file only when a step needs it.
Reply to me in Russian.

WORKING RULES
- Do exactly one step at a time. After a step: run `npm run lint` and `npx tsc -b`, then give a
  short report (what was done; which files; what to check in the browser). Do not continue until
  I write "step N+1".
- Never use git add / git commit. Do not run npm run build or a dev server.
- Copy nothing from rubens.design: no code, texts, icons or images. We reproduce behavior only.
  The visual layer is our own.
- No WebGL, no backdrop-filter, no chat, no theme switcher.
- No magic numbers in components: JS-only values go to constants.ts, durations/easing go to
  tokens.css (see "Constants" in CLAUDE.md).
- All visible text comes from src/shared/content/. Code comments are in Russian, 1–3 lines.
- If a requirement is ambiguous or conflicts with CLAUDE.md, stop and ask.

STEP 0. Project setup
Do: (1) install react-router, zustand, clsx, lucide-react; (2) configure the `@/*` → `src/*`
alias in tsconfig.app.json and vite.config.ts; (3) remove the template App.css, the react/vite/hero
assets and the leftover code in App.tsx and index.css; (4) create the folder skeleton from
section 7 (only folders that get a file now); (5) shared/styles: reset.css, fonts.css (Satoshi,
loaded in index.html with preconnect), tokens.css (oklch colors, spacing, radii, durations,
easing cubic-bezier(0.4,0,0.2,1), z-index scale for the layers: desktop < portfolio < case-study <
cursor); (6) shared/lib/cx.ts and shared/lib/css-token.ts (`readCssToken` reads a CSS variable,
including durations in ms); (7) shared/config/constants.ts (breakpoint 768, localStorage keys) and
routes.ts; (8) update <title>/meta in index.html.
Done when: the page is empty but builds, lint and tsc are clean, the alias works.

STEP 1. Content model, mock data, router
Do: (1) shared/content/types.ts — Media, Project, Block (the 13 types from section 4.10);
(2) mock data: 5 projects, ui-copy, socials, apps; (3) scripts/generate-mocks.mjs that writes SVG
placeholders to public/media/mock/ (run it once); (4) router: `/`, `/work`, `/work/:slug`;
(5) app/Shell — three view layers (Desktop, Portfolio, CaseStudy) as fixed containers, stubs for
now, plus shared/lib/transition.store.ts.
Done when: navigating between the three URLs switches the stubs, a direct visit to /work/:slug
works, and no mock text comes from rubens.design.

STEP 2. Cover stack (Portfolio view, static + hover)
Do: features/portfolio — dark background with a static gradient; CoverStack of 5 covers in 3D
(section 4.2); hover via :has() that pushes the following covers away; an <a href> on every cover.
Done when: hovering lifts the cover, the rest move down and back, the animation is smooth (~600ms),
hover uses no JS logic, and there is no blur.

STEP 3. Meta block and bottom bar
Do: MetaBlock with a two-layer crossfade (section 4.3) and BottomBar (section 4.6): logo,
"↑ Desktop", socials, live date/time (shared/hooks/use-clock.ts).
Done when: the text doesn't flicker when the cover changes, the clock ticks, the link goes to `/`.

STEP 4. Edge light
Do: shared/lib/edge-light.ts (computes --edge-proximity and --cursor-angle in a handler, no state)
and the CSS glow with a conic-gradient mask (section 4.4) on the covers; color is project.accent.
Done when: the glow follows the cursor along the card edge and fades out on leave, and React does
not re-render on pointermove.

STEP 5. Cursor dot
Do: CursorDot (section 4.5): a dot that follows the pointer 1:1, states idle/hover/pill, labels
from content, only under hover:hover and pointer:fine, only on /work*.
Done when: there is no cursor on a touch device, and over a cover the dot becomes a "View project"
pill.

STEP 6. Case-study overlay: skeleton
Do: features/case-study — CaseStudyOverlay (fixed, one scroller holding all case studies in a row),
`data-slug` sections, NextTeaser between case studies, close button and Esc, URL sync through
history.replaceState on scroll (section 4.8), a direct visit scrolls to the right case study,
focus returns to the cover on close. Blocks are only hero and an intro stub for now.
Done when: scrolling changes the URL without adding history entries, clicking a teaser scrolls
smoothly, closing goes to /work.

STEP 7. Case-study blocks
Do: all 13 blocks (section 4.10) through the blockRenderers[block.type] table, scroll reveal
(shared/hooks/use-in-view.ts), intro cards with edge light (no blur), video that autoplays in the
viewport and pauses outside it, mock video without src showing a poster and a play icon, html
blocks through a component registry.
Done when: all 5 mock case studies scroll end to end, no block type crashes, and media causes no
layout shift.

STEP 8. FLIP transition
Do: features/case-study/lib/flip.ts (reads durations via readCssToken) wired into the overlay:
open and close following the sequence in section 4.9 (clone img, scatter the others, transitionend
+ safety timeout, double rAF, block repeated clicks). Fallback: prefers-reduced-motion and a
direct visit switch instantly.
Done when: the cover smoothly grows into the case-study hero and returns the same way, rapid double
clicks don't break the state, and with reduced-motion on there is no animation.

STEP 9. Mobile Portfolio
Do: the ≤768px branch (section 4.7): horizontal scroll-snap, IntersectionObserver for the active
cover, an always-visible meta block, a "back to desktop" close button, a simplified transition.
Done when: at 390px width the stack scrolls by swipe, and hover effects and the cursor are not
created.

STEP 10. Desktop: windows
Do: features/desktop — windows.store.ts (zustand/persist: open, minimized, shaded, x, y, w, h, z),
WindowFrame (drag by title bar, raise on click, minimize, shade, screen bounds); on mobile,
full-screen windows without state restore.
Done when: windows move, minimize and remember their position after a reload.

STEP 11. Desktop: dock
Do: Dock — buttons from content/apps.ts with lucide icons on colored tiles (placeholders), rubbery
magnification under the cursor (scale up to ~1.3 + neighbors' margin-inline, constant dock
height), labels, an open-window indicator, a "Portfolio" item → /work.
Done when: icons smoothly grow and push neighbors apart, and everything is keyboard-accessible.

STEP 12. Desktop: apps
Do: About, Awards (table), Experience, Gallery (viewer), Reel, Book (page-image flipper), Contact
(form with the "type send" check, sending/sent/error states, endpoint taken from the
VITE_CONTACT_ENDPOINT env variable). Data comes from content.
Done when: every window opens from the dock and works on mock data.

STEP 13. Finish
Do: an a11y pass (keyboard, focus, aria from content, contrast), reduced-motion everywhere, lazy
media loading, README (how to run, how to replace mock with real content, how to add a case study),
Cloudflare Pages deploy config (SPA fallback `public/_redirects`: `/* /index.html 200`).
Done when: lint and tsc are clean and the acceptance checklist from section 10 passes.
~~~

---

## 10. Что отдадите позже (замена mock)

- [ ] About: абзац, должность
- [ ] Опыт: компании, роли, годы, 1–3 пункта
- [ ] Награды: год | название | проект
- [ ] Коллаборации/клиенты: логотипы SVG
- [ ] Gallery: 12–20 изображений (webp, 1600–2400px по длинной стороне)
- [ ] Reel: файл mp4/webm (≤ 20–30 МБ) или ссылка
- [ ] Кейсы (≥ 3–5 для хорошей стопки): обложка 16:10, 3–10 изображений/видео, текст «задача / роль / результат», команда, список deliverables, акцентный цвет
- [ ] Книга/PDF: страницы PNG или сам PDF
- [ ] Иконки дока: 8 ваших собственных файлов (SVG/PNG) в `public/icons/dock/`
- [ ] Соцсети, email, endpoint формы
- [ ] Домен и аккаунт Cloudflare Pages

Видео достаточно отдать как есть: сожму и сделаю постеры.

**Чек-лист приёмки:** все URL открываются напрямую; hover-стопка плавная; FLIP туда и обратно; URL меняется при прокрутке кейсов; `Esc` закрывает кейс; мобильная ширина 390px; `prefers-reduced-motion`; фокус и клавиатура; нет `backdrop-filter`, WebGL и чата; `npm run lint` и `npx tsc -b` чистые.

---

## 11. Что не подтверждено

- Точные числовые значения оригинала не переносятся: все числа выше — стартовые, подбор по ощущению.
- Как устроен чат оригинала и его бэкенд — не нужно, чат убран.
- Включён ли в `tsconfig.app.json` режим `strict` по умолчанию в TypeScript 6.0, не проверял: в CLAUDE.md код предписано писать так, будто он включён.
