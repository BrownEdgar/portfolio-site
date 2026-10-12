import { ROUTES } from '@/shared/config/routes'

// icon — имя компонента из lucide-react, резолвится в реестр иконок дока в features/desktop
export type AppId =
  | 'about'
  | 'awards'
  | 'experience'
  | 'gallery'
  | 'reel'
  | 'book'
  | 'contact'
  | 'portfolio'

export interface AppDefinition {
  id: AppId
  label: string
  icon: string
  href?: string
}

export const APPS: AppDefinition[] = [
  { id: 'about', label: 'About', icon: 'User' },
  { id: 'awards', label: 'Awards', icon: 'Award' },
  { id: 'experience', label: 'Experience', icon: 'Briefcase' },
  { id: 'gallery', label: 'Gallery', icon: 'Image' },
  { id: 'reel', label: 'Reel', icon: 'Film' },
  { id: 'book', label: 'Book', icon: 'BookOpen' },
  { id: 'contact', label: 'Contact', icon: 'Mail' },
  { id: 'portfolio', label: 'Portfolio', icon: 'LayoutGrid', href: ROUTES.work },
]
