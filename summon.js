// Only live session equipment gets a stamp. The local issued flag deliberately
// does not survive reconnects; shared ownership and occupancy do.
export const schema={owner:'player',visitor:'player',retired:'bool'}
export function issue(p,data){let o=spawn({...data,summon:{owner:p.player}});o.issuedHere=true;return o}
export function away(a,b){return !a||!b||a.space!==b.space||Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)>60}
export function occupied(o){if(o.summon?.visitor||o.visit)return true;for(let p of having('voyage'))if(p.voyage.seat===o||p.deck?.boat===o||p.at?.parent===o)return true;return false}
export function scrap(o){if(occupied(o)){if(o.summon)o.summon.retired=true;return}if(o.motorArt!==undefined)for(let w of having('rolling','at'))if(w.at.parent===o)destroy(w);destroy(o)}
function detach(p,o){let j=p.lab;if(j?.cube===o){if(j.hold===o)j.hold=null;if(j.thrown===o)j.thrown=null;j.cube=j.recall=null;j.armed=0;j.club=false}}
let next=-1
export function step(){
 if(next>time.now&&next-time.now<1)return;next=time.now+.24
 let players=[...having('voyage','player')],p=players.find(q=>q.player===me);if(!p)return
 let a=p.voyage.seat?.at||p.deck?.boat?.at||p.at
 for(let o of having('summon','at')){
  let s=o.summon;if(s.visitor===me&&p.deck?.boat!==o)s.visitor=null;if(s.owner&&s.owner!==me)continue
  let expired=!s.owner||!o.issuedHere||s.retired||!p.voyage.inGame
  if(!expired){if(o.pairRing||!away(a,o.at)||occupied(o)){o.outSince=null;continue}o.outSince??=time.now;if(time.now-o.outSince<15)continue}
  detach(p,o);scrap(o)
 }
 // Pre-stamp leftovers from older rooms. Do not touch traffic, scenery or story props.
 if(players.length===1){for(let o of having('ballast','at'))if(!o.summon&&p.lab?.cube!==o)destroy(o)
 for(let o of having('motorArt','at'))if(!o.summon&&!o.harbor&&!o.coaster&&o.traffic===undefined&&[1,4,7,9,10,11,12,13,14,15,21,22].includes(o.at.space)&&!occupied(o)){if(!p.voyage.inGame) scrap(o);else {o.summon={owner:me};o.issuedHere=true}}}
}
