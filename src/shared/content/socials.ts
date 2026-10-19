// icon — id символа в спрайте public/icons.svg (<use href={`/icons.svg#${icon}`} />)
export interface SocialLink {
  id: string
  label: string
  href: string
  icon: string
}

export const SOCIALS: SocialLink[] = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/BrownEdgar', icon: 'github-icon' },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/edgar-nikoghosjan',
    icon: 'linkedin-icon',
  },
  { id: 'email', label: 'Email', href: 'mailto:nikogosjanedgar@gmail.com', icon: 'email-icon' },
]
