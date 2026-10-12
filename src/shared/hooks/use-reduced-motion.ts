import { REDUCED_MOTION_QUERY } from '@/shared/config/constants'

import { useMediaQuery } from './use-media-query'

export const useReducedMotion = (): boolean => useMediaQuery(REDUCED_MOTION_QUERY)
