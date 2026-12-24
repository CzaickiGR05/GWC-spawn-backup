// Remove last frame's additive pose before any of the rigs interpolate.
export function step(){for(let p of having('voyage','player')){
 // Put back the unmodified joint angles even on a transition out of idle.
 const base=p.restBase
 if(base){for(let [joint,x,y,z] of base)if(joint.rotation)joint.rotation=[x,y,z];base.length=0}
 let v=p.voyage,m=p.motion.move,t=time.now,h=v.hero
 if(p.restHero!==h){p.restHero=h;p.restAt=t}
 if(!v.inGame||v.mode!==3||v.seat||p.crossing||p.deck||!m.stands||m.airborne||m.swims||v.hover||v.gobFly||v.hp<=0||Math.hypot(m.x,m.z)>.28||p.walk.jump.held||p.touchWing||v.fire.held||v.fight.held||v.focusGun.held||v.trick.held||v.ultimate.held||v.jUntil>t&&h===17||v.vnUntil>t&&h===16||p.spActionUntil>t)p.restAt=t
 if(v.one.held||v.two.held||v.three.held||v.four.held||v.umL.held&&v.umR.held)p.restWait=t+6
 p.quiet=null
 let u=t-Math.max(p.restAt,p.restWait||0)-.42;if(u<=0)continue
 let w=Math.min(1,u*2),a=u%(6.8+h%5*.65),pulse=(c,d)=>Math.exp(-(((a-c)/d)**2)),q=pulse(1.94,.79),r=pulse(2.73,.56),b=Math.sin(u*(1.98+h%4*.21)),l=Math.sin(u*1.23)
 p.quiet={w,q,r,b,l,u}
}}
