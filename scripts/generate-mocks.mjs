#!/usr/bin/env node
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

// Список должен совпадать со slug/accent в src/shared/content/projects/*.ts
const PROJECTS = [
  { slug: 'aurora', accent: '#ff6a3d' },
  { slug: 'nimbus', accent: '#3da9ff' },
  { slug: 'lumen', accent: '#ffd23d' },
  { slug: 'cobalt', accent: '#3d5bff' },
  { slug: 'fathom', accent: '#2fcf8e' },
]

const WIDTH = 1000
const HEIGHT = 625

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUTPUT_DIR = join(__dirname, '../public/media/mock')

const buildCoverSvg = (accent) => `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${accent}" />
      <stop offset="100%" stop-color="#14141c" />
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#g)" />
  <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="sans-serif" font-size="28" fill="#ffffffd9">Mock cover 16:10</text>
</svg>
`

mkdirSync(OUTPUT_DIR, { recursive: true })

for (const { slug, accent } of PROJECTS) {
  writeFileSync(join(OUTPUT_DIR, `cover-${slug}.svg`), buildCoverSvg(accent), 'utf-8')
}

console.log(`Сгенерировано ${PROJECTS.length} обложек в ${OUTPUT_DIR}`)
