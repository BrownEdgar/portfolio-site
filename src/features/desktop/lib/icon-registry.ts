import type { ComponentType } from 'react'
import { Award, BookOpen, Briefcase, Film, Image, LayoutGrid, Mail, User } from 'lucide-react'

interface IconProps {
  className?: string
  'aria-hidden'?: boolean | 'true' | 'false'
}

// Реестр иконок дока: ключ — строка app.icon из content/apps.ts (см. комментарий там)
export const DOCK_ICONS: Record<string, ComponentType<IconProps>> = {
  User,
  Award,
  Briefcase,
  Image,
  Film,
  BookOpen,
  Mail,
  LayoutGrid,
}
