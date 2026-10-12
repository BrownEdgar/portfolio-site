import { useState } from 'react'

import { cx } from '@/shared/lib/cx'
import type { Project } from '@/shared/content/types'

import s from './MetaBlock.module.css'

interface MetaBlockProps {
  project: Project | null
}

type Layers = [Project | null, Project | null]

export const MetaBlock = ({ project }: MetaBlockProps) => {
  const [shownSlug, setShownSlug] = useState<string | null>(null)
  const [layers, setLayers] = useState<Layers>([null, null])
  const [activeLayer, setActiveLayer] = useState<0 | 1>(0)

  // Паттерн "adjust state during render": пишем новый проект в скрытый слой и меняем местами
  // активный слой — старый текст не исчезает раньше времени, крестфейд идёт без мерцания
  const nextSlug = project?.slug ?? null
  if (nextSlug !== shownSlug) {
    const incomingLayer = activeLayer === 0 ? 1 : 0
    const nextLayers: Layers = [...layers]
    nextLayers[incomingLayer] = project
    setShownSlug(nextSlug)
    setLayers(nextLayers)
    setActiveLayer(incomingLayer)
  }

  return (
    <div className={cx(s.block, { [s.visible]: project !== null })}>
      {layers.map((layerProject, index) => (
        <div
          key={index}
          className={cx(s.layer, { [s.layerActive]: index === activeLayer })}
          aria-hidden={index !== activeLayer}
        >
          {layerProject && (
            <>
              <span className={s.year}>{layerProject.year}</span>
              <h2 className={s.title}>{layerProject.title}</h2>
              <p className={s.subtitle}>
                {layerProject.company} · {layerProject.type}
              </p>
            </>
          )}
        </div>
      ))}
    </div>
  )
}
