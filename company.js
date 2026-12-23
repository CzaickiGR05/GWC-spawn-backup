import {script as part3} from './read3'
import {clips as reel3} from './session3'
import {script as part14} from './read14'
import {clips as reel14} from './session14'
import {attachPart} from './linebook'
const parts={
  spider_man:[part3,reel3],
  spider_gwen:[part14,reel14]
}
export function castVoices(actors){
 for(const actor of actors){
  const pair=parts[actor.id]
  attachPart(actor,pair?.[0],pair?.[1])
 }
}
