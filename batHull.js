import {piece,finish} from './batStage'
import {build} from 'lib/mesh'
export {surfaces} from './batWorkshop'
export {attributes} from 'lib/mesh'
export const schema='u8',bounds=9,shader=finish('batHull(c.thing)',true)
export function mesh(m,l,t){build(m,g=>piece(g,t.batHull,0))}
