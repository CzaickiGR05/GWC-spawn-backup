import {syncActors} from './actors'
export const schema='bool'
export const local=true
export function step(dt){syncActors()}
