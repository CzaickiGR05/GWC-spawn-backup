import {piece,finish} from './batStage'
import {build} from 'lib/mesh'
export {surfaces} from './batWorkshop'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=10,pointerEvents='none',shader=finish('floor(batParts(c.thing)/16.)')
export function mesh(m,l,t){let id=t.batParts;if(id%16===15)return;build(m,g=>piece(g,Math.floor(id/16),id%16))}
