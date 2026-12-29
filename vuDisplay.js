import {studioPaint} from './vuFinish'
import {sculpt,surfaces,textures} from './motorArt'
import {material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export {surfaces,textures}
export const schema='u16',local=true,pointerEvents='none',bounds=50,shader=studioPaint(material(surfaces,textures,.5))
export function mesh(m,l,t){sculpt(m,t.vuDisplay===87?246:t.vuDisplay===86?240:t.vuDisplay===85?235:t.vuDisplay===84?230:t.vuDisplay===82?221:t.vuDisplay===81?211:t.vuDisplay===51?150:t.vuDisplay)}
