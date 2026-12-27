export {surfaces} from './batWorkshop'
import {displayBat} from './batStage'
export {attributes} from 'lib/mesh'
export {pipeline,shader} from './hologram'
export const schema='u8',local=true,pointerEvents='none',bounds=10
export function mesh(m,l,t){displayBat(m,t.batProjection)}
