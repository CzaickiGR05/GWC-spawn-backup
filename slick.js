import {raycast} from 'lib/ray'
import {sound} from './heroMix'
import {inverse} from './puncture'
import {level} from 'lib/water'
export const schema={hot:'f32'},local=true,pointerEvents='none',vertexCount=6
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export const shader=`struct VertexOutput{at:vec3f,q:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{let p=array<vec2f,6>(vec2f(-.5,-.5),vec2f(.5,-.5),vec2f(.5,.5),vec2f(-.5,-.5),vec2f(.5,.5),vec2f(-.5,.5))[v.vertexIndex%6u];return VertexOutput(toWorld(vec3f(p.x,0.,p.y),k),p*2.);}
fn fragment(c:VertexOutput)->vec4f{
 let a=atan2(c.q.y,c.q.x+.00001);let d=length(c.q)+.065*sin(5.*a)+.04*cos(9.*a)+.02*sin(16.*a);
 let v=normalize(camera.at-c.at);let sheen=pow(1.-abs(dot(v,c.normal)),2.);
 let waves=sin(9.*c.q.x+sin(7.*c.q.y))*.35+sin(15.*c.q.y+4.*c.q.x)*.19;
 let film=.5+.5*cos(vec3f(0.,2.,4.)+d*16.+waves*2.+v.y*5.);
 let rim=smoothstep(.65,.82,d);let glow=slick_hot(c.thing);
 let band=pow(.5+.5*cos(7.*c.q.x+4.*c.q.y+waves+v.x*3.),5.);
 let skyTint=vec3f(.042,.084,.135)*(.29+.58*sheen+.68*band+.85*rim);
 let iridescence=film*vec3f(.089,.05,.115)*(.15+.55*rim+band*.37);
 let lip=vec3f(.16,.23,.29)*smoothstep(.79,.829,d)*(.44+.56*band);
 return vec4f(skyTint*.083+iridescence*.095+lip*.15+vec3f(.33,.048,.002)*glow*(1.-rim),.97*(1.-smoothstep(.824,.85,d)));}`
const caps={0:[-1.006,1.06,1.35],1:[-1.61,1.51,3.38],8:[-.806,.66,1.1],16:[-.76,.94,.65],24:[-.154,.81,-.25],26:[-.215,.596,.54],30:[-1.022,1.06,1.13]}
export function punctureTank(t,h,direct){let a=t.at,k=t.motorArt,c=caps[k];if(!a||!c||t.traffic||t.oilSpent)return
 let [x,y,z]=inverse(t.rotation,h.x-a.x,h.y-a.y,h.z-a.z)
 let engine=k===24&&y>.21&&y<.69&&Math.abs(z+.06)<.38||k===26&&y>.19&&y<.62&&Math.abs(z-.41)<.29
 if(!engine&&!direct&&Math.hypot(x-c[0],y-c[1],z-c[2])>.235)return
 t.oilSpent=true;t.leaking={start:time.now,next:0,point:engine?[Math.sign(x||1)*.19,.37,k===24?0:.41]:c}
 sound('cdn/sfx-hot-steam-hiss.mp3',t,{gain:.42,rate:.68})}
function limitOil(t){return t?.motorArt===26?.32:t?.motorArt===24?.39:.55}
function pour(t,f,now){let a=t.at,[u,v,w]=f.point,side=Math.sign(u),r=t.rotation,c=Math.cos(r.y),s=Math.sin(r.y),x=a.x+u*c+w*s,z=a.z+w*c-u*s,y=a.y+v+u*Math.sin(r.z)-w*Math.sin(r.x),space=a.space
 let X=x+side*.24*c,Z=z-side*.24*s
 let h=raycast([space,X,y+.08,Z],[0,-1,0],4,o=>o===t||o.at?.parent===t||!!o.player||o.rolling!==undefined||o.coach!==undefined)
 if(!h||h.ny<.66||h.y<level(space,X,Z))return
 let fall=Math.sqrt(2*Math.max(.04,y-h.y)/10)
 spawn({passable:true,at:[space,x,y,z],rotation:[0,0,0],size:[.026,.085,.026],color:[.15,.02,65],strikeFX:{shape:5,life:fall,speed:[side*c*.24/fall,0,-side*s*.24/fall]},ends:now+fall})
 if(now-f.start<fall)return
 let o=f.pool
 if(!o?.at||Math.hypot(X-o.at.x,Z-o.at.z)>.92){o=f.pool=spawn({at:[space,X,h.y+.038,Z],size:[.12,.01,.1],rotation:[Math.atan2(h.nz,h.ny),0,-Math.asin(h.nx)],slick:{},passable:true,ends:now+70});o.slickRadius=.08;o.source=t;return}
 o.slickRadius=Math.min(limitOil(t),Math.sqrt(o.slickRadius**2+.005));o.size=[2.36*o.slickRadius,.01,2*o.slickRadius]}
export function spark(h){let now=time.now
 for(let o of having('slick','at')){let a=o.at;if(o.litOil||a.space!==(h.space||mainCamera.at.space))continue
 let [x,y,z]=inverse(o.rotation,h.x-a.x,h.y-a.y,h.z-a.z);if(Math.abs(y)>.23||Math.hypot(x,z*1.18)>o.slickRadius*1.06)continue
 o.litOil=now;o.ends=now+8; sound('cdn/sfx-fiery-dragon-fireball-whoosh.mp3',o,{gain:.81,rate:.79})}}
export function oilStep(dt,wound){if(!dt)return;let now=time.now
 for(let o of having('filler'))if(!o.at?.parent?.at)destroy(o)
 for(let t of having('motorArt','at')){let c=caps[t.motorArt];if(!c||t.traffic||t.ruined)continue
 if(!t.fuelLid)t.fuelLid=spawn({at:[t,...c],filler:true,rotation:[0,-1.571,0],passable:false})
 let f=t.leaking;if(f&&now-f.start<(t.motorArt===26?1.65:2.6)&&now>=f.next){f.next=now+.055;pour(t,f,now)}}
 for(let o of having('slick','at')){let cap=limitOil(o.source);if(o.slickRadius>cap){o.slickRadius=cap;o.size=[2.36*cap,.01,2*cap]}if(o.at.space===9&&!o.deckFit){let a=o.at
 for(let road of near(a,20,'lakePart','size')){if(road.lakePart!==2)continue
 let [x,y,z]=inverse(road.rotation,a.x-road.at.x,a.y-road.at.y,a.z-road.at.z)
 if(Math.abs(x)>road.size.x*.5+.08||Math.abs(z)>road.size.z*.5+.08||Math.abs(y-road.size.y*.5)>.26)continue
 a.y+=road.size.y*.5-y+.014;o.rotation=[road.rotation.x,road.rotation.y,road.rotation.z];o.deckFit=true;break}
 if(!o.deckFit){a.y+=.035;o.deckFit=true}}if(!o.litOil)continue
 let a=o.at,age=now-o.litOil,k=Math.min(1,age*3,(o.ends-now)*.72);o.slick.hot=k
 if(o.nextFlame>now)continue;o.nextFlame=now+.16
 for(let j=0;j<4;j++){let theta=j*2.4+age*6,r=j?.67*o.slickRadius*k:0
 spawn({damage:{},passable:true,at:[a.space,a.x+r*Math.cos(theta),a.y+.07,a.z+r*.83*Math.sin(theta)],color:[.81,.18,49],...(j?{}:{'light/lamp':{intensity:6*k,range:5,castShadow:false}}),'fx/emit':{fire:1.35*k,smoke:j?.09:.54,out:Math.min(.4,o.slickRadius*.52),push:[0,1.55,0],lasts:.52},ends:now+.19})}
 for(let t of near(a,5,'motorArt')){if(t.ruined||t.fuse||Math.abs(t.at.y-a.y)>1.7)continue;let [x,y,z]=inverse(t.rotation,a.x-t.at.x,a.y-t.at.y,a.z-t.at.z),bike=t.motorArt===24||t.motorArt===26;if(Math.hypot(Math.max(0,Math.abs(x)-(bike?.25:1)),Math.max(0,Math.abs(z)-(bike?.85:2.25)))>o.slickRadius)continue
 t.heat=(t.heat||0)+4*k;wound(t,1.1,z,x,.52)}
 }}
