import {sound} from 'lib/sound'
import {byId} from './fleet'
export const schema={burn:'f32',wear:'f32'},local=true
export function wound(t,n,z,side=0,y=1){if(!t?.at||t.motorArt===undefined||t.ruined)return
let boat=byId.get(t.motorArt).sea,critical=boat?z>.6&&y<2.3:z<-.75&&y<1.48||z>1.36&&y<1.18
if(!boat&&y<.69&&Math.abs(side)>.7)t.flat=side>0?1:-1
t.harm=Math.min(100,(t.harm||0)+n*.48);t.heat=(t.heat||0)+(critical?n:n*.08);if(!t.damage)t.damage={wear:t.harm/100};else t.damage.wear=t.harm/100
if(t.heat>=95&&!t.fuse)t.fuse=time.now+1.65}
export function hitRide(t,h,n){if(t?.rolling!==undefined)t=t.at.parent;if(t?.motorArt===undefined)return false;let dx=h.x-t.at.x,dz=h.z-t.at.z,c=Math.cos(t.rotation.y),s=Math.sin(t.rotation.y);wound(t,n,dx*s+dz*c,dx*c-dz*s,h.y-t.at.y);return true}
export function step(dt){for(let t of having('motorArt','damage')){if(!t.heat||t.depth>.7)continue;let b=t.at,x=b.x,y=b.y+1,z=b.z
if(t.fuse&&!t.ruined&&time.now>t.fuse){t.ruined=true;t.damage.burn=1;t.blazing=time.now+9;sound('cdn/sfx-massive-explosion-boom.mp3',t,{gain:1.7});for(let p of having('voyage'))if(p.player===me&&Math.hypot(p.at.x-x,p.at.z-z)<19)p.impactTime=time.now
for(let i=0;i<96;i++){let a=i*2.4,r=3+Math.random()*8;spawn({passable:true,at:[1,x,y,z],rotation:[a,a,0],color:i%3?[.87,.19,54]:[.26,.04,60],size:i%3?[.03,.04,.39]:[.24,.18,.13],strikeFX:{shape:i%3?1:5,life:1.4,speed:[Math.sin(a)*r,3+Math.random()*11,Math.cos(a)*r]},ends:time.now+1.4})}
spawn({damage:{},passable:true,at:[1,x,y,z],color:[.89,.16,60],'light/lamp':{range:19,intensity:145},'fx/emit':{fire:12,smoke:4,glow:.8,out:9,push:[0,7,0],lasts:1.3},ends:time.now+.38});for(let i=0;i<15;i++){let a=i*2.4;spawn({damage:{},billow:{seed:a},passable:true,at:[1,x+1.6*Math.cos(a),y+i*.16,z+1.6*Math.sin(a)],size:[3,3,3],ends:time.now+.93})}}
if((t.heat>32||t.harm>55)&&(!t.ruined||t.blazing>time.now)&&time.now>(t.puff||0)){t.puff=time.now+.17;spawn({damage:{},passable:true,at:[1,x,y,z],color:[.79,.19,48],'fx/emit':{fire:t.fuse?3:0,smoke:1.3,out:1.1,push:[0,3,0],lasts:2},ends:time.now+.2})}}
for(let o of having('billow','damage')){o.billow.phase=1-(o.ends-time.now)/.93;o.at.y+=dt*3}}
