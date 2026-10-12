import { aurora } from './aurora'
import { cobalt } from './cobalt'
import { fathom } from './fathom'
import { lumen } from './lumen'
import { nimbus } from './nimbus'

export const PROJECTS = [aurora, nimbus, lumen, cobalt, fathom].sort(
  (a, b) => a.order - b.order,
)
