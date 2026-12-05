import { Outlet, Route, Routes, useLocation } from 'react-router'

import { CaseStudyOverlay } from '@/features/case-study'
import { DesktopView } from '@/features/desktop'
import { PortfolioView } from '@/features/portfolio'
import { useDocumentMeta } from '@/shared/hooks/use-document-meta'
import { getRouteMeta } from '@/shared/lib/route-meta'
import { BackgroundAudio } from '@/shared/ui/BackgroundAudio'
import { CursorDot } from '@/shared/ui/CursorDot'

import { NotFound } from './NotFound'

// Вид Portfolio остаётся смонтированным под оверлеем кейса — нужно для FLIP-перехода (раздел 4.1, 4.9)
const PortfolioLayer = () => (
  <>
    <PortfolioView />
    <Outlet />
  </>
)

export const Shell = () => {
  const { pathname } = useLocation()
  useDocumentMeta(getRouteMeta(pathname))

  return (
    <>
      <Routes>
        <Route path="/" element={<DesktopView />} />
        <Route path="/work" element={<PortfolioLayer />}>
          <Route path=":slug" element={<CaseStudyOverlay />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      <BackgroundAudio />
      <CursorDot />
    </>
  )
}
