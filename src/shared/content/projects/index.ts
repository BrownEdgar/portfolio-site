import { cobalt } from './cobalt'
import { fathom } from './fathom'
import { intima } from './intima'
import { lumen } from './lumen'
import { nimbus } from './nimbus'

export const PROJECTS = [intima, nimbus, lumen, cobalt, fathom].sort((a, b) => a.order - b.order)

