import {scanner} from './dispatchHud'
import {dispatchSite} from './crimeRoute'
import {begin,clear,closeCase} from './caseScene'
import {onBeat,intervene} from './crimeTargets'
import {convoy,ramming} from './caseDrive'
import {actCrew} from './caseCast'
import {bells} from './caseSound'
const {hypot:H,min,max,sin}=Math
function tick(p,dt){let v=p.voyage,a=v.seat?.at||p.at,e=p.gcpd
 if(!onBeat(p)||v.hp<=0){if(e){scanner(p,null);closeCase(p)}return}
 if(v.mode!==3||p.showroom||p.vuPlacement||p.fittingRoom||dt<=0){scanner(p,e);return}
 if(!e){p.callDelay=(p.callDelay??5)-dt;if(p.callDelay>0)return
 if(a.y<2||a.y>180||p.deck){p.callDelay=2;return}
 let site=dispatchSite(a,p.lastCall);if(!site){p.callDelay=3;return}e=begin(p,site);e.player=p}
 e.age+=dt;e.distance=H(e.x-a.x,e.z-a.z,e.y+1-a.y)
 e.canUse=e.tier===1&&!e.engaged&&!e.cleared&&!v.seat&&e.distance<5.2
 if((scanner(p,e)||v.use.pressed)&&e.canUse)intervene(p)
 if(e.cleared){e.clearAge+=dt;for(let j of e.actors)actCrew(p,e,j,dt);if(e.clearAge>3.45){scanner(p,null);closeCase(p)}return}
 e.away=e.distance>180?e.away+dt:0
 if(e.away>=15||(!e.engaged&&e.age>78&&e.distance>45)||e.escaping&&e.distance>115&&e.age-e.since>60){scanner(p,null);closeCase(p);return}
 if(e.tier===3){bells(e);for(let l of e.lamps)l.light.lamp.intensity=5+125*max(0,sin(time.now*10))**4
 if(e.engaged&&e.age-e.since>13&&!e.runner&&!e.engine.valeDead)e.runner=e.crew.find(j=>j.gun&&!j.o.valeDead)
 e.bossHP=max(0,e.boss.valeHP/e.boss.maxCrime)}
 convoy(p,e,dt);ramming(p,e)
 for(let j of e.actors)actCrew(p,e,j,dt)
 if(!e.rolling)e.remaining=e.crew.filter(j=>!j.o.valeDead).length
 if(e.engaged&&!e.remaining){clear(p,e);if(e.lamps)for(let l of e.lamps)l.light.lamp.intensity=0}
}
export function step(dt){for(let p of having('player','voyage'))if(p.player===me)tick(p,dt)}
