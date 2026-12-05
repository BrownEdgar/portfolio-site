import { ROUTES } from '@/shared/config/routes'

// icon — имя компонента из lucide-react, резолвится в реестр иконок дока в features/desktop
export type AppId =
  'about' | 'experience' | 'media' | 'book' | 'contact' | 'portfolio'

export interface AppDefinition {
  id: AppId
  label: string
  icon: string
  // Акцентный цвет приложения
  accent: string
  // Путь к 3D glass иконке
  iconSrc: string
  href?: string
  // Размер окна по умолчанию — если не задан, берётся WINDOW_DEFAULT_WIDTH/HEIGHT
  width?: number
  height?: number
}

export const APPS: AppDefinition[] = [
  {
    id: 'about',
    label: 'About',
    icon: 'User',
    accent: '#f25f5c',
    iconSrc: '/icons/apps/about.png',
  },
  {
    id: 'media',
    label: 'Media',
    icon: 'Image',
    accent: '#8b5cf6',
    iconSrc: '/icons/apps/gallery.png',
    width: 560,
    height: 560,
  },
  {
    id: 'experience',
    label: 'Experience',
    icon: 'Briefcase',
    accent: '#2563eb',
    iconSrc: '/icons/apps/experience.png',
    width: 440,
    height: 420,
  },
  {
    id: 'book',
    label: 'Resume',
    icon: 'BookOpen',
    accent: '#0d9488',
    iconSrc: '/icons/apps/book.png',
    width: 520,
    height: 700,
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    icon: 'LayoutGrid',
    accent: '#38bdf8',
    iconSrc: '/icons/apps/portfolio.png',
    href: ROUTES.work,
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: 'Mail',
    accent: '#22c55e',
    iconSrc: '/icons/apps/contact.png',
    width: 420,
    height: 460,
  },
]
