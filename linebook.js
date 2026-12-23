import {profilesById} from './voiceCards'
// Stable keys, independent of garage sorting or a future reordering of cast cards.
const places=['amity','artisans','marvel_new_york','lake','voxel']
const vehicles=[0,1,8,16,24,26,30,40,42]
export const signs=['greeting','cheer','disapproval','laugh']
function keyed(ids,rows){return Object.fromEntries(ids.map((id,i)=>[id,rows[i]]))}
export function attachPart(actor,script,clips){
 const voice=profilesById[actor.id]
 actor.isSpeaking=!!voice
 actor.voiceProfile=voice||null
 actor.dialogue=null
 if(!voice||!script)return
 actor.dialogue={skinReactions:script.skins,worldReactions:keyed(places,script.worlds),vuReactions:keyed(vehicles,script.rides),
 combatQuips:script.combat,respawnLines:script.back,ambientFreeRoam:script.roam,emotes:keyed(signs,script.emotes),
 futureVehicle:script.newRide,futureWorld:script.newWorld,clips}
}
export function extendReactions(actor,kind,id,lines,clips){
 const d=actor.dialogue;if(!actor.isSpeaking||!d||!lines.length||lines.some(s=>!clips[s]))return false
 const table=kind==='world'?d.worldReactions:kind==='vehicle'?d.vuReactions:d.skinReactions
 table[id]=lines;Object.assign(d.clips,clips);return true
}
