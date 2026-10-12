// icon — id символа в спрайте public/icons.svg (<use href={`/icons.svg#${icon}`} />)
export interface SocialLink {
  id: string
  label: string
  href: string
  icon: string
}

export const SOCIALS: SocialLink[] = [
  { id: 'github', label: 'GitHub', href: '#', icon: 'github-icon' },
  { id: 'discord', label: 'Discord', href: '#', icon: 'discord-icon' },
  { id: 'bluesky', label: 'Bluesky', href: '#', icon: 'bluesky-icon' },
]
