import type { ReactNode } from 'react'

import { useInView } from '@/shared/hooks/use-in-view'
import { cx } from '@/shared/lib/cx'

import s from './Reveal.module.css'

interface RevealProps {
  children: ReactNode
}

// Лёгкое появление блока кейса ниже первого экрана — один раз при пересечении с viewport (раздел 4.10)
export const Reveal = ({ children }: RevealProps) => {
  const { ref, isInView } = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={cx(s.reveal, { [s.visible]: isInView })}>
      {children}
    </div>
  )
}
