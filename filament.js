import {equipped} from './outfits'
import {bacteria} from './spores'
import {hiss} from './spores'
import {raycast} from 'lib/ray'
const {sin:S,cos:C,max,min,abs}=Math
export function stalk(at,r,skin){let o=spawn({at,rotation:[0,r,0],fitting:true,passable:true});o.stalk=true;o.bits=[];o.cut007=skin?.slot||1;return o}
function pose(o,p,d){let slot=o.cut007,voxel=slot===3,prop=voxel?'wireCube':slot===2?'bramble':'hypha',t=time.now,j=p?.germ||{},b=p?.voyage.seat,q=b?.48:1,m=p?.motion.move,u=b?0:min(1,Math.hypot(m?.x||0,m?.z||0)/8),air=!b&&m?.airborne?1:0,e=j.em>t?j.sign:-1,T=e===2?0:t,h=j.end>t?S(3.14*(j.end-t)/j.len):0,U=j.lock>t?min(1,(j.lock-t)*4):0,L=j.roll>t&&j.freeze<t?1:0,f=j.freeze>t?1:0,a=o.sporeCycle=(o.sporeCycle||0)+d*u*10,w=S(a)*u,drop=j.down?1:0,i=0
function put(id,P,x,y,z,X=0,Y=0,Z=0,l=1){let v=o.bits[i++]??=spawn({at:[P,0,0,0],rotation:[X,Y,Z],size:[1,1,1],[prop]:id,passable:true});v.at=[P,x*q,y*q,z*q];v.size=[q,q*l,q];for(let [key,target] of [['x',X],['y',Y],['z',Z]])v.rotation[key]+=(target-v.rotation[key])*min(1,d*(id===1?43:21));return v}
let recoil=p?.voyage.hit>0?S(t*44)*.17:0,bank=p?S(p.rotation.y-(o.turn??p.rotation.y)):0;o.turn=p?.rotation.y
if(o.air&&!air)o.sporeLanding=t+.29;o.air=air;let settle=max(0,(o.sporeLanding||0)-t),root=put(3,o,0,1.28-.09*w*w-.73*settle-.12*drop,0,0,.14*w),rib=put(2,root,0,.52,.03,-.16-.46*u-.46*L-.4*h+.04*S(T*3)-(e===2?.85:0),.16*S(T*2)+h*.64*(j.combo?-1:1),.07*S(T*1.7)+bank+recoil+(e===3?.16*S(t*36):0)),snap=T%3.19<.26?1:0
if(snap&&p&&!o.snap){o.target=.94;for(let v of near(p,13,'velocity'))if(v!==p&&Math.hypot(v.velocity.x,v.velocity.z)>.3){o.target=S(Math.atan2(p.at.x-v.at.x,p.at.z-v.at.z)-p.rotation.y);break}}o.snap=snap
put(1,rib,0,.751,-.091,.16+.09*S(T*9),snap*(o.target||1)+.11*S(T*6),.12*S(T*4)+.74*f+(e===0?.85:0))
for(let s of [-1,1]){let right=s>0,hit=j.combo===2||right===(j.combo===0)?h:0,cast=right&&j.cast>t?S((j.cast-t)*4):0,raise=e===1?2.54+.12*S(t*35):e===0&&right?2:0,len=right?1.24:1.02,P=rib;for(let k=0;k<3;k++){P=put(k?5:4,P,k?0:s*.374,k?-.54*len:.52,0,k?(b?k===1?1.4:-.6:.12*S(T*4-k)+hit*.27):b?.46:.17+s*w*.76+hit*1.65+cast*1.58+L+.68*drop+(p?.mi6?.vault>t?2:0),k?0:-s*hit,k?s*.08*S(T*3+k):s*(.15+raise+U*1.32+.9*air+.37*hit+.31*u),len)}for(let n=-2;n<=2;n++)if(!voxel||n%2===0)put(6,P,0,-.54*len,0,n*.38,0,s*(.24*S(T*4+n)+n*.26))
let leg=put(4,root,s*.19,-.08,0,b?1.45:.33+s*w*.68+.88*air,.08*s,s*.17),shin=put(5,leg,0,-.54,0,b?-1.48:-.48-max(0,s*C(a))*.84*u-.87*air,0,-s*.24,1.2);put(8,shin,0,-.644,0,.16);let loose=put(7,rib,s*.254,.48,0,.39*S(T*3+s));put(7,loose,.068,-.29,.026,.4*S(T*3+s-.8))}
if(!p||b)return;let step=Math.floor(a/Math.PI);if(step!==o.last&&!air&&u>.1){hiss(0,p,.08+.25*u);let x=(step%2?.27:-.27);spawn({at:[p.at.space,p.at.x+x*C(p.rotation.y),p.at.y-1.385,p.at.z-x*S(p.rotation.y)],rotation:[0,p.rotation.y,0],hypha:11,passable:true,ends:t+3})}o.last=step
if(!(o.poll>t)){o.poll=t+.5;let hum=u<.03&&raycast([p.at.space,p.at.x,p.at.y,p.at.z],[0,1,0],7,p);if(hum&&!o.hum)o.hum=hiss(11,p,.038);if(!hum&&o.hum){o.hum.stop(.2);o.hum=null}}}
export function step(d){for(let o of having('fitting'))if(o.stalk&&!o.live){
 // Discard interrupted portrait rigs from the old in-frame assembly.
 if(o.bits.length>0&&o.bits.length<(o.cut007===3?25:29)){for(let b of o.bits)if(b?.at)destroy(b);destroy(o);continue}
 pose(o,null,o.bits.length?d:1)
 }
 for(let b of having('hypha'))if(b.hypha===3&&b.at?.y===0)destroy(b);
 for(let p of having('walk','voyage')){for(let f of having('hypha','ends'))if(f.hypha===11){let k=min(1,max(.001,(f.ends-time.now)*1.4));f.size=[k,k,k]}if(p.fallGrid){let w=p.fallGrid,a=time.now-w.start;for(let {o,y} of w.falls)if(o.at&&!o.valeDead)o.at.y=y+(a>=3.45?0:a<2.94?-Math.min(4,13*(a-.44)):Math.min(0,18*(a-3.16))+1.2*Math.sin(3.14*Math.max(0,a-3.16)/.29));if(a>=3.45)p.fallGrid=null}let v=p.voyage,o=p.strands;if(!v.inGame||v.hero!==38||p.crossing){if(o){o.hum?.stop(.1);for(let k of o.bits)destroy(k);destroy(o);p.strands=p.germ=null;if(p.player===me&&abs(p.size.y-2.8)<.01)p.size=[.6,1.8,.6]}continue}let skin=equipped(p,bacteria);if(o&&o.cut007!==skin.slot){for(let k of o.bits)destroy(k);o.bits=[];o.cut007=skin.slot}if(!o){o=p.strands=stalk([p,0,-1.4,0],0,skin);o.live=true}if(!v.seat&&p.player===me&&abs(p.size.y-2.8)>.01)p.size=[.69,2.8,.69];o.at.y=v.seat?-.37:-1.4;pose(o,p,d)}}