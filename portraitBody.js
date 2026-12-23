import {syncActors} from './actors'
export const schema='bool'
export const local=true
import {perform as restingCast} from './habits'
export function step(dt){baseCastStep(dt);restingCast([0, 1, 2, 13])}
function baseCastStep(dt){syncActors()}
