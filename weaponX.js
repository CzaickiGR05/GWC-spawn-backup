import {promptKey,cueGlass as actionGlass} from './interactGlass'
import {smokedPanel} from './colliderUI'
import {column} from './land/ground'
import {routeZ} from './pacific'
import {sound} from 'lib/sound'
import {alkaliLine} from './principal'
import {hurt} from './trauma'
import {ramp,lane,fade} from './alberta'
let doors=[],hint,wind,stage=0
const at=(x,y,z)=>[7,x-5000,100.21+y,z-1510],add=(x,y,z,obj)=>spawn({ny:true,passable:true,at:at(x,y,z),...obj}),solid={passable:false,'physics/body':{shape:'mesh',kinematic:true}}
function build(){doors=[];add(0,0,0,{labGlass:true});for(let bunker of [1,2,3])add(0,0,0,{bunker,passable:true})
function floor(x,y,z,w,h,d,r=0){add(x,y,z,{passable:false,size:[w,h,d],rotation:[r,0,0],'physics/body':{kinematic:true}})}
floor(0,-10.5,0,46,1,31);floor(13,-.32,12.3,20,.64,9.6);floor(-20.5,-.3,13.5,5,.6,7);floor(9,-5.3,-11.75,27,.6,7.5);floor(14,-2.64,0,5,.28,16.85,-.303);floor(18,-2.64,0,3,.28,16.85,-.303);floor(8,-7.64,-.5,5,.28,15.9,.322);floor(-20,-5.14,-.5,5,.28,23.35,-.445);floor(-17,0,1,.55,20,22);floor(-4,-9.82,0,8,.44,8);floor(0,1,-16,48,22,1);floor(0,11,0,48,.85,32);for(let j of [-1,1])floor(j*23.5,1,0,1,22,32);floor(0,7.7,16,48,7.4,1);floor(-4,2,16,30,4,1);floor(20.5,2,16,7,4,1);floor(-23,2,16,2,4,1);floor(-27,2.4,23,12,4.8,12);floor(29,3,0,11,6,22);floor(14,14,-8,10,6,12);floor(6,.57,11,4,1.14,1.2);floor(1,-4.38,-10,4,1.25,1)
for(let [x,z,w,r] of [[-13.5,36,45,0],[27.5,36,17,0],[0,-36,72,0],[36,0,72,1.5708],[-36,0,72,1.5708]])add(x,1.64,z,{wireX:true,size:[w,3.3,.1],rotation:[0,r,0],passable:false,'physics/body':{kinematic:true}})
for(let [x,z,bunker] of [[11.5,36,4],[16.5,36,4],[14,16,5],[-20.5,16,6]])doors.push(add(x,0,z,{bunker,passable:false,size:[1,1,1],...solid}))
for(let [x,y,z,text] of [[14,3.5,15,'↓   SECURITY     /     01'],[14,1,6,'↓   OBSERVATION'],[8,-2,-8,'02   /   LAB   ↓'],[-16,-7,-12,'EXIT   ←'],[-20,-1,9,'ESCAPE   ↑']])add(x,y,z,{text,rotation:[0,z===-8?Math.PI:0,0],style:'background:#14333c;color:#dff5ff;font:bold 23px Arial;padding:10px'})
for(let [x,y,z] of [[14,4,19],[14,3,11],[14,1,0],[10,-1,-11],[0,-2,-11],[-4,-3,0],[-13,-6,-10],[-20,-6,-7],[-20,1,5],[7,-6,4],[-11,-6,11],[0,-6,11]])add(x,y,z,{color:x===-20?[.73,.23,27]:z===11&&y<0?[.84,.19,49]:[.87,.085,211],'light/lamp':{intensity:105,range:13,castShadow:false}})
for(let x of [-11,0])add(x,-9.6,11,{"fx/emit":{mist:.18,push:[0,1,0],lasts:1.2}});add(-28,8,23,{'fx/emit':{mist:1,push:[.35,1,0],lasts:3}});add(-163,-13,6,{size:[236,6,165],'water/body':{clear:2,waves:[.05,.8]},color:[.34,.071,218],passable:false});add(0,0,0,{timberX:1});stage=1}
function plantLevel(X,Z){return column(X,Z,7)}
function rootTrees(){
 for(let key of ['timberX','california','borough','coppice'])for(let t of (firstRoot?having(key):changed(key))){
 let {x,y,z,space}=t.at;if(space!==7||x> -4510||x< -5760||z>120||z< -2270||key==='timberX'&&t.timberX===1||key==='california'&&t.california!==9&&t.california!==10)continue
 let pine=key==='timberX',h=plantLevel(x,z)
 if(h<.05||Math.abs(z-routeZ(x))<23||z< -53&&z> -1460&&ramp(x,z)<11||pine&&z> -110-95*(.5+.5*Math.sin(x*32))){destroy(t);continue}
 t.at.y=h-(pine?.85:key==='california'?1:key==='borough'?.29:.18)
 }firstRoot=false}
let firstRoot=true
export function step(dt){rootTrees();let label='';for(let p of having('player','voyage'))if(p.player===me){if(p.crossing)continue;let v=p.voyage,a=v.seat?.at||p.at,x=a.x+5000,y=a.y-100.21,z=a.z+1510,d=a.space===7?Math.hypot(x,z):9999;if(a.space===7&&d<1850&&(!having('bunker').length||!doors.length)){for(let t of having('bunker'))destroy(t);build()}else if(stage&&d<1850){for(let j=0;j<35;j++){let Z=stage>1320?-1510+340*Math.sin(stage*367.72):-80-stage*1.35,X=stage>1320?-5000+325*Math.sin(stage*179.55):lane(Z),r=stage++*177.21,b=Math.sin(r)*.5+.5;X+=(j%2?-1:1)*(10+155*b*b);let Y=plantLevel(X,Z);if(Z< -110&&Y>0&&Math.hypot(X+5000,Z+1510)>63&&Math.abs(X-lane(Z))>9&&Math.hypot(X+5163,Z+1504)>97){let s=5+6*Math.abs(Math.sin(r*7));spawn({ny:true,passable:true,at:[7,X,Y-.5,Z],size:[s,s,s],timberX:Z<-850?3:2,rotation:[0,r,0]})}if(stage>1920){stage=0;break}}}
let cold=fade((1050-d)/790)*fade((y+48)/33);if(Math.abs(x)<24&&Math.abs(z)<16&&y<11)cold=0;if(cold&&!wind)wind=sound('cdn/sfx-soft-cold-mountain-wind-in-pines-loop.mp3',null,{loop:true,gain:0});if(wind)wind.gain=cold*.32;if(cold>.01&&v.mode===3)for(let j=0;j<3*cold;j++)spawn({ny:true,passable:true,at:[7,a.x+Math.random()*26-13,a.y+7*Math.random(),a.z+26*Math.random()-13],size:[.024,.032,.024],color:[1,0,0],'shape/box':true,ends:time.now+4,flakeX:true});
if(d<32&&y<0&&Math.sin(time.now*9)>.72)add(-15,-6,2,{ends:time.now+.12,color:[.9,.18,65],"fx/emit":{glow:2,out:2,lasts:.16}});if(d>90){p.xVoice=0;p.xTank=false}if(d>75||v.mode!==3)continue
if(d<42&&p.xVoice!==v.hero){p.xVoice=v.hero;if(v.hero===20||v.hero===3)alkaliLine(p,v.hero===20?0:2)}if(y<-5&&Math.abs(x)<11&&Math.abs(z)<9&&!p.xTank&&v.hero===20){alkaliLine(p,1);p.xTank=true}
let i=Math.abs(z-36)<6&&Math.abs(x-14)<6?0:Math.abs(z-16)<4&&Math.abs(y)<4?Math.abs(x-14)<4?2:Math.abs(x+20.5)<3?3:-1:Math.hypot(x,z+10,y+4)<3?4:-1
if(i>=0){label=['Perimeter gate','','Cycle airlock','Escape hatch','Read telemetry'][i];if(v.use.pressed){if(i===4)p.xRead=time.now+6;else{p['openX'+i]=time.now+12;add(x,2,i===0?36:16,{ends:time.now+1.5,color:[.86,.2,68],'light/lamp':{range:6,intensity:120,castShadow:false}})}sound(i===4?'cdn/sfx-terminal-confirm-beep.mp3':'cdn/sfx-heavy-steel-blast-door-motor-pneumatic-hiss.mp3',p)}}
if(p.xRead>time.now)label='PROJECT: WEAPON X   /   SUBJECT: LOGAN\nADAMANTIUM BOND   100%     •     CONTAINMENT BREACHED';else if(label)label=promptKey(v)+'   /   '+label
for(let j=0;j<4;j++){let t=doors[j];if(!t?.at)continue;let on=p['openX'+(j===1?0:j)]>time.now||i===(j===1?0:j)&&t.slide>.2;t.slide=Math.min(1,Math.max(0,(t.slide||0)+dt*(on?1:-1)));if(j<2)t.at.x=-4986+(j?1:-1)*(2.5+5*t.slide);else t.at.y=100.21+4.3*t.slide}
if(y<-7&&Math.min(Math.hypot(x+11,z-11),Math.hypot(x,z-11))<2.6&&!(p.burnX>time.now)){hurt(p,24,'MOLTEN ADAMANTIUM',0,-1,.4);p.burnX=time.now+.52}
}if(label&&!hint)hint=spawn({style:'position:absolute;bottom:22%;left:50%;transform:translateX(-50%);font:bold 16px Arial;white-space:pre;'+smokedPanel+'border-left:2px solid #90e4ff;padding:14px;color:#dff5ff'});if(label)hint.text=label;else if(hint){destroy(hint);hint=null}}
