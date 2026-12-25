import {equipped} from './outfits'
import {helen} from './helen'
import {raycast} from 'lib/ray'
const {sin,cos,min,max,hypot,PI}=Math
export function matriarch(at,r,skin){let o=spawn({at,rotation:[0,r,0],passable:true,fitting:true});o.lookSlot=skin?.slot||1;o.helenStudio=true;o.bits=[];pose(o,null,.016);return o}
function pose(o,p,dt){if(!o.satinReady){for(let b of o.bits.splice(0))destroy(b);o.satinReady=true}let i=0,t=time.now,j=p?.elasticState||{},m=p?.motion.move,v=p?.voyage,seat=v?.seat,air=m?.airborne&&!seat,speed=m&&!seat?hypot(m.x,m.z):0,run=min(1,speed/5),cycle=o.phase=(o.phase||0)+speed*dt*2.43,q=sin(cycle)*run,um=max(0,(j.um||0)-t),glide=o.glide=(o.glide||0)+((um>.8||j.glide?1:0)-(o.glide||0))*(1-Math.exp(-dt*12)),u=j.end>t?1-(j.end-t)/j.len:0,h=sin(PI*u)**3,k=j.combo,zip=max(0,(j.zip||0)-t),land=max(0,(j.land||0)-t)*2,em=j.em>t?j.g:-1,fid=(p&&!run&&!seat&&!air&&em<0&&!u&&t%7<2)?Math.floor(t/7)%3:-1,w=sin(PI*(t%2)/2),idle=sin(t*2.4),y=seat?.76:.91-.22*land-.035*run-.1*(j.ready?1:0)+.009*idle+(um?1.25*sin((3-um)*PI/3):0)
 let slot=p?equipped(p,helen).slot:o.lookSlot||1
 let wind=run*.58+glide*.64+h*.37+land*.45+(air?.28:0)
 o.drag=(o.drag||0)+(wind-(o.drag||0))*(1-Math.exp(-7*dt))
 function bit(n,x,y,z,X=0,Y=0,Z=0,a=1,b=1,c=1){n+=16*(slot-1);let obj=o.bits[i++]??=spawn({stretch:n,passable:true,at:[o,x,y,z],rotation:[0,0,0],size:[1,1,1]});if(obj.stretch!==n)obj.stretch=n;if(n%16!==3&&n%16!==4&&obj.satin)delete obj.satin;obj.at=[o,x,y,z];obj.size=[a,b,c];obj.rotation=[X,Y,Z];return obj}
 function bend(n,A,B,C,s){let obj=bit(n,...A);let d=P=>P.map((x,i)=>x-A[i]);obj.satin={slot,joint:d(B),tip:d(C),leg:n===4,side:s}}
 let rest=(!seat&&!air&&!um&&!zip&&!emergency()&&em<0)?1-run:0
 function emergency(){return u||j.drop||j.ready||glide>.05}
 let shift=rest*(.032+.005*idle),tilt=-.061*rest+.012*idle
 let bow=-.18*run-.23*land,twist=.13*q+(k===1?h*1.4:0),z=.45*bow
 bit(0,shift,y,0,bow,twist,tilt,1+glide*.38,1-.16*glide,1)
 let scan=.18*sin(t*.97)+(em===2?.38*sin(12*t):0);for(let n of [1,2])bit(n,shift-.58*tilt,y+.62,z-.02,.026*idle+(n===2?.04*run+(slot===2?.09*sin(cycle)*run:0):0),scan,.07*rest+.08*(fid===1?1:0))
 bit(9,0,y+.36,0,0,0,0,.001+glide*2.1,.001+glide*1.28,.001+glide*1.85)
 for(let s of [-1,1]){let b=s*q,kick=k===1&&s===1?h:0,X=.096*s,A=[X+shift,y,0],F=[X,.10+max(0,-s*cos(cycle))*run*.22+.24*+!!air+.22*land,.35*b];if(p&&!seat&&!air&&!um){let a=p.at,r=p.rotation.y,hit=raycast([a.space,a.x+X*cos(r)+F[2]*sin(r),a.y-.45,a.z-X*sin(r)+F[2]*cos(r)],[0,-1,0],.78,p);if(hit?.at?.y!=null)F[1]+=max(-.16,min(.16,hit.at.y-a.y+.9))}F[0]+=rest*(s<0?-.071:.042);F[2]+=rest*s*.068;if(seat)F=[X,.19,-.57];if(j.drop)F=[X,y-.28,.26];if(um)F=[X,y-.64,.24];F[2]-=kick*5;F[1]+=kick*1.15;let K=[(A[0]+F[0])*.5+.04*s*land,(y+F[1])*.5+(seat?.27:.02),F[2]*.55-.09-.16*run-.28*land];bend(4,A,K,F,s);bit(8,...F,kick*1.3,-s*.14*rest)
 let a=[shift-.42*tilt+s*.15*cos(twist),y+.426+s*.15*tilt,z-s*.15*sin(twist)],reach=(s===1&&(k===0||k===3)||k===2)?h:0,D=reach*(k===3?j.range:4.6),H=[s*(.237+glide*1.75),y-.116+glide*.49+.13*run+.53*reach+D*(j.pitch||0),z-.09-.24*b-D];H[0]+=shift;if(rest&&s===1&&!p || rest&&s===1&&fid<0)H=[shift+.184,y+.088,-.084];if(j.drop)H=[s*.14,y-.33,-.1];if(zip&&s===1)H=[.12,y+.76,-zip*19];if(um>.8)H=[s*.83,1.19,-(j.distance||4)+2.95];if(v?.hit>0&&!reach)H=[s*.19,y+.4,-.28];if(seat)H=[s*.15,y+.24,-.44];if((fid===1||em===1)&&!h)H=[s*.16,y+.16,-.1];if((fid===2||em===3)&&s===1)H=[.13,y+.59,-.1];if(fid===0&&s===1&&p)H[0]+=.39*w;if(em===0&&s===1)H=[.34+.11*sin(18*t),y+.88,-.14];if(em===2)H=[-s*.13,y+.33,-.2];if(j.reach>t&&s===1)H=[.17,y+.28,-.85];let last=o['arm'+s]||H;for(let l=0;l<3;l++)H[l]=last[l]+(H[l]-last[l])*(1-Math.exp(-dt*(reach?65:24)));o['arm'+s]=H;let E=[(H[0]+a[0])*.5+s*(.055+.19*sin(PI*u)),(H[1]+a[1])*.5-.08,(a[2]+H[2])*.5+.1];E[0]+=s*rest*(s===1?.084:.005);E[1]+=rest*(s===1?-.014:.079);bend(3,a,E,H,s);let g=1+reach*2;bit(slot===5&&s<0?11:7,...H,1.45*reach-.15*rest,0,-s*.19,g,g,g)}
 if(slot>=4&&slot<=6){let skirt=bit(12,shift,y,0,0,0,tilt);skirt.drape={slot,wind:o.drag,step:q,lift:seat?1:0,kick:k===1?h:0,tuck:j.drop||um||air||land>.12?1:0}}
 if(slot===4||slot===6){let cloth=bit(13,shift,y,0);cloth.chiffon={veil:slot===4,wind:o.drag,seat:!!seat}}if(o.bits.length>i){for(let rem of o.bits.splice(i))destroy(rem)}
}
export function step(dt){for(let o of having("fitting"))if(o.helenStudio)pose(o,null,dt);for(let p of having('player','voyage')){let v=p.voyage,o=p.mother;if(v.hero!==25||!v.inGame||p.crossing){if(o){for(let x of o.bits)destroy(x);destroy(o);p.mother=null;p.elasticState=null}continue}if(!o)o=p.mother=matriarch([p,0,-.9,0],0);o.helenStudio=false;o.at=v.seat?.motorArt===8?[v.seat,-.42,.08,.123]:[p,0,v.seat?-.54:-.9,0];pose(o,p,dt)}}
