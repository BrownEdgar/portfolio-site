import { Navigate, Outlet, Route, Routes } from 'react-router'

import { CaseStudyOverlay } from '@/features/case-study'
import { DesktopView } from '@/features/desktop'
import { PortfolioView } from '@/features/portfolio'
import { BackgroundAudio } from '@/shared/ui/BackgroundAudio'
import { CursorDot } from '@/shared/ui/CursorDot'

// Вид Portfolio остаётся смонтированным под оверлеем кейса — нужно для FLIP-перехода (раздел 4.1, 4.9)
const PortfolioLayer = () => (
  <>
    <PortfolioView />
    <Outlet />
  </>
)

export const Shell = () => (
  <>
    <Routes>
      <Route path="/" element={<DesktopView />} />
      <Route path="/work" element={<PortfolioLayer />}>
        <Route path=":slug" element={<CaseStudyOverlay />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    <BackgroundAudio />
    <CursorDot />
  </>
)
