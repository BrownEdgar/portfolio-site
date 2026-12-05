import type { ComponentType } from 'react'

import type { AppId } from '@/shared/content/apps'

import { AboutApp } from '../ui/apps/AboutApp'
import { BookApp } from '../ui/apps/BookApp'
import { ContactApp } from '../ui/apps/ContactApp'
import { ExperienceApp } from '../ui/apps/ExperienceApp'
import { MediaApp } from '../ui/apps/MediaApp'

// Реестр содержимого окон: ключ — app.id из content/apps.ts. У 'portfolio' окна нет — это обычная ссылка на /work
export const APP_VIEWS: Partial<Record<AppId, ComponentType>> = {
  about: AboutApp,
  experience: ExperienceApp,
  media: MediaApp,
  book: BookApp,
  contact: ContactApp,
}
