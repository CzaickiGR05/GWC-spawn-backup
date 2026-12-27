import {level,speechBus} from './speechMix'
import {sound as play} from 'lib/sound'
const lines=new Set(),efforts=new Set()
export function quietEffort(){for(const clip of efforts)clip.stop(.015);efforts.clear()}
export function speaking(){for(const clip of lines)if(!clip.playing)lines.delete(clip);return lines.size>0}
export function effort(name,where,how){
 if(speaking())return
 for(const clip of efforts)if(!clip.playing)efforts.delete(clip)
 const clip=play(name,where?.player===me?null:where,how);if(clip)efforts.add(clip);return clip
}
// Leave remote actors, scenery, enemy voices and impact locations in world space.
export function sound(name,where,how){
 const localHero=where?.player===me && where?.voyage!=null
 const dialogue=how?.group==='voice'&&(localHero||where==null)
 if(dialogue){speaking();quietEffort()}
 if(how?.group==='voice'){
  speechBus('voice')
  how={...how,gain:(how.gain??1)*level()}
 }
 if(how?.resonance)how={...how,group:how.resonance}
 if(how?.cyber)how={...how,group:'cyber'}
 if(how?.forge)how={...how,group:'forge'}
 if(how?.hood)how={...how,group:'hood'}
 const clip=play(name,localHero?null:where,how)
 if(how?.resonance)speechBus(how.resonance)
 if(how?.cyber)speechBus('cyber')
 if(how?.forge)speechBus('forge')
 if(how?.hood)speechBus('hood')
 if(dialogue&&clip)lines.add(clip)
 return clip
}
