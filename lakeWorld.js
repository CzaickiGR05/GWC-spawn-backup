import {promptKey,cueGlass as actionGlass} from './interactGlass'
import {buffers as skyData} from './profiles'
import {cueGlass,keyGlass} from './interactGlass'
import {woodland,grove} from './lakePines'
import {lake,sites,lines,road,radius} from './cunningham'
import {weather,accentsAt,stormLight} from './lakeAudio'
import {sound} from 'lib/sound'
export const schema='bool',local=true
let active=-1,items=[],trees=new Map,uses=[],rooms=[],prompt,power=true,boat,hidden
const wood=[.48,.087,57],black=[.26,.02,242],red=[.49,.155,30],gray=[.59,.018,236],white=[.83,.036,86],gold=[.81,.161,74]
function make(x,y,z,data){let o=spawn({lakeWorld:true,passable:true,at:[9,x,y,z],...data});items.push(o);return o}
function box(x,y,z,w,h,d,color=wood,k=1,solid=true,a=0,r=0){return make(x,y,z,{size:[w,h,d],color,lakePart:k,rotation:[0,a,r],passable:!solid})}
function sign(x,y,z,text,w=300){make(x,y,z,{rotation:[0,0,0],style:`width:${w}px;background:#242720;color:#ffe4ac;border:4px solid #cdc096;padding:8px;text-align:center;font:900 21px Georgia;letter-spacing:2px`,text})}
function lamp(x,y,z,intensity=55){return make(x,y,z,{color:gold,'light/lamp':{intensity,range:12,castShadow:false}})}
function use(o,type){uses.push([o,type]);return o}
function house(x,z,label,floors=1,c=wood,large=false){let y=lake(x,z),w=large?8:4,d=large?6:4,h=floors*3.4;rooms.push([x,z,w,d]);let B=(a,b,e,W,H,D,col=c,k=1,s=true)=>box(x+a,y+b,z+e,W,H,D,col,k,s)
 B(0,.09,0,w*2,.18,d*2+4);B(0,h/2,-d,w*2,h,.2);for(let s of [-1,1]){B(s*w,h/2,0,.2,h,d*2);B(s*(w+1)/2,.56,d,w-1,1.12,.2);B(s*(w+1)/2,2.95+(h-3.4)/2,d,w-1,h-2.5,.2);for(let i of [-1,1])B(s*((w+1)/2+i*((w-1)/4+.47)),1.81,d,(w-1)/2-.94,1.4,.22);use(B(s*(w+1)/2,1.81,d,1.85,1.38,.09,black,9),'window');B(s*(w-.2),1.7,d+1.8,.2,3.4,.2);box(x+s*w*.52,y+h+.94,z,w*1.13,.24,d*2+2,black,3,true,0,-s*.34);B(s*(w-1),.65,-d+1.4,1.35,.92,2.25,black);B(s*(w-1),1.17,-d+1.4,1.32,.18,2.25,white);if(label.includes('CABIN')){B(s*(w-1),2,-d+1.4,1.34,.22,2.25,white);B(s*(w-1),.46,.4,1,.57,.7,wood)}}
 for(let s of [-1,1]){B(s*1.04,1.35,d+.12,.14,2.6,.15,white,1,false);for(let j=0;j<7;j++)B(s*(w+1)/2,.17+j*.15,d+.1,w-1,.03,.04,black,1,false)}
 B(0,3.37,d+1,w*2+.6,.19,2.5,black);B(0,2.94,d,2,.92,.23);use(B(0,1.35,d,1.96,2.36,.14,black),'door');sign(x,y+2.89,z+d+.17,label,large?480:290);lamp(x,y+2.75,z+d+1);lamp(x,y+2.86,z,85);use(B(-w+.86,1.29,1.9,1.35,2.2,1.17,black),'hide');B(0,.7,-d+1,2.6,.94,1,wood);B(0,1.23,-d+1,2.76,.14,1.16,white);use(B(w-.25,1.55,2,.27,.55,.34,red),'phone');use(B(w+.22,1.47,2,.4,.82,.53,gray,3),'breaker');B(w-1,h*.6,-d,1.4,h*1.3,1.6,gray,3)
 if(floors>1){B(1.25,3.4,0,w*2-2.5,.2,d*2);for(let i=0;i<16;i++)B(-w+1,.28+.208*i,3-i*.37,1.7,.21,.41);B(1,4,-2,2,.8,2,white);B(0,h,0,2*w,.2,2*d)}else B(0,h,0,2*w,.17,2*d)
 if(label.includes('SHACK')||label.includes('JARVIS'))for(let i=-2;i<=2;i++){box(x+i*.44,y+1.53,z-d+1,.32,.44,.34,i?gold:white,6);for(let s of [-1,1])box(x+i*.44+s*.07,y+1.58,z-d+1.16,.06,.08,.04,black,6)}
}
function build(i){for(let o of items)destroy(o);items=[];uses=[];rooms=[];active=i;if(i<0)return;let [name,x,z]=sites[i],y=lake(x,z),B=(a,b,c,...args)=>box(x+a,y+b,z+c,...args)
  if(i===6){
 const green=[.39,.045,148],B=(a,b,c,W,H,D,col=green,k=1,s=true)=>box(x+a,y+b,z+c,W,H,D,col,k,s)
 make(x,y,z,{packanack:true,passable:false}).retuned=5;
 for(let t of [-1,1]){let slope=t<0?.78:-.32;box(x+t*3.2,y+9.42+slope*t*3.2,z,6.5*Math.hypot(1,slope),.17,19,gray,3,true,0,Math.atan(slope))}
 rooms.push([x,z,6,9]);B(0,.47,0,12,.99,18,gray,3);B(0,.965,0,12,.07,18,wood);B(.96,4.46,0,10.08,.16,18,wood);B(-5,4.46,-6,2,.16,6,wood);B(-5,4.46,6,2,.16,6,wood)
 B(-6,2.8,0,.18,3.7,18);B(6,5.93,0,.18,3,18);B(5.9,1.48,0,.2,.96,18);B(2.3,2.7,-3.75,.18,3.4,10.5);B(2.3,2.7,6.25,.18,3.4,5.5);B(2.3,3.94,2.5,.18,1.1,2)
 for(let s of [-1,1]){B(-1.85,1.42,s*9,8.3,.87,.18);B(-1.85,3.98,s*9,8.3,.85,.18);B(-2.4,2.71,s*9,2.48,1.65,.18);B(-5.38,2.71,s*9,1.24,1.65,.18);B(1.13,2.71,s*9,2.34,1.65,.18);B(0,5.37,s*9,9.94,1.8,.18);for(let a of [-4.2,-.6])use(B(a,2.71,s*9,1.1,1.59,.09,black),'window')}
 for(let n=0;n<5;n++)B(3.75,.1+n*.2,10.8-n*.4,2.16,.2,.42,wood)
 for(let n=0;n<17;n++)B(-5,1.104+.208*n,2.83-n*.34,1.76,.208,.36,wood)
 for(let z1 of [-5,0,5]){B(3.7,4.86,z1,1.7,.66,2.5,wood);B(3.7,5.28,z1,1.71,.18,2.52,white);lamp(x,y+6,z+z1,38)}
 let door=use(B(2.3,2.19,2.5,.14,2.38,1.98,wood),'door');door.side=true
 use(B(-3,2.17,7.9,1.45,2.34,1.14,black),'hide');use(B(2,2.46,4,.34,.53,.29,red),'phone');use(B(-6.2,1.59,5,.36,.85,.52,gray,3),'breaker')
 make(x+1.29,y+2.74,z+9.16,{rotation:[0,0,0],style:'width:145px;padding:3px;text-align:center;background:#e4d3ae;color:#332b21;border:3px double #433421;font:bold 15px Georgia',text:'PACKANACK'})
 for(let a of [-7,-3,1,5,8])lamp(x+4,y+3.57,z+a,16).color=[.93,.052,78];lamp(x-1,y+3.5,z+2,65);lamp(x-2,y+2,z-7,49);lamp(x+.8,y+3.8,z+10,24).color=[.93,.036,90];lamp(x-3,y+5,z+14,68).color=[.81,.04,218];lamp(x+10,y+4,z+2,55).color=[.81,.04,218]
 for(let [a,b,c] of [[0,.4,13],[-2,1.33,-7.25]]){make(x+a,y+b,z+c,{color:gold,'fx/emit':{fire:.36,smoke:.04,glow:.12}});lamp(x+a,y+b+.44,z+c,41)}
 // Quarter turn the entire lodge and its fixtures, mapping porch +X to lake -Z.
 for(let o of items){let a=o.at.x-x,c=o.at.z-z;o.at.x=x+c;o.at.z=z-a;if(o.rotation)o.rotation.y+=Math.PI/2;else if(o.packanack)o.rotation=[0,Math.PI/2,0]}
 for(let [o,type] of uses)o.side=type==='window'
 rooms[0]=[x,z,9,6]
 bankWalk(x,z)
 house(x+31,z+4,'COUNSELORS',1,green);house(x+3,z+54,'CABIN 1',1,green);house(x-18,z+55,'CABIN 2',1,green);house(x+26,z+55,'CABIN 3',1,green)
 for(let s of [-1,1])B(-23+s*5,1.4+y*-1+2.2,26,.16,2.8,.16,wood);for(let j=0;j<8;j++)B(-23,3.8-y+j*.14,26,10,.035,.035,white,1,false)
 }
 if(![6,9,11,12,13,15].includes(i))house(x,z,i===4?'JASON’S SHACK':name.toUpperCase(),[1,2,3,5,6,7].includes(i)?2:1,i===3?gray:i===5?white:wood,i!==4)
 if([0,10].includes(i)){for(let j=0;j<10;j++)house(x+(j%2?1:-1)*(20+Math.floor(j/2)*10),z-19+(j%2)*5,'CABIN  '+(j+1));house(x-30,z+9,'MESS HALL   /   KITCHEN',1,wood,true);house(x+27,z+7,'FIRST AID');for(let s of [-1,1])B(s*4,2.6,16,.44,5.2,.44,wood,1,true);B(0,5,16,9,1.24,.46);sign(x,y+5,z+16.26,i===0?'CAMP CRYSTAL LAKE  •  EST. 1935':name,810);for(let j=0;j<10;j++)B(8+Math.sin(j*.628),.2,14+Math.cos(j*.628),.6,.45,.6,gray,7);make(x+8,y+.28,z+14,{color:gold,'fx/emit':{fire:.52,smoke:.12,glow:.35}});lamp(x+8,y+1,z+14,120);for(let s of [-1,1])B(8+s*2,.35,14,.5,.55,3);for(let s of [-2,2])for(let t of [-2,2])B(-15+s,6,-4+t,.34,12,.34);B(-15,13,-4,6,6,6,gray,6)}
 if([2,5,7].includes(i))house(x+32,z,'HAYLOFT',2,red,true)
 if(i===8)['CRYSTAL LAKE DINER','HOCKETT’S GENERAL STORE','SHERIFF','GAS   •   87','CHURCH'].forEach((a,j)=>house(x+(j<2?j-2:j-1)*16,z+10,a,1,j===0?red:white))
 if(i===9||i===3){for(let j=0;j<42;j++){let a=(j%7-3)*3+(i===3?27:0),b=9-Math.floor(j/7)*4;B(a,.64,b,1,1.28,.32,gray,3,true);B(a,.04,b+1.2,1.2,.09,2,j===38?black:wood)}sign(x,y+1,z+9.2,'JASON VOORHEES',190);for(let s of [-1,1])B(s*3,2,16,.47,4,.5,black);sign(x,y+4,z+16,'ETERNAL PEACE',620)}
 if(i===12||i===0){let a=i?0:45;for(let s of [-2,2])for(let t of [-2,2])B(a+s,10,t,.38,20,.38);B(a,20,0,6,.25,6,wood,1,true);for(let j=0;j<50;j++)B(a,.4*j,2,1,.1,.13,wood,1,false);use(B(a,1,2,.1,.1,.1,wood,1,false),'climb');use(B(a,21,2,.8,1,.6,gray),'radio');B(a,24,0,.16,8,.16);lamp(x+a,y+24,z)}
 if(i===11){B(0,6,-11,97,15,7,gray,3,true);for(let j=-1;j<=1;j++){B(j*9,7,-7,6,14,2,[.68,.065,221],3);make(x+j*9,y+.4,z-6,{'fx/emit':{mist:3,push:[0,5,2]}})}house(x+27,z+8,'TURBINE  /  03')}
 if(i===13){for(let s of [-1,1])B(0,.15,s,118,.25,.15,black);for(let j=-5;j<=5;j++){B(j*10,2,0,9,3.6,3,j===0?black:red,1,true);for(let a of [-3,3])B(j*10+a,.6,0,1.4,1.4,3.2,black,6)}house(x+22,z+14,'DEPOT')}
 if([0,10].includes(i)){
 for(let j=0;j<4;j++){B(33+5*j,1.1,24,.2,2.2,.2);for(let k=0;k<5;k++)B(33+j*5,1.65,24+k*.04,1.4-.27*k,1.4-.27*k,.1,k%2?white:red,6)}
 for(let s of [-1,1])B(12,1,3+s*2,.2,2,.2);for(let j=0;j<3;j++)B(12,.5+j*.6,3,1,.45,5,j===1?red:gold,6)
 for(let j=0;j<5;j++)B(-8+1.5*j,.6,-32-j*2,10,.46,.75)
 }
 if([1,2,3,5,6,7,8,14].includes(i))house(x-36,z-19,['','STORAGE','SARA’S CABIN','FAMILY CRYPT','','FIREWOOD','EQUIPMENT','LAUNDRY','HOLDING CELLS','','','','','','BOATHOUSE'][i])
 if([2,5].includes(i)){B(28,1,12,2,1.4,4,[.4,.12,140]);B(28,2.1,13,2,1,1.5);for(let s of [-1,1])for(let d of [-1,1])B(28+s,1,12+d*1.6,.8,d>0?2:1.3,d>0?2:1.3,black,6)}
 if(i===4||i===15||i===3){for(let j=0;j<104;j++){let a=j*2.39996,r=11+(j*37%47),u=Math.sin(a)*r,v=Math.cos(a)*r;if(Math.abs(u)<5||Math.abs(v-16)<3)continue;let h=.52+(j%7)*.084;B(u,-.35,v,h,h,h,wood,j%3?5:4);if(j%3===0)B(u,.19,v,1.5,1,2,gray,7)}}
 if(i===4){lamp(x,y+1.7,z-2,17);B(0,1.95,-3.95,1.5,1.4,.1,[.65,.04,63]);for(let j=-4;j<=4;j++){B(.34*j,1.49,-2.5,.14,.42,.14,white);make(x+.34*j,y+1.71,z-2.5,{color:gold,'fx/emit':{fire:.09,glow:.04}})}}
 if([0,5,6].includes(i)){for(let j=-1;j<=1;j++){B(j,1.25,-5.6,1,2.5,1,gray,3);B(j,2.6,-5.5,1,.24,1.2,wood)}B(0,1,-4.9,1.6,1.8,.45,black);make(x,y+.45,z-4.55,{color:gold,'fx/emit':{fire:.3,glow:.16}});for(let s of [-1,1]){B(s*3,.89,0,2,.16,4);for(let a of [-1,1])for(let b of [-1,1])B(s*3+a*.85,.52,b*1.75,.14,.78,.14);for(let a of [-1,1])B(s*3+a*1.3,.56,0,.45,.25,4)}}
 if(i===8){for(let s of [-1,1]){B(39+s*2,1.2,22,1,2,1,red);B(39+s*2,2.4,22,1,.6,1,white)}B(39,4,22,11,.6,7,red)}
 if(i===11){for(let j=0;j<5;j++)B(-23+4*j,2,8,3,4,2,gray,6);for(let j=0;j<20;j++)B(-26+2*j,1.5,16,.09,3,.09,gray);for(let j=0;j<10;j++)B(-7,j*.29,16,38,.04,.04,gray)}
 if(i===15){for(let j=0;j<30;j++){for(let s of [-1,1])B(s*3,2,12-j*2,3,6,4,gray,7,true);B(0,4,12-j*2,7,2.5,4,gray,7,true);B(0,.06,12-j*2,2,.11,2)}}
 if([0,1,4,5,8,14].includes(i)){let a=i===14?1:i===1||i===4?1:i===5?-1:0,b=a?0:i===6?-1:1,X=x+(b?14:0),Z=z+(a?16:0);for(let j=10;j<425;j+=2){let h=lake(X+a*j,Z+b*j);if(h< -4){use(box(X+a*j+2.6*b,-1,Z+b*j+2.6*a,1,.65,4,red,6),'canoe');break}let H=Math.max(-.55,2.25-Math.max(0,j-62)*.065);box(X+j*a,H,Z+j*b,3,.19,i===6?1.995:3,wood,1,true);if(j%6===0)box(X+j*a,H-2,Z+j*b,.34,5,.34)}}
}
let stormFX,water,lastCell='',note='',until=0
// Separate solid cores keep needles and low branches soft and leave the roads clear.
function trunk(x,y,z,s,wet){let h=(wet?7:12)*s;return spawn({lakeWorld:true,lakePart:8,color:white,passable:false,at:[9,x,y+h*.5,z],size:[.42*s,h,.42*s],rotation:[0,0,0]})}
function forest(x,z){let a=Math.floor(x/60),b=Math.floor(z/60),cell="cores:"+a+':'+b;if(lastCell===cell)return;lastCell=cell;let keep=new Set;for(let i=a-3;i<=a+3;i++)for(let j=b-3;j<=b+3;j++){let key=i+':'+j;keep.add(key);if(trees.has(key)&&trees.get(key).solidCores)continue;for(let old of trees.get(key)||[])destroy(old);let list=[];list.solidCores=true;trees.set(key,list);grove(i,j,(X,Y,Z,s,angle,wet)=>list.push(trunk(X,Y,Z,s,wet),spawn({lakeWorld:true,passable:true,at:[9,X,Y,Z],size:[s,s,s],rotation:[0,angle,0],lakePart:wet?5:4,color:wood})))
 for(let [X,Z,u,v,w] of lines){let n=Math.ceil(Math.hypot(u,v)/5);for(let k=0;k<n;k++){let A=X+u*(k+.5)/n,C=Z+v*(k+.5)/n;if(Math.floor(A/60)!==i||Math.floor(C/60)!==j)continue;let d=Math.hypot(u,v)/n,h=lake(A,C),s=lake(A+u/n,C+v/n)-h;list.push(spawn({lakeWorld:true,passable:true,at:[9,A,h+.025,C],size:[w*2,.05,d+.12],rotation:[-Math.atan2(s,d),Math.atan2(u,v),0],lakePart:2,color:white}))}}}
for(let [key,list] of trees)if(!keep.has(key)){for(let o of list)destroy(o);trees.delete(key)}}
export function step(dt){for(let panel of changed("lakeWorld","style"))if(!panel.rotation)panel.rotation=[0,0,0];for(let o of having("lakeWorld","motorArt"))if(o.harbor&&o.motorArt===0){let j=items.indexOf(o);if(j>=0)items.splice(j,1);destroy(o)}let p;for(let t of having('voyage'))if(t.player===me)p=t;let v=p?.voyage,a=v?.seat?.at||p?.deck?.boat?.at||p?.at;woodland(!!v?.inGame&&a.space===9);if(!v?.inGame||a.space!==9){if(water){destroy(water);destroy(stormFX);water=null;build(-1);for(let list of trees.values())for(let o of list)destroy(o);trees.clear();lastCell='';destroy(prompt);weather(-1);hidden=boat=null;if(p)p.paddling=false}return}
 if(!water){stormFX=spawn({lakeWorld:true,downpour:true,at:[9,a.x,a.y,a.z],passable:true});water=spawn({lakeWorld:true,passable:false,at:[9,0,-41.35,0],color:[.36,.04,195],size:[8500,80,8500],'water/body':{clear:1.8,waves:[.21,.46]}});prompt=spawn({style:'display:none',press:{}})}let x=a.x,z=a.z,y=a.y,d=370,i=-1;sites.forEach(([,X,Z],j)=>{let D=Math.hypot(x-X,z-Z);if(D<d){i=j;d=D}});if((i!==active||i>=0&&!items.some(o=>o.solidCamp))&&!boat){build(i);if(items.length)items[0].solidCamp=true;hidden=null;if(!p.deck&&!v.seat&&i===6&&y>0&&y<lake(x,z)+.8&&d<50)p.at.y=lake(x,z)+1}forest(x,z);let inside=rooms.some(([X,Z,w,h])=>Math.abs(x-X)<w&&Math.abs(z-Z)<h);stormFX.at=[9,x,y,z];let amount=mainCamera?.eye?.lakeRain?.value??.36;stormFX.size=[amount,1,1];stormFX.downpour=!inside&&y>0&&amount>0;weather(y< -1.6?10:radius(x,z)>1890?11:lake(x,z)<-1?5:i<0||d>150?12:[0,1,2,3,4,0,0,2,6,7,0,8,9,6,5,4][i],inside,amount);accentsAt(p)
 const print=skyData.winterUniform
 print[1]=amount>0&&!inside&&y>0?stormLight()*Math.min(1,amount*2):0
 print[2]=power?1:0
 gpu.writeBuffer(print)
 if(radius(x,z)>2130&&y<1){a.x-=x*.005*dt;a.z-=z*.005*dt}
 prompt.style='display:none';if(v.mode!==3||v.seat||p.deck)return;let D=3,target;for(let pair of uses){let b=pair[0].at,r=Math.hypot(x-b.x,z-b.z,y-b.y);if(r<D){target=pair;D=r}}
 if(hidden){target=[hidden,'leave'];p.at=[9,hidden.at.x,hidden.at.y-.22,hidden.at.z]};if(boat){p.paddling=true;target=[boat,'land'];let r=mainCamera.eye.look.turn,u=boat.at.x-Math.sin(r)*dt*6*p.walk.move.forward,w=boat.at.z-Math.cos(r)*dt*6*p.walk.move.forward;if(lake(u,w)<-1.6){boat.at.x=u;boat.at.z=w}boat.rotation.y=r;p.at=[9,boat.at.x,.1,boat.at.z];p.motion.move.vy=0}
 if(target||time.now<until){prompt.style=cueGlass+(pointer.touch?'top:18%;':'bottom:19%;');prompt.text=time.now<until?note:promptKey(v)+'   /   '+target[1].toUpperCase()}
 if(!target||!(v.use.pressed||prompt.press.pressed))return;let [o,k]=target,b=o.at;sound(k==='door'||k==='window'?'cdn/sfx-screeching-porch-hinge-dripping-faucet.mp3':'cdn/sfx-heavy-brass-latch-click.mp3');if(k==='door'||k==='window'){o.opened=!o.opened;o.passable=o.opened;if(o.side)b.z+=o.opened?1.95:-1.95;else b.x+=o.opened?1.95:-1.95}else if(k==='climb')p.at=[9,b.x,b.y+20,b.z-1];else if(k==='radio'){p.at=[9,b.x,b.y-20,b.z+1]}else if(k==='hide'){hidden=o;p.at=[9,b.x,b.y-.22,b.z];o.passable=true}else if(k==='leave'){p.at=[9,b.x+1.3,b.y,b.z];o.passable=false;hidden=null}else if(k==="canoe"){boat=o;p.paddling=true}else if(k==='land'){boat.passable=false;boat=null;p.paddling=false;p.at=[9,b.x+1,.55,b.z]}else{if(k==='breaker'){power=!power;for(let l of items)if(l.light?.lamp)l.light.lamp.intensity=power?65:0}note=power?k==='phone'?'COUNTY DISPATCH   /   LINE OPEN':'POWER RESTORED':'NO POWER';until=time.now+2}}


function bankWalk(x,z){
 let oak=[.53,.053,66],iron=[.31,.025,245];
 const plank=(a,b,d,w,h,l,col=oak,solid=true)=>box(x+a,b,z-d,w,h,l,col,1,solid)
 for(let i=0;i<6;i++)plank(15,4.74,10.85+i*.3,2.44,.44,.3)
 for(let i=0;i<5;i++)plank(15,.026,24.63+i*.26,2.44,.38,.26)
 for(let j=0;j<24;j++){
 let d=12.75+j*.5,h=4.96-j*.2
 plank(15,h-.48,d,2.44,.96,.501)
 for(let t of [-1,1]){plank(15+t*1.22,h-.01,d,.13,.33,.5,wood);if(j%4===0)plank(15+t*1.22,h+.12,d,.145,1.35,.145,wood)}
 }
 for(let t of [-1,1]){let rail=plank(15+t*1.22,3.38,18.5,.13,.12,12.94,oak,true);rail.rotation.x=-.381}
 for(let j=0;j<39;j++){
 let d=26+j*.4,h=.24-.018*Math.min(j,38)
 plank(15,h-.09,d,2.46,.18,.396)
 if(j%8===0||j===38)for(let t of [-1,1])plank(15+t*1.18,h-2,d,.18,4.62,.18,wood)
 }
 use(box(x+17.2,-1,z-40,.95,.66,4,red,6),'canoe')
 for(let [a,d] of [[-11,1],[-14,8],[-7,11],[8,11],[11,16],[19,14],[22,8],[23,-6],[-13,-11],[4,-13],[21,21],[-5,19],[8,21],[25,24]])pine(a,d,1.03)
 function pine(a,d,s){items.push(trunk(x+a,lake(x+a,z-d)-.38,z-d,s,false));make(x+a,lake(x+a,z-d)-.38,z-d,{rotation:[0,a,0],lakePart:4,color:wood,size:[s,s,s]})}
 for(let n=0;n<200;n++){
 let a=49*Math.sin(78.41*n),d=1+29*Math.cos(n*41.45),X=x+a,Z=z-d,h=lake(X,Z)
 if(road(X,Z)<2||Math.abs(a-15)<3.5||Math.abs(a)<21&&d<10&&d> -16||Math.hypot(a+36,d-19)<10||Math.hypot(a-31,d+4)<9||Math.hypot(a+23,d+26)<8||h<.45)continue
 if(n%3===0)pine(a,d,.58+.62*Math.abs(Math.sin(n*85)))
 else {let k=.34+1.33*Math.abs(Math.cos(n*13));box(X,h-.15,Z,k,k*.81,k*1.25,[.43,.026,88],7,true,n)}
 }
}
