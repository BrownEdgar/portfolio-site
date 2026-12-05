import { agentmesh } from './agentmesh'
import { alfapharm } from './alfapharm'
import { ashleyhome } from './ashleyhome'
import { athletes411 } from './athletes411'
import { boldenglish } from './boldenglish'
import { intima } from './intima'
import { lavka } from './lavka'
import { sentigraph } from './sentigraph'

export const PROJECTS = [
  intima,
  lavka,
  athletes411,
  sentigraph,
  agentmesh,
  alfapharm,
  ashleyhome,
  boldenglish,
].sort((a, b) => a.order - b.order)
