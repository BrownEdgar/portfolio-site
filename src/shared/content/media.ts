import { PROJECTS } from './projects'
import type { Media, VideoMedia } from './types'

// slug связывает элемент с кейсом: подпись и ссылка «Open case study» берутся из PROJECTS
export interface MediaEntry<T> {
  slug: string
  media: T
}

export const GALLERY: MediaEntry<Media>[] = PROJECTS.map((project) => ({
  slug: project.slug,
  media: project.cover,
}))

// Только проекты с настоящими walkthrough: у закрытых проектов видео нет
export const REEL: MediaEntry<VideoMedia>[] = [
  {
    slug: 'intima',
    media: {
      src: '/media/intima/intima-walkthrough-home.webm',
      poster: '/media/intima/poster-walkthrough-home.webp',
      alt: 'Walkthrough of the Intima home page and knowledge hub',
      width: 1280,
      height: 720,
    },
  },
  {
    slug: 'lavka',
    media: {
      src: '/media/lavka/lavka-walkthrough-home.webm',
      poster: '/media/lavka/poster-walkthrough-home.webp',
      alt: 'Walkthrough of the Pechatnaya Lavka home page and service catalog',
      width: 1280,
      height: 720,
    },
  },
  {
    slug: 'agentmesh',
    media: {
      src: '/media/agentmesh/agentmesh-walkthrough.webm',
      poster: '/media/agentmesh/poster-walkthrough.webp',
      alt: 'Walkthrough of the AgentMesh workspace and orchestrator map',
      width: 1440,
      height: 710,
    },
  },
  {
    slug: 'alfapharm',
    media: {
      src: '/media/alfa_pharm/alfapharm-walkthrough.webm',
      poster: '/media/alfa_pharm/poster-walkthrough.webp',
      alt: 'Walkthrough of the AlfaPharm storefront',
      width: 1440,
      height: 806,
    },
  },
  {
    slug: 'ashleyhome',
    media: {
      src: '/media/ashley_home/ashley-walkthrough.webm',
      poster: '/media/ashley_home/poster-walkthrough.webp',
      alt: 'Walkthrough of the Ashley Home storefront',
      width: 1440,
      height: 814,
    },
  },
]
