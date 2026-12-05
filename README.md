# Portfolio

Personal portfolio: a **Portfolio** section (cover stack → case studies) and a **desktop** view
(windows + dock). Static SPA — Vite, React 19, TypeScript, native CSS. No backend, no SSR.

## Running locally

```sh
npm install
npm run dev
```

Scripts:

- `npm run dev` — dev server
- `npm run build` — type-check (`tsc -b`) + production build into `dist/`
- `npm run lint` — oxlint
- `npm run preview` — preview a production build locally

## Environment variables

Copy `.env.example` to `.env`. The Contact app sends through
[EmailJS](https://www.emailjs.com) directly from the browser — no backend needed:

- `VITE_EMAILJS_SERVICE_ID` — from Email Services (connect your Gmail there)
- `VITE_EMAILJS_TEMPLATE_ID` — from Email Templates (template variables used:
  `from_name`, `from_email`, `reply_to`, `subject`, `message`)
- `VITE_EMAILJS_PUBLIC_KEY` — from Account → API Keys

Without any of the three, the form shows a configuration error instead of crashing. In the
EmailJS template settings, set **To Email** to your own address (not a form field, so it can't be
redirected) and **Reply To** to `{{reply_to}}`.

## Editing content

All visible content lives in `src/shared/content/`, typed and kept separate from markup —
swapping mock for the real thing means editing these files, no component changes:

- `profile.ts` — About text
- `experience.ts` — work history
- `media.ts` — Media app: Gallery (project covers) and Reel (walkthrough videos)
- `book.ts` — Resume app pages and the CV PDF link
- `socials.ts` — footer social links
- `apps.ts` — dock items (label, icon, accent color, PNG icon path, optional window size)
- `projects/*.ts` — one file per case study (see below)
- `ui-copy.ts` — every other visible string: labels, placeholders, `aria-label`s

Media referenced from these files is an absolute path from the site root (`/media/...`); the
actual file lives in `public/media/`. `public/media/mock/` holds only the background track.

## Adding a case study

1. Create `src/shared/content/projects/<slug>.ts` exporting a `Project` — see `types.ts` for the
   shape, or copy an existing project file as a starting point.
2. Add media under `public/media/` and reference it with absolute `/media/...` paths.
3. Build the `blocks` array from the 13 block types in `types.ts` (`hero`, `intro`, `heading`,
   `text`, `image`, `image-full`, `image-grid`, `video`, `video-full`, `video-pair`,
   `scroll-video`, `html`, `spacer`). Each type renders through the `blockRenderers` lookup in
   `src/features/case-study/ui/blocks/index.tsx`.
   - A `video` / `video-full` / `video-pair` / `scroll-video` block without `src` shows its
     `poster` with a play icon — fine to ship before the real video file exists.
   - An `html` block's `component` key must be registered in
     `src/features/case-study/ui/blocks/html-registry.tsx`; it is never raw HTML.
4. Register the project in `src/shared/content/projects/index.ts` (import it, add it to the
   array — it's sorted by `order` automatically).

## Deploying to Cloudflare Workers (static assets)

Build command: `npm run build`. Deploy command: `npx wrangler deploy`. `wrangler.jsonc` serves
`dist` and sets `not_found_handling: single-page-application`, so client-side routes resolve on a
direct visit or a page refresh. Headers live in `public/_headers`.
