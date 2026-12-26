import {sites,roads,height,deckHeight} from './atlas007'
import {sound} from 'lib/sound'
import {cueGlass,promptKey} from './interactGlass'
export const schema='bool',local=true
const all=[],inside=[],breakable=[],mirrors=[],targets=[]
let active=false,toast,deck,mirror,beam,engaged=false,leap=null,focus=null,drink=null,remaining=0,notice='',until=0,broken=new Set(),last=0,ready=false
const hint=spawn({text:'',style:'display:none',press:{}}),sides=[-1,1],{sin,cos,hypot,PI}=Math
function make(x,y,z,opt,list=all){let o=spawn({at:[15,x,y,z],station007:true,passable:true,...opt});list.push(o);return o}
function art(id,x,y,z,r=0,list=all){return make(x,y,z,{royale:id,rotation:[0,r,0]},list)}
function solid(x,y,z,w,h,d,r=0,list=all){return make(x,y+h/2,z,{passable:false,size:[w,h,d],rotation:[0,r,0],'physics/body':{shape:'box',fixed:true}},list)}
function light(x,y,z,n,r,list=all){make(x,y,z,{color:[.86,.138,71],'light/lamp':{intensity:n,range:r,castShadow:false}},list)}
function clear(L){for(let t of L)if(!t.valeDead&&t.at)destroy(t);L.length=0}
function say(s,t=2){until=time.now+t;notice=s}
function prop(i,x,y,z){let o=art(i,x,y,z);o.valeHP=15;breakable.push(o);return o}
function casino(){const [,x,z,y]=sites[2];art(1,x,y,z,0,inside);for(let s of sides){solid(x+4.4*s,y,z+3,1.04,1.2,.68,0,inside);for(let j=1;j<6;j++)solid(x+s*(15+j*10),y,z+6,1.48,.94,1.48,0,inside)}for(let s of sides){for(let j=0;j<3;j++){let X=x+s*(24+j*13);make(X,y+.065,z+21,{boulevards007:60+(j===1?3:0),rotation:[0,-s*1.43,0]},inside);solid(X,y+.06,z+21,1.91,1.48,4.62,-s*1.43,inside)}for(let j=0;j<5;j++)light(x+s*(19+j*10),y+4.33,z+11,21,7,inside)}for(let dz of [-14,-26,-36])light(x,y+5,z+dz,128,13,inside);light(x+8,y+3,z-17,88,8,inside);for(let [a,b] of [[-4,-16],[-4,-26],[4,-30],[0,-36]])solid(x+a,y,z+b,4,1.1,2,0,inside);solid(x+7,y,z-17,2.6,1.26,11,0,inside)}
function build(){active=true;make(0,-55,0,{size:[25000,110,25000],passable:false,'water/body':{clear:12,waves:[.27,.39]}})
 const [,x,z,y]=sites[2];art(0,x,y,z);art(2,x,y,z+24);solid(x,y,z-42,24,12,1);solid(x,y+9,z-24,25,19,36)
 for(let s of sides){solid(x+s*34,y,z-31,44,19,38);solid(x+8*s,y,z-9,9,9,4);solid(x+77*s,y,z-42,32,30,43);solid(x+12*s,y,z-27,.8,11,33);for(let j=0;j<6;j++){make(x+s*(16+j*11),y,z+6,{fanPalm:j%4,rotation:[0,j,0]});prop(12,x+s*(19+j*11),y,z-3)}light(x+3*s,y+4,z-4,47,9)}
 make(x,y+8.7,z-4.65,{style:'font:700 116px Georgia;letter-spacing:.105em;color:#ffe6ac;text-shadow:0 0 15px #f9b74d;',text:'CASINO ROYALE',rotation:[0,0,0]});light(x,y+3,z+24,60,10)
 roads.forEach((p,i)=>{let [a,b]=p[0];make(a,0,b,{motorway:i});if(i>=1&&i<=3){let [u,v]=p[1],d=hypot(u-a,v-b),r=Math.atan2(u-a,v-b),H=i===1?13:i===2?8:10;solid((u+a)/2,H-1.42,(v+b)/2,20,1.5,d,r);for(let s of sides)solid((u+a)/2+s*9.17*cos(r),H,(v+b)/2-s*9.17*sin(r),.33,1.17,d,r)}})
 let [,A,B]=sites[28];make(A,0,B,{motorway:90});art(17,A+66,6,B-45);solid(A+66,5,B-45,51,17,40)
 for(let i of [19,20]){let [,a,b,h]=sites[i];for(let j=0;j<3;j++)art(14,a,h+j*5,b-15-j*21);for(let j=-3;j<4;j++)prop(12,a+j*5,h,b-2)}
 for(let i of [20,11,15]){let [,a,b]=sites[i],q=0;while(height(a,b+q)>0&&q<490)q+=3;art(15,a,.7,b+q+7);solid(a,.7,b+q+7,10,.42,38);for(let j of sides)art(16,a+j*14,0,b+q+15)}
 for(let i of [5,9,10,14,21,22,23,26]){let [,a,b,h]=sites[i];for(let s of sides)for(let j=0;j<4;j++)prop(j===2?11:10,a+s*(8+j*6),h,b+3)}
 for(let i of [0,1,4,11,15]){let [,a,b,h]=sites[i];prop(4,a+7,h,b-11)}
 let [,a,b,h]=sites[15];art(4,a,h,b-10);solid(a,h,b-10,1.52,1.07,.83);let [,c,d,u]=sites[11];art(4,c,u,d-10);solid(c,u,d-10,1.52,1.07,.83);mirror=art(8,c+22,u+22,d-22);for(let i=0;i<5;i++)mirrors.push(art(7,c-7+i*3.5,u,d-20));let [,e,f,g]=sites[18];art(13,e,g+.12,f+6);solid(e,g-.4,f+6,7,.53,12)
}
function reset(){clear(all);clear(inside);clear(targets);mirrors.length=breakable.length=0;active=engaged=false;leap=toast=focus=drink=beam=null;broken.clear();until=remaining=0}
export function rangeTargets(){return targets.filter(t=>!t.valeDead&&t.at)}
export function smash007(p,x,y,z,r,only){let hit=false;for(let o of [...targets,...breakable]){if(o.valeDead||!o.at||only&&only!==o)continue;let a=o.at;if(hypot(a.x-x,a.y+1-y,a.z-z)>r+1.35&&!only)continue;let target=o.royale===5;o.valeDead=true;hit=true;sound(target?'cdn/sfx-sharp-metal-target-ping.mp3':'cdn/sfx-wooden-crate-smashing.mp3',[15,a.x,a.y,a.z],{gain:.46});for(let j=0;j<12;j++){let side=j*.53;spawn({station007:true,at:[15,a.x,a.y+.77,a.z],rotation:[side,j,1],size:[.17,.29,.08],passable:true,ends:time.now+.64,color:target?[.74,.13,75]:[.52,.11,55],strikeFX:{shape:0,speed:[cos(side)*3,1+j%5,3*sin(side)],life:.64}})}if(target){remaining--;say(remaining?'Q BRANCH   /   '+(5-remaining)+' OF 5':'Q BRANCH   /   RANGE CLEAR');if(!remaining)page.moment('Clean sweep at Q Branch')}destroy(o)}return hit}
function fire(p){let v=p.voyage,a=p.at,cam=mainCamera,dir=cam.rotation,dx=-sin(dir.y)*cos(dir.x),dy=sin(dir.x),dz=-cos(dir.y)*cos(dir.x);let best=null,dist=120,err=99
 for(let o of [...targets,...breakable]){if(o.valeDead||!o.at)continue;let b=o.at,x=b.x-cam.at.x,y=b.y+1.2-cam.at.y,z=b.z-cam.at.z,k=dx*x+dy*y+dz*z;let off=hypot(x-k*dx,y-k*dy,z-k*dz),pop=o.royale===5||o.royale===6
  if(k>0&&k<120&&off<(pop?1.62:1.28)&&off+k*.009<err){best=o;dist=k;err=off+k*.009}}
 // Near the firing desk, compensate for the over-shoulder sight offset.
 if(!best&&p.bondRoom==='MI6 Vauxhall Cross'&&dz<-.62){let lateral=2.05
 for(let o of targets){if(o.valeDead||!o.at||o.royale!==5)continue;let range=a.z-o.at.z,miss=Math.abs(o.at.x-a.x+range*dx/dz);if(range>0&&range<17&&miss<lateral){best=o;lateral=miss}}}
 if(best)smash007(p,0,0,0,0,best)}
let refreshSurfaces=2
export function step(dt){if(refreshSurfaces){refreshSurfaces=false;if(active)reset()}let p;for(let q of having('player','voyage'))if(q.player===me)p=q
 if(!p)return;let tap=p.bondTouch;p.bondTouch=false;let a=p.voyage.seat?.at||p.at,v=p.voyage;hint.style='display:none';p.bondRoom=null
 if(!v.inGame||a.space!==15){if(active)reset();return}if(!active)build()
 let t=time.now,d=(i,x=0,z=0)=>hypot(a.x-sites[i][1]-x,a.z-sites[i][2]-z),close=d(2)<115
 if(close&&!inside.length)casino();if(!close&&inside.length)clear(inside)
 for(let i of [2,15,4,1,0,11]){let [name,x,z,y]=sites[i];if(Math.abs(a.x-x)<12&&a.z<z-6&&a.z>z-41&&Math.abs(a.y-y)<9)p.bondRoom=name}
 if((engaged||targets.length)&&d(11)>132&&d(15)>132){clear(targets);if(beam){all.splice(all.indexOf(beam),1);destroy(beam);beam=null}engaged=false;remaining=0}
 if(v.mode!==3||p.showroom||p.fittingRoom||v.seat||p.aligningGate)return
 if(v.hero!==27&&(v.fire.held||v.rt.held||p.bondShot)&&t>last){fire(p);last=t+.22}p.bondShot=false;if(v.hero!==27&&(v.fight.pressed||p.bondPunch))smash007(p,a.x,a.y,a.z,2.1);p.bondPunch=false
 if(leap){let f=Math.min(1,(t-leap.start)/4.8),[,x,z,y]=sites[18];a.x=x;a.z=z+7+f*161;a.y=y+1+sin(PI*f)*17-f*f*(y-height(x,z+168));p.motion.move.vy=0;if(f===1){leap=null;say('GORGE   /   LANDING CLEAR');page.moment('A 007 leap from the dam')}}
 if(engaged){for(let j=0;j<mirrors.length;j++)mirrors[j].rotation.y=t*(.6+j*.12)%(2*PI);mirror.rotation.y=.64+.37*sin(t*.3);if(beam?.at)beam.rotation.y=mirror.rotation.y}
 for(let o of targets)if(!o.valeDead&&o.at)o.at.y=o.base-1.82*Math.max(0,1-(t-o.start)*4)
 if(drink){let f=(t-drink.start)/2.1;if(f>=1){all.splice(all.indexOf(drink),1);destroy(drink);drink=null}else{let u=sin(PI*f),r=p.rotation.y;drink.at=[15,a.x-.52*sin(r)+.29*cos(r),a.y+.03+.53*u,a.z-.52*cos(r)-.29*sin(r)];drink.rotation.z=-.26*u}}
 if(focus){let f=(t-focus.start)/2.3;if(f>=1){all.splice(all.indexOf(focus),1);destroy(focus);focus=null}else{focus.rotation.y=f*PI*2;focus.at.y=9.04+.67*sin(PI*f)}}
 let code=d(2,-4,-16)<4.6?'Inspect the high-stakes table':d(2,5,-17)<4.3?'Order a shaken martini':d(15,0,-10)<4.7?'Raise Q Branch targets':d(18,0,6)<7&&!leap?'Leap into the gorge':d(11,0,-10)<5?(engaged?'Disarm solar mirror':'Engage solar mirror'):null
 if(code){hint.style=cueGlass+'bottom:22%;z-index:130;';hint.text=(pointer.touch?'ACT':promptKey(v))+'    /    '+code
 if(v.use.pressed||hint.press.pressed||tap){p.bondTouch=false;let [,x,z,y]=sites[2]
 if(code.startsWith('Inspect')){if(focus)destroy(focus);focus=art(18,x-4,y+1.16,z-16);focus.start=t;say('ROYALE   /   ACES HIGH');sound('cdn/sfx-playing-cards-flip-poker-chips-clink.mp3')}
 else if(code.startsWith('Order')){if(drink)destroy(drink);drink=art(3,a.x,a.y,a.z);drink.start=t;say('SHAKEN, NOT STIRRED');sound('cdn/sfx-cocktail-shaker-ice-glass-clink.mp3')}
 else if(code.startsWith('Leap')){leap={start:t};p.rotation.y=PI;mainCamera.eye.look.turn=PI;mainCamera.eye.look.tilt=-.31;sound('cdn/sfx-fast-rushing-wind-whoosh.mp3')}
 else{let q=code.startsWith('Raise'),[,X,Z,Y]=sites[q?15:11];clear(targets);if(!q){engaged=!engaged;if(beam){all.splice(all.indexOf(beam),1);destroy(beam);beam=null}if(engaged)beam=art(9,X+22,Y+22,Z-22)}if(q||engaged){remaining=5;for(let j=0;j<5;j++){let o=art(q?5:6,X+(j-2)*2.2,Y,Z-(q?18:15)-Math.abs(j-2),0,targets);o.base=Y;o.start=t+j*.075;o.valeHP=1}}say(q?'Q BRANCH   /   5 TARGETS':engaged?'SOLAR ARRAY   /   LIVE':'SOLAR ARRAY   /   OFFLINE');sound('cdn/sfx-servo-motor-hydraulic-switch-clank.mp3')}}}
 if(until>t){hint.style=cueGlass+'bottom:22%;z-index:130;';hint.text=notice}
}
