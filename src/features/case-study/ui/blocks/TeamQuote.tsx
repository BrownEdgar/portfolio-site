import { UI_COPY } from '@/shared/content/ui-copy'

import s from './html-registry.module.css'

export const TeamQuote = () => {
  const { text, author } = UI_COPY.caseStudy.html.quote
  return (
    <blockquote className={s.quote}>
      <p>&ldquo;{text}&rdquo;</p>
      <cite>{author}</cite>
    </blockquote>
  )
}
