import type { ComponentType } from 'react'

import type { AppId } from '@/shared/content/apps'

import { AboutApp } from '../ui/apps/AboutApp'
import { AwardsApp } from '../ui/apps/AwardsApp'
import { BookApp } from '../ui/apps/BookApp'
import { ContactApp } from '../ui/apps/ContactApp'
import { ExperienceApp } from '../ui/apps/ExperienceApp'
import { GalleryApp } from '../ui/apps/GalleryApp'
import { ReelApp } from '../ui/apps/ReelApp'

// Реестр содержимого окон: ключ — app.id из content/apps.ts. У 'portfolio' окна нет — это обычная ссылка на /work
export const APP_VIEWS: Partial<Record<AppId, ComponentType>> = {
  about: AboutApp,
  awards: AwardsApp,
  experience: ExperienceApp,
  gallery: GalleryApp,
  reel: ReelApp,
  book: BookApp,
  contact: ContactApp,
}
