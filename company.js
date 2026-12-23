import {attachPart} from './linebook'
const parts={

}
export function castVoices(actors){
 for(const actor of actors){
  const pair=parts[actor.id]
  attachPart(actor,pair?.[0],pair?.[1])
 }
}
