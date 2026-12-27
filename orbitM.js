import {X,Y,Z} from './orbitSite'
import {caps} from './mRock'
import {sound} from 'lib/sound'
let hull=[],inside=[],jets=[],glass=[],loose=[],globes=[],rings=[],low=false,scan=0,over=false,bed,wind,warp,ride
const cue=spawn({text:'',style:'display:none',press:{}}),sites=[[960,-1150,598,'Brotherhood • Asteroid M'],[0,0,54,'Return to Earth'],[-6,0,11,'Gravity modulator'],[0,0,-124,'Scan Earth-1205'],[0,0,-54,'Shield + overdrive'],[11,0,12,'Lift • Magnetic Core'],[11,-16,12,'Lift • Sanctuary'],[0,-16,0,'Shield + overdrive']]
function at(x,y,z){return [7,X+x,Y+y,Z+z]}
function put(list,k,x,y,z,solid=false,size=[1,1,1]){let b=spawn({at:at(x,y,z),rotation:[0,0,0],size,...(solid?{"shape/box":true}:{}),passable:!solid,mRock:k});list.push(b);return b}
function build(){put(hull,1,0,0,0);for(let [x,z,r] of caps){let b=spawn({at:at(x,0,z),size:[r,r,r],mPane:0,passable:true});glass.push(b);hull.push(b)}for(let x of [-35,35])jets.push(put(hull,7,x,-73,0));for(let [x,y,z] of sites.slice(0,2))put(hull,4,x,y,z)
function deck(x,y,z,w,d){return put(hull,10,x,y-.51,z,true,[w,1,d])}deck(0,0,132,96,200);deck(0,0,-74,14,66);deck(0,-16,0,54,46);deck(0,0,0,82,14);deck(0,-.01,0,59,59)
for(let [x,z,r] of caps)for(let i=-Math.floor(r/2);i<r/2;i++){let w=Math.sqrt(Math.max(0,r*r-(2*i+1)**2));if(w)deck(x,0,z,w*2,2.02)}
for(let s of [-1,1]){deck(33*s,-16,0,13,8);deck(65*s,0,0,8,8);let b=deck(49*s,-8,0,34,8);b.rotation.z=s*.49}
}
function stream(){put(inside,2,0,0,0);for(let [x,y,z] of sites.slice(2))put(inside,3,x,y,z,true);for(let z of [0,-115]){globes.push(put(inside,5,0,5,z));rings.push(put(inside,6,0,5,z))}for(let s of [-1,1])for(let j=0;j<12;j++){let y=j<6?-16:0,x=s*(6+j%3*3),z=j<6?j*5-14:40+j*3,b=put(inside,11+j%4,x,y+.7,z,true);b.isMetallic=true;b.base=Y+y+.7;loose.push(b)}for(let x of [-17,17])for(let z of [-13,0,13])put(inside,9,x,-8,z)
for(let j=0;j<7;j++)put(inside,10,0,j*.27+.13,-17,true,[14-j,.26,10-j]);put(inside,10,0,3,-17,true,[3,2,2])}
function wipe(list){for(let o of list)destroy(o);list.length=0}
export function step(dt){cue.style='display:none';for(let p of having('voyage','walk'))if(p.player===me){let v=p.voyage,a=v.seat?.at||p.at,x=a.x-X,y=a.y-Y,z=a.z-Z,t=time.now,d=Math.hypot(x,y,z),active=v.inGame&&a.space===7
p.orbitLow=active&&low&&d<245&&y>-35
if(!active){wipe(hull);jets=[];glass=[]}if(active&&!hull.length)build();if(active&&d<420&&!inside.length)stream();if((!active||d>475)&&inside.length){wipe(inside);globes=[];rings=[];loose=[];bed?.stop(.5);wind?.stop(.5);bed=wind=null}
if(!active)continue
if(inside.length){if(!bed){bed=sound('cdn/sfx-deep-pressurized-metallic-space-station-hum-loop.mp3',null,{loop:true});wind=sound('cdn/sfx-howling-high-altitude-wind-loop.mp3',null,{loop:true})}let indoor=caps.some(([u,w,r])=>Math.hypot(x-u,z-w)<r&&y<r*.7),fade=Math.min(1,Math.max(0,(420-d)/180));wind.gain=fade*(indoor?.03:.28);bed.gain=fade*(over?.6:indoor?.34:.18)
for(let b of globes)b.rotation.y+=dt*(scan>t?.7:.08);for(let b of rings){b.rotation.y+=dt;let f=scan>t?1:.001;b.size=[f,f,f]}for(let [i,b] of loose.entries())if(b.at&&!b.lifted)b.at.y=b.base+(low?1.2+.69*Math.sin(t+i):0)
for(let b of glass)if(b.mPane!==Number(over))b.mPane=Number(over);for(let j of jets)j.size.y=(over?2:1)+.08*Math.sin(t*15)}
if(v.mode!==3||v.seat)continue
let floor=caps.some(([u,w,r])=>Math.hypot(x-u,z-w)<r)||Math.abs(x)<7&&z<-30&&z>-120||Math.abs(x)<48&&z>=32&&z<=232
if(!ride&&floor&&y>-2.4&&y<p.size.y*.5-.02&&p.motion.move.vy<=0){p.at.y=Y+p.size.y*.5;p.motion.move.vy=0;p.motion.move.airborne=false}

if(ride){let u=Math.min(1,(t-ride.t)/2);p.at=at(11,ride.from+ride.delta*u+1.35,13.6);if(ride.platform)ride.platform.at.y=Y+ride.from+ride.delta*u+.08;p.motion.move.vy=0;if(u===1)ride=null;continue}
if(warp){if(t>=warp.end){let [u,h,w]=sites[warp.to];p.at=at(u,h+1.33,w+1);p.motion.move.x=p.motion.move.z=p.motion.move.vy=0;mainCamera.eye.look.turn=0;warp=null}continue}
let i=sites.findIndex(([u,h,w])=>Math.hypot(x-u,y-h-1,z-w)<4.6);if(i<0)continue;let [u,h,w,label]=sites[i];cue.style='position:absolute;bottom:25%;left:50%;transform:translateX(-50%);padding:16px 21px;background:#1c1035ef;border:1px solid #cc8aff;border-bottom:3px solid #db245c;color:white;font:800 13px Arial;white-space:nowrap;z-index:14';cue.text=(pointer.touch?'TAP':v.padCheck.label?'△':'E')+'   /   '+label+(i===2?low?' ON':' OFF':i===4||i===7?over?' ON':' OFF':'');if(!v.use.pressed&&!cue.press.pressed)continue
sound('cdn/sfx-deep-electric-magnetic-shockwave-steel-clatter.mp3',p);if(i<2){warp={end:t+.48,to:1-i};for(let [xx,yy,zz] of sites.slice(0,2))spawn({at:at(xx,yy,zz),mRock:8,passable:true,ends:t+.94})}else if(i===2)low=!low;else if(i===3){scan=t+14;if(v.hero===30)sound('cdn/value.23b85f9b243970236908caa0703ac4f00cacf2bb6d20e52e17183e1bf04578d7.mp3',null,{group:'voice'})}else if(i===5||i===6)ride={t,from:h,delta:i===5?-16:16,platform:spawn({at:at(11,h,13.6),mRock:4,passable:true,ends:t+2.1})};else over=!over
}}
