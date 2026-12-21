import {sculpt} from './motorArt'
export {attributes,surfaces,textures,shader} from './motorArt'
export const schema='u8',local=true,bounds=2
export function mesh(m,l,t){sculpt(m,t.rolling)}
