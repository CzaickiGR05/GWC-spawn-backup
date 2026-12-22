import {build,material} from 'lib/mesh'
import {column} from './land/ground'
import {sound} from './heroMix'
export {attributes} from 'lib/mesh'
export const schema='u8',bounds=420
export const surfaces={tura:'cdn/texture-weathered-golden-desert-limestone.png.pbr.json',basaltG:'cdn/texture-charcoal-blue-grey-roof-slate-shingles.png.pbr.json'}
export const shader=material(surfaces).replace('return Painted_(',`if(giza(c.thing)==1.){let q=c.at.xz-vec2f(-5200.,6000.);let i=floor((c.at.y-12.+.001)/.68);let p=select(q.y,q.x,abs(q.y)>abs(q.x));let u=p/1.72+.577*i;let v=fract((c.at.y-12.)/.68);let seam=min(abs(fract(u)-.5)*1.72,min(v,1.-v)*.68);color=(color+.12)*vec3f(1.22,.96,.68)*(.88+.12*sin(floor(u+.5)*31.+i*52.)-.54*exp(-seam*42.));}return Painted_(`)
export function plateau(){function put(giza,x,y,z,s=1,a=0){spawn({ny:true,giza,at:[7,x-5200,y,z+6000],rotation:[0,a,0],size:[s,s,s],passable:false,"physics/body":{kinematic:true,shape:"mesh"}})}
put(1,0,12,0);put(2,0,12,0);put(3,0,12,0);put(4,0,12,0)
for(let s of [-1,1]){for(let z of [123,102,80,58,36])fire(s*(z===123?7:4),1,z);for(let [x,y,z] of [[6,0,-6],[10,3,-16],[16,2,10],[19,3.4,-6],[9,5,-23]])fire(x*s,y,z);for(let z of [137,151,166])put(6,s*16,12,z,1.24)}
function fire(x,y,z){put(5,x,y+12,z);spawn({ny:true,passable:true,at:[7,x-5200,13.56+y,z+6000],color:[.88,.17,68],'fx/emit':{fire:1.3,glow:2,push:[0,1,0],lasts:.78},'light/lamp':{range:17,intensity:165,castShadow:false}})}
for(let [x,z,s] of [[-530,-490,.86],[-795,-330,.54],[570,-670,.68],[790,338,.41]])put(7,x,column(x-5200,z+6000,7)-19,z,s)
for(let i=1;i<360;i++){let r=230+i*127%945,a=i*2.4,x=r*Math.cos(a),z=r*Math.sin(a);put(i%6?8:6,x,column(x-5200,z+6000,7)-.7,z,i%6?1+11*(i*.717%1):.7+i%7*.21,a)} }
export function mesh(m,l,t){build(m,g=>{
let k=t.giza,L=[.86,.066,76],K=[.36,.019,250],G=[.68,.115,71],B=[.24,.03,42],D=[.66,.064,72],W=[.96,.155,77],{sin,cos,PI}=Math
function c(a){g.color(...a);g.surface(a===L||a===D?'tura':a===K?'basaltG':null,3);g.roughness(a===K?.37:.83);g.metalness(a===G?.65:.04);g.emissive(...a,a===W?5:0)}function box(a,x,y,z,w,h,d,e=0){c(a);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],e)}function ball(a,x,y,z,w,h,d){c(a);g.sphere([x,y,z],[w,h,d],24)}function line(a,p,r){c(a);g.tube(p,r,14)}function cyl(a,x,y,z,r,h,b=r){c(a);g.cylinder([x,y,z],[x,y+h,z],r,b,24)}let sides=[-1,1]
if(k===1||k===7){let n=k===1?200:40;for(let i=0;i<n;i++){let r=116-114*i/n,y=(i+.5)*136/n,h=136/n;if(k===7||i>18){for(let s of sides){box(L,0,y,s*(r-.7),2*r,h,1.4);box(L,s*(r-.7),y,0,1.4,h,2*r-2.8)}}else{box(L,0,y,-r+.7,2*r,h,1.4);for(let s of sides){box(L,s*(r-.7),y,0,1.4,h,2*r-2.8);box(L,s*(r+5)/2,y,r-.7,r-5,h,1.4)}}}box(L,0,135,0,6,2,6);return}
if(k===2){box(L,0,.064,3,64,.18,56);box(L,0,.064,76,10,.18,92);box(L,0,9,72,12,1,98);box(D,0,20,-32,66,40,2);box(D,0,36,-4,64,2,58)
for(let s of sides){box(L,s*5.55,4,72,1.1,9,98);box(D,s*32,18,-4,2,37,58);box(D,s*18,17,24,26,36,2);box(D,s*2.6,22,24,5.2,27,2)
for(let i=0;i<16;i++){box(L,s*(12+i*.67),.28*i+.14,2, .68,.28*i+.28,43,.025);if(!i)box(D,s*26,2,0,10,4.8,46);if(!s||s===1)box(L,0,.28*i+.14,-9-i*.67,44,.28*i+.28,.68,.025)}if(s>0)box(D,0,2,-25,46,4.8,11)
for(let i=0;i<7;i++)box(D,s*(31-i*1.9),24+i*1.6,-4,4,2,57,.08)
for(let z=26;z<118;z+=9){box(D,s*4.76,4,z,.6,9,1,.08);if(s>0)box(D,0,8,z,10,1,1,.1)}
for(let j=0;j<11;j++)box(L,s*8,1+j*2,118,6,2,8,.09)
for(let j=0;j<5;j++){let z=122.15,x=s*(6+j);for(let i=0;i<14;i++){let y=i*1.31+1;line(D,[[x-.32,y,z],[x,y+.66,z],[x+.32,y,z]],.067);box(D,x,y-.21,z,.52,.09,.18)}}
for(let i=0;i<14;i++)ball(L,s*(10.9+.35*sin(i)),.03,20-i*2.1,1.6,.31+.22*sin(7*i),2.4)
}box(L,0,16,118,12,14,8,.15);for(let i=0;i<4;i++)box(D,0,22+i*.65,118,24+i, .64,10+i,.12);ball(G,0,17,122,2.2,2.2,.54);for(let s of sides)for(let j=0;j<18;j++)line(G,[[s*1.5,17,122.4],[s*(2+j*.47),16+j*.14,122.4]],[.34,.13]);return}
// STATUES
if(k===3){function bust(x,s){g.save();g.translate(x,4,-25);g.scale(s,s,s);ball(K,0,4,0,9,6,5);ball(K,0,12,0,5,6,5);ball(K,0,10,2,4,4,3.4);for(let j of sides){for(let i=0;i<8;i++)line(K,[[j*(2+i*.41),16-i*.23,2],[j*(4+i*.32),10,2],[j*(4+i*.41),0,4]],.46);line(K,[[j*.45,12,5.2],[j*2,12.5,5],[j*3.7,12.5,4]],[.14,.31,.08]);ball(B,j*1.75,11.65,5,1.05,.29,.31);line(G,[[j*.7,11.4,5.2],[j*2,11.27,5.2],[j*3.5,11.6,4]],.074);line(K,[[j*4,14,0],[j*7,18,0],[j*7,21,0],[j*4,26,0],[j*5,29,0]],[2,1.3,.85,.45,.04])}line(K,[[0,12,5],[0,10.3,5.7],[0,10,5]],[.41,.78,.66]);for(let i=0;i<2;i++)ball(K,0,9-i*.38,5.34,1.32,.24,.26);for(let i=0;i<17;i++)cyl(i%5?K:G,0,i*.4,5,1,.39);ball(G,0,21,0,5,5,.72);for(let i=0;i<4;i++)cyl(i===1?G:K,0,14+i*.46,0,5.43-i*.11,.46);g.restore()}bust(0,1);bust(-19,.8);bust(-27,.53);ball(K,19,11,-23,4,9,5);ball(K,19,19,-21,3.7,4,4);line(K,[[19,19,-19],[18,18,-14],[18,15,-14]],[2,1.4,.1]);for(let s of sides){ball(G,19+s*2,20,-18,.5,.49,.6);for(let j=0;j<3;j++)for(let i=0;i<15;i++){let x=19+s*(3+i*.61);line(K,[[19+s*2,14,-20+j],[x,16+i*.76,-19+j],[x+s*1.2,10+i*.86+j*2,-19+j]],[.54,.84,.07])}}}
if(k===4)for(let j=0;j<3;j++){let x=-13-j*.69,y=1.5+j*.29;box(D,x,y-.45,4,.72,.9,8);for(let i=0;i<19;i++){let z=.4+i*.4;box(K,x,y+.05,z,.29,.1,.29);cyl(K,x,y,z,.1,.59,.15);ball(K,x,y+.72,z,.14,.18,.13);for(let s of sides)line(G,[[x+.09,y+.52,z+s*.1],[x+.14,y+.32,z-s*.08]],.02)}}
if(k===5){cyl(B,0,-.65,0,.48,1.54,.23);cyl(B,0,.8,0,.25,.46,.78);cyl(G,0,1.23,0,.8,.1);for(let i=0;i<11;i++)line(W,[[sin(i)*.43,1.3,cos(i)*.43],[sin(i)*.28,1.7,cos(i)*.27],[sin(i)*.24,2+.45*sin(i*7),0]],[.23,.14,.01])}
if(k===6){for(let i=0;i<8;i++)cyl(i%3?L:D,0,i*.96,0,1.19-i*.047,.95,1.13-i*.047);cyl(L,0,7.6,0,.9,.84,1.55);box(D,0,8.56,0,3,.4,3)}if(k===8){for(let i=0;i<6;i++)box(D,sin(i),i*.19,cos(i),2-i*.17,.64,1.55,.21)}
},surfaces,undefined,l)}
let air,echo,coal,rim
export function step(dt){for(let hero of having("voyage","motion/move")){let b=hero.at;if(b.space!==7||hero.voyage.seat)continue;let u=Math.abs(b.x+5200),v=b.z-6000,r=Math.max(u,Math.abs(v));if(r>117||v>0&&u<11&&b.y<36||b.y<49&&r<64)continue;let floor=13.58+.68*Math.min(199,Math.floor((116-r)/.57));if(r<=116&&b.y<floor&&b.y>floor-3){b.y=floor;hero.motion.move.vy=Math.max(0,hero.motion.move.vy)}}let p=mainCamera?.eye?.own,a=p?.at,inside=a?.space===7&&Math.hypot(a.x+5200,a.z-6000)<1660
 if(!inside&&!air)return
 if(!air){air=sound('cdn/sfx-soft-dry-desert-wind-loop.mp3',null,{gain:0,loop:true});echo=sound('cdn/sfx-deep-vast-echoing-stone-temple-room-tone-loop.mp3',null,{gain:0,loop:true});coal=sound('cdn/sfx-crackling-campfire-loop.mp3',null,{gain:0,loop:true})}
 let f=inside?Math.min(1,Math.max(0,(6119-a.z)/14),Math.max(0,(6116-a.y-a.z)/6),Math.max(0,(112-Math.abs(a.z-6000)-a.y*.65+20)/8),Math.max(0,(116-Math.abs(a.x+5200)-a.y*.8)/8)):0
 for(let [o,g] of [[air,inside?.32*(1-f):0],[echo,.43*f],[coal,.29*f]])o.gain+=(g-o.gain)*Math.min(1,dt*4)
 if(f&&p.voyage.hero===9){if(!rim)rim=spawn({fitting:true,passable:true,at:[7,0,0,0],color:[.91,.025,240],'light/lamp':{range:3,intensity:3,castShadow:false}});rim.at=[7,a.x-.44*Math.sin(p.rotation.y),a.y+.54,a.z-.44*Math.cos(p.rotation.y)]}else if(rim){destroy(rim);rim=null}
}
