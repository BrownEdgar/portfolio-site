# Project: portfolio — Vite + React 19 + TypeScript + native CSS

Personal portfolio site: the **Portfolio** section (`/work`, `/work/:slug`) and a "desktop" view
(`/`). Static SPA, no backend, no SSR. Content is mock for now — real materials get swapped in
later by replacing files, without code changes.

## Communication

- **Reply to the user in Russian.** Code, identifiers and error messages stay in English.
- Code comments are written in Russian (see "Code comments" below).

## Tech Stack (as installed, see `package.json`)

- **Build**: Vite 8 + `@vitejs/plugin-react` 6, package manager — npm
- **UI**: React 19.2 with the **React Compiler enabled** (`babel-plugin-react-compiler` via
  `@rolldown/plugin-babel` in `vite.config.ts`)
- **Language**: TypeScript ~6.0. `tsconfig.app.json` has no explicit `strict` — write code as if it
  were on (no implicit `any`, handle `null`/`undefined`)
- **Lint**: oxlint (`npm run lint`). ESLint and Prettier are not configured
- **Styling**: native CSS — CSS Modules (`*.module.css`) + global tokens. No Tailwind, shadcn,
  HeroUI or CSS-in-JS
- **Install only when a step actually needs it**: `react-router` (routing), `zustand` (window and
  transition state), `clsx` (conditional classes), `lucide-react` (icons)
- **Deploy**: Cloudflare Pages (SPA fallback to `index.html`)

Currently only `react` and `react-dom` are installed.

### Out of scope — do not add

WebGL/Three.js, any animated canvas background, `backdrop-filter` and glass blur, chat widget,
theme/"era" switcher, i18n. Translucency is a semi-transparent `rgba()`/`oklch()` background only.

---

## Priorities

1. **Portfolio section** — first. Behavior is reproduced exactly (cover stack, transition into a
   case study, scrollable case study made of blocks).
2. The "desktop" view (windows, dock) — second.

The detailed behavior spec and the step-by-step plan are in `rubens-portfolio-analysis.md`
(written in Russian). Read only the section you need, not the whole file.

---

## Copyright — hard rule

rubens.design is a reference for **mechanics only**. Never copy its code, texts, images, videos,
icons, logos or names. The visual layer (colors, fonts, icons, copy) is our own. If a placeholder
is needed, generate an original one.

---

## React 19 / Compiler / code simplicity

- **Never use `useMemo`, `useCallback` or `memo`.** The compiler memoizes on its own. The only
  exception is a concrete technical reason, explained in a comment.
- Components are pure: don't mutate props/state, don't read or write `ref.current` during render —
  only in handlers and effects.
- Frequent updates (drag, `pointermove`) must not go through state: write to the DOM from the
  handler (`element.style.setProperty('--x', …)`) or via `transform` on a ref.
- `useEffect` only for subscriptions and browser APIs (observer, listener, timer). Not for derived
  values.
- Don't write boilerplate: unnecessary wrappers, hooks, types, files. First check whether the task
  can be solved more simply with the existing architecture.

---

## Architecture: Feature-Sliced Design (lite)

Strict import direction — a layer may import only from layers below it:

```
src/app        ← entry point, router, shell with view layers, global styles import
src/features   ← portfolio/, case-study/, desktop/ — isolated user-facing features
src/entities   ← domain models with UI (empty for now; only if ≥2 features need the same UI)
src/shared     ← ui/, lib/, hooks/, config/, content/, styles/
```

- There is no `widgets` or `processes` layer.
- **Cross-feature imports are forbidden.** Shared logic goes to `shared`. The "cover → case study"
  handoff for the FLIP transition goes through `src/shared/lib/transition.store.ts`.
- Each feature exposes its public API through `index.ts` at the feature root; import only from it
  from outside.
- `src/app` stays thin: it wires up routes and delegates to features.

### Feature internals

```
src/features/<feature>/
├─ ui/            ← components and their `*.module.css`
├─ model/         ← types, stores and hooks owned by this feature only
├─ lib/           ← pure functions without React (calculations, FLIP geometry)
├─ constants.ts   ← feature constants
└─ index.ts       ← public API
```

Create a segment only when its first file appears — no empty folders.

### Key Paths

- `src/shared/ui/` — base primitives; look here first before creating a new one
- `src/shared/content/` — **the single place for data**: types + mock data (profile, experience,
  awards, gallery, collaborations, projects). Replacing mock with real = editing these files
- `src/shared/styles/tokens.css` — tokens: colors, spacing, radii, durations, easing, z-index scale
- `src/shared/lib/` — pure utilities and stores: `cx.ts` (wrapper over `clsx`), `edge-light.ts`,
  `css-token.ts`, `*.store.ts` (`windows.store.ts`, `transition.store.ts`)
- `src/shared/hooks/` — reusable hooks: `use-clock.ts`, `use-media-query.ts`, `use-in-view.ts`,
  `use-reduced-motion.ts`
- `src/shared/config/` — `constants.ts` (shared constants) and `routes.ts` (route paths)
- `public/media/**` — real images and videos; `public/media/mock/` — placeholders
- `rubens-portfolio-analysis.md` (project root) — spec and plan

### Path Aliases

`@/*` → `src/*`. The alias is not configured yet: it is added in step 0 of the plan (`paths` in
`tsconfig.app.json` + `resolve.alias` in `vite.config.ts`).

---

## Content and mock data

- **No hardcoded user-visible text in JSX** — headings, labels, `alt`, `aria-label`, `placeholder`
  and button text all come from `src/shared/content/`.
- Media paths are absolute from the site root (`/media/...`); the file lives in `public/media/`.
- A case study is a typed `Block[]` array (discriminated union on `type`). Blocks render through
  the `blockRenderers[block.type]` lookup table, with no long `if/else` or `switch` chains.
- An `html` block is a key of a registered React component, not a raw HTML string. Never use
  `dangerouslySetInnerHTML`.
- A video block without `src` (mock) shows its poster with a play icon — it must not crash.

---

## Constants

- **No magic numbers or strings in components and hooks.** Shared values go in
  `src/shared/config/constants.ts`; values of a single feature go in that feature's `constants.ts`
  at its root.
- Names are `UPPER_SNAKE_CASE`; objects and arrays use `as const`.
- Put here values that only JS needs: the `768` breakpoint, edge-light threshold and gaps, clock
  interval, `localStorage` keys, FLIP target-rectangle paddings.
- If a value is needed in both CSS and JS (durations, easing), the source of truth is `tokens.css`,
  and JS reads it through `readCssToken()` from `@/shared/lib/css-token`. Never duplicate it in
  `constants.ts`.
- The only exception is the breakpoint inside `@media`: CSS doesn't accept variables in conditions,
  so `768` is a literal in both CSS and `constants.ts`, with a "keep in sync" comment next to it.
- Route paths come only from `src/shared/config/routes.ts`; visible text only from `content/`.

---

## Styling

- CSS Modules next to the component (`Component.module.css`), class names in camelCase.
- All values go through `var(--…)` tokens; don't repeat raw colors/durations. Colors use `oklch()`,
  consistent with the existing tokens.
- Inline `style={{}}` is forbidden. The exception is dynamic CSS variables set from handlers via
  `setProperty`.
- **Conditional classes — object syntax of `cx()` only**: `cx(s.card, { [s.active]: isActive })`.
  No `cond ? a : b` or `cond && a` inside `className`.
- Animate only `transform` and `opacity`. Use `will-change` only for the duration of an animation.
- Always handle `prefers-reduced-motion` (no FLIP or parallax, instant transitions).
- Hover effects and the custom cursor only under `(hover: hover) and (pointer: fine)`.
- Mobile breakpoint is `max-width: 768px`. Use `dvh`, not `vh`, for full-screen layers.
- Font is Satoshi (Fontshare), loaded in `index.html` with `preconnect`; fallback is the system
  sans-serif.

---

## Semantics and accessibility

- Use native markup: `h1`–`h6`, `p`, `a`, `button`, `nav`, `main`. Heading level follows page
  structure, size is set by a class. One `h1` per view.
- A click that changes the route is an `<a href>` (so open-in-new-tab works), never a `div`.
- The case-study overlay closes on `Esc`, returns focus to the cover, and moves focus inside while
  open.
- Window controls and dock items are `button`s with an accessible name from content.
- Every interactive element is keyboard-reachable with a visible `:focus-visible`.

---

## Performance

- Images: `width`/`height` (no CLS), `decoding="async"`, `loading="lazy"` below the fold; stack
  covers are `eager`.
- Video: `preload="none"` + `poster`; start playback only when in the viewport.
- Case-study blocks below the first screen render lazily (IntersectionObserver).
- Don't preload everything up front.

---

## Code comments — Russian only

**Hard rule — zero exceptions.** All comments (`//`, `/* */`, JSDoc) are written in Russian.
Identifiers and error messages stay in English.

- 1–3 lines maximum. Explain **why**, not **what**.
- Don't comment the obvious and don't restate project rules.
- Keep: a bug workaround, a browser API quirk, operation ordering, the reason a lint rule is
  disabled.

```ts
// ✅ correct
// Двойной rAF: иначе браузер схлопывает старт transition в один кадр
```

---

## TypeScript

- `.ts` / `.tsx` only, no implicit `any`
- `interface` for props and data structures
- `const` arrow functions only — no `function` declarations
- Event handlers are prefixed with `handle` (`handlePointerMove`, `handleClose`)
- Early returns, no deep nesting
- **`erasableSyntaxOnly`**: no `enum`, `namespace` or constructor parameter properties. Use union
  types or `as const` objects instead of `enum`
- **`verbatimModuleSyntax`**: import types with `import type`
- `noUnusedLocals` / `noUnusedParameters` are on — delete unused code, don't comment it out

---

## No Nested Ternaries

**Hard rule — zero exceptions.**

- Nested ternary → extract to a `const get*` function with `if/return`
- Or use a lookup object with `?? default`
- A single ternary in JSX is fine when both branches are simple

---

## Component Patterns

- Named exports (`export const CoverStack = () => ...`); `default` only for `App` in `app/`
- Types live in the same file as the component
- One component — one style module, next to it
- An `index.ts` barrel at the feature root is the public API

---

## Imports

Order: `react` → `react-router` → third-party → `@/*` → relative, groups separated by a blank line.
There is no auto-sorting — follow it by hand. New code imports via `@/…` without file extensions.

---

## git

- **Never use `git commit` or `git add`.** The repo is not initialized — don't run `git init`
  either.

---

## npm

- Don't run `npm run build`. Verify code with `npm run lint` and `npx tsc -b`.
- The user runs `npm run dev` themselves; don't start a dev server in the background unless asked.
- Install a new dependency only if the plan step can't be done without it. Name it and say why.

---

## Workflow

- Work step by step from `rubens-portfolio-analysis.md`, section "9. ПРОМПТ". One step at a time.
- At the end of a step: `npm run lint` + `npx tsc -b`, then briefly report what was done and what
  to check in the browser. Don't move to the next step without confirmation.
- If a requirement is ambiguous or conflicts with this file, ask — don't guess.
