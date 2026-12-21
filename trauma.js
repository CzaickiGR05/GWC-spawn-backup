import {limp,knock} from 'lib/motion'
import {sound} from 'lib/sound'
export function hurt(p,n,cause,x,z,lift){let v=p.voyage;if(v.hp<=0||v.mode!==3||me.god||p.player!==me)return
 v.hp=Math.max(0,v.hp-Math.round(n));v.hit=1;p.impactTime=time.now;p.reason=cause;p.lastHurt=time.now
 if(n<17&&v.hp)return
 p.fallState={until:time.now+Math.min(2,.78+n*.017),kick:[x,lift,z],start:time.now}
 if(!v.hp)page.moment(cause,3,1)
}
export function shock(x,y,z,r){for(let p of having('voyage','player'))if(p.player===me){let b=p.voyage.seat?.at||p.at,dx=b.x-x,dz=b.z-z,d=Math.hypot(dx,dz,b.y-y),s=1-d/r;if(s<=0||b.space!==1)continue;let k=(3+6*s)/Math.max(.4,Math.hypot(dx,dz));hurt(p,122*s,'BLAST',dx*k,dz*k,2+4*s)}}
export function reset(p){if(p.performer?.motion?.limp)limp(p.performer,false,0);p.fallState=null;p.reason='';p.lastHurt=null}
export function tumble(p,dt){let f=p.fallState,b=p.performer,v=p.voyage;if(!f)return false
 if(!b?.at||v.seat)return false
 if(!f.started){limp(b,true);f.started=true;sound('cdn/sfx-heavy-body-thud-on-dirt.mp3',null,{gain:.6})}
 if(f.kick&&b.motion.limp&&time.now>f.start+.06){knock(b,'chest',f.kick);knock(b,'hips',f.kick.map(n=>n*.52));f.kick=null}
 if(time.now>f.until&&v.hp>0){if(!f.rising){limp(b,false,.62);f.rising=true}if(time.now>f.until+.62){p.fallState=null;return false}}
 v.hit=Math.max(0,v.hit-dt*2.2);return true}
