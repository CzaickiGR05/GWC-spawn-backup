import {sculpt} from './motorArt'
export {attributes,surfaces,textures,shader} from './motorArt'
export const schema='u8',bounds=6
export function mesh(m,l,t){sculpt(m,0,false,-1,t.taxi)}
