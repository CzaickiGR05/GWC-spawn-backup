import {script as part0} from './read0'
import {clips as reel0} from './session0'
import {script as part1} from './read1'
import {clips as reel1} from './session1'
import {script as part2} from './read2'
import {clips as reel2} from './session2'
import {script as part3} from './read3'
import {clips as reel3} from './session3'
import {script as part4} from './read4'
import {clips as reel4} from './session4'
import {script as part5} from './read5'
import {clips as reel5} from './session5'
import {script as part6} from './read6'
import {clips as reel6} from './session6'
import {script as part7} from './read7'
import {clips as reel7} from './session7'
import {script as part8} from './read8'
import {clips as reel8} from './session8'
import {script as part9} from './read9'
import {clips as reel9} from './session9'
import {script as part10} from './read10'
import {clips as reel10} from './session10'
import {script as part11} from './read11'
import {clips as reel11} from './session11'
import {script as part12} from './read12'
import {clips as reel12} from './session12'
import {script as part13} from './read13'
import {clips as reel13} from './session13'
import {script as part14} from './read14'
import {clips as reel14} from './session14'
import {script as part15} from './read15'
import {clips as reel15} from './session15'
import {script as part16} from './read16'
import {clips as reel16} from './session16'
import {part,reel} from './mogVoice'
import {script as part20} from './read20'
import {clips as reel20} from './session20'
import {attachPart} from './linebook'
const parts={
  brody:[part0,reel0],
  quint:[part1,reel1],
  spyro:[part2,reel2],
  spider_man:[part3,reel3],
  iron_man:[part4,reel4],
  doctor_doom:[part5,reel5],
  cyclops:[part6,reel6],
  captain_america:[part7,reel7],
  deadpool:[part8,reel8],
  moon_knight:[part9,reel9],
  superpro:[part10,reel10],
  iron_monger:[part11,reel11],
  hulk:[part12,reel12],
  thor:[part13,reel13],
  spider_gwen:[part14,reel14],
  green_goblin:[part15,reel15],
  venom:[part16,reel16],
  gizmo:[part,reel],wolverine:[part20,reel20]
}
export function castVoices(actors){
 for(const actor of actors){
  const pair=parts[actor.id]
  attachPart(actor,pair?.[0],pair?.[1])
  if(actor.id==="doctor_doom")for(let s of actor.skins)if(s.regalia){actor.dialogue.skinReactions[s.id]=[s.regalia.line];actor.dialogue.clips[s.regalia.line]=s.regalia.file}
 }
}
