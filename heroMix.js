import {sound as play} from 'lib/sound'
// Leave remote actors, scenery, enemy voices and impact locations in world space.
export function sound(name,where,how){
 const localHero=where?.player===me && where?.voyage!=null
 return play(name,localHero?null:where,how)
}
