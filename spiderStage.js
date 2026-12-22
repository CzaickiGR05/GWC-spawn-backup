// Traversal and attacks share the suit. Resolve pose priority once both controllers have run.
export function step(){for(const p of having('player','voyage'))if(p.player===me)resolve(p)}
export function resolve(p){
 let v=p.voyage
 if((v.hero!==3&&v.hero!==14)||!v.inGame||p.fallState||v.mode!==3||v.hp<=0||p.crossing||p.deck||v.seat)return
 let k=p.silkKit,e=p.spEmote
 if(k?.pose&&time.now<k.end){v.spPose=k.pose;v.spPhase=Math.min(1,Math.max(0,(time.now-k.start)/(k.end-k.start)));v.spPitch=k.pitch||0;v.spLean=0}
 else if(e&&!p.motion.move.airborne&&time.now<e.start+e.length){v.spPose=21+e.k;v.spPhase=(time.now-e.start)/e.length}
}
