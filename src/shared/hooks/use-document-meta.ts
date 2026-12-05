import { useEffect } from 'react'

import type { RouteMeta } from '@/shared/lib/route-meta'

const setMeta = (name: string, content: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.name = name
    document.head.appendChild(element)
  }
  element.content = content
}

// Браузерные API вне React: title и meta живут в <head>, поэтому синхронизируем через эффект
export const useDocumentMeta = ({ title, description, noindex }: RouteMeta) => {
  useEffect(() => {
    document.title = title
    setMeta('description', description)
    setMeta('robots', noindex ? 'noindex' : 'index, follow')
  }, [title, description, noindex])
}
