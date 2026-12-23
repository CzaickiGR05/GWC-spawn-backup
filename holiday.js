import {streets} from "./curbs"
import {block} from './eastBlocks'
import {roof} from "./crownWorks"
import {doorStep} from './heirloom'
import {rooms,useHome} from './inventions'
import {sheltered} from './shelter'
import {routes,gap} from './lanes'
import {quays,stops,hill,hour,wait} from './falls'
import {sound} from 'lib/sound'
export const schema='bool',local=true
const snow=[.95,.016,246],brick=[.47,.115,33],ink=[.26,.035,245],gold=[.89,.14,80],red=[.55,.21,26],oak=[.44,.085,55],blue=[.51,.08,235],cream=[.85,.036,84],green=[.38,.11,153]
let frontDoor,rev=0;let items=[],shutter,closed=false,hint,west,east,lights=[],fan
function add(x,y,z,o){let b=spawn({holiday:true,at:[11,x,y+4,z],passable:true,...o});items.push(b);return b}
function box(x,y,z,w,h,d,c=brick,k=0,solid=true,r=0){return add(x,y+h/2,z,{size:[w,h,d],tinsel:k,color:c,rotation:[0,r,0],passable:!solid})}
function sign(x,y,z,text,w=10){add(x,y,z,{rotation:[0,0,0],style:`width:${w*100}px;text-align:center;background:#112431;color:#ffda94;border:5px solid #ffc272;font:900 ${Math.min(105,138*w/text.length)}px Arial;letter-spacing:5px`,text})}
function lamp(x,y,z,p=12,c=gold){let b=add(x,y,z,{color:c,'light/lamp':{range:13,intensity:p,castShadow:false}});lights.push([b,p])}
function detailAt(x,z,k,r=0,solid=false,y=0){return add(x,y,z,{mainStreet:k,rotation:[0,r,0],passable:!solid})}
function build(){streets(add,box,detailAt);add(0,-44,0,{size:[34000,80,34000],passable:false,color:blue,'water/body':{clear:5,waves:[.2,.38]}})
add(0,.032,0,{saltRoad:true});add(-600,0,0,{powder:true})
function signal(x,z,a){let s=Math.sin(a),c=Math.cos(a);add(x+s*9,0,z+c*9,{junction:true,rotation:[0,a,0]});box(x+s*9+c*9,0,z+c*9-s*9,.42,6.6,.42,ink,24)}
for(let x of [420,540,660,780,900])for(let z of [-120,0,120,240])for(let i=0;i<4;i++)signal(x,z,i*Math.PI/2)
for(let a of [0,Math.PI,-Math.PI/2])signal(-640,0,a)
for(let x of [-640,-560])for(let z of [-40,40]){signal(x,z,z<0?0:Math.PI);signal(x,z,x===-640?Math.PI/2:-Math.PI/2)}
let homes=[],seed=32
function ok(x,z){return hill(x,z)===4&&Math.abs(x+600)+Math.abs(z)>106&&!stops.some(([,a,b])=>Math.abs(x-a)<52&&Math.abs(z-b+13)<57)&&gap(x,z)>20}
for(let r of routes){if(r[0][0]>0||r.length<6)continue;let dist=0;for(let i=1;i<r.length;i++){let [x,z]=r[i],[a,b]=r[i-1],l=Math.hypot(x-a,z-b);dist+=l;if(dist<27)continue;dist=0;for(let side of [-1,1]){let u=(x-a)/l*side,v=(z-b)/l*side;let X=x+v*23,Z=z-u*23;seed=(seed*16807)%2147483647;if(Math.hypot(X+804,Z-30)<33||Math.hypot(X+513,Z+34)<36||!ok(X,Z)||homes.some(([h,k])=>(h-X)**2+(k-Z)**2<625))continue;homes.push([X,Z]);let rot=Math.atan2(-v,u);add(X,0,Z,{maple:seed%21,rotation:[0,rot,0]});box(X,0,Z,12,seed%3?6.5:3.55,9,cream,0,true,rot).size=[11.9,seed%3?6.5:3.55,9];let tx=X+u*11-v*6,tz=Z+v*11+u*6;if(gap(tx,tz)>10)box(tx,0,tz,5,7+seed%6,5,green,5,false);}}}
for(let x=330;x<1020;x+=60)for(let z=-210;z<=330;z+=60){if((Math.abs(x-600)<60&&Math.abs(z+170)<67)||hill(x,z)!==4||gap(x,z)<26||stops.some(([,a,b])=>Math.abs(x-a)<63&&Math.abs(z-b+24)<62))continue;block(x,z,add,box,detailAt)}
for(let s of [-1,1]){detailAt(-600+s*12,9,8);for(let i=-2;i<=2;i++){detailAt(-600+s*27,i*10,11);detailAt(-600+s*21,i*10,9,1.57)}}
for(let i=0;i<1100;i++){let x=-630+554*Math.cos(i*3.812)*(1-i%13*.022),z=467*Math.sin(i*3.812)*(1-i%13*.022),y=hill(x,z);if(y>5&&gap(x,z)>12)box(x,y-5,z,7,11+i%8,7,green,5,false)}
let poles=[]
function street(x,z,r=0,y=0){if(poles.some(([a,b])=>(x-a)**2+(z-b)**2<15*15))return;poles.push([x,z]);detailAt(x,z,7,r,false,y);lamp(x,4.94+y,z,14)}
for(let s of [-1,1])for(let j=-1;j<=1;j++){street(-600+s*29,16*j);street(-600+j*16,s*29)}
for(let r of routes){let dist=17;for(let i=1;i<r.length;i++){let [x,z]=r[i-1],[X,Z]=r[i],l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l;while(dist<l){for(let s of [-1,1]){let a=x+u*dist+s*v*9.25,b=z+v*dist-s*u*9.25;if(Math.abs(a)>186&&gap(a,b)>8.5&&hill(a,b)===4&&Math.max(Math.abs(a+600),Math.abs(b))>45&&!stops.some(([,h,k])=>Math.abs(h-a)<6&&Math.abs(k-b)<17))street(a,b,Math.atan2(-s*v,s*u))}dist+=35}dist-=l}}
for(let x=-168;x<=168;x+=33.6)for(let s of [-1,1])street(x,s*8)
box(0,-.85,0,360,.868,20,ink);for(let side of [-1,1]){box(0,0,side*8.52,360,.058,1.04,[.44,.018,240],0,false);for(let end of [-1,1])for(let j=0;j<6;j++){let f=(6-j)/6;box(end*(181.5+j*3),0,side*(8+.52*f),3,.058*f,1.04*f,[.44,.018,240],0,false)}}for(let s of [-9,9]){box(0,0,s,360,1,.29,ink);for(let x of [-88,88]){box(x,-12,s,5,62,3,blue);box(x,40,0,4,3,20,blue)}for(let i=-22;i<=22;i++){let h=6+42*(1-Math.abs(Math.abs(i)-11)/11)**2;box(i*8,0,s,.21,h,.21,cream);if(i<22){let next=6+42*(1-Math.abs(Math.abs(i+1)-11)/11)**2;let cable=box(i*8+4,(h+next)/2,s,Math.hypot(8,next-h),.4,.44,cream,0,false);cable.rotation.z=Math.atan2(next-h,8)}box(i*8,h,s,.7,.72,.7,gold,3,false)}}
for(let [x,z] of quays){let mid=z+54;box(x,-.94,mid,19,1.02,108,oak);for(let s of [-1,1]){box(x+s*9.28,.08,mid,.41,.19,108,ink);for(let j=0;j<=9;j++){let Z=z+2+j*11.5;box(x+s*9,-11,Z,.86,12.1,.86,oak,7);box(x+s*9,1.1,Z,.91,.12,.91,ink,7)}}for(let j=0;j<3;j++)street(x+8,z+9+j*37,0,.08);for(let j=1;j<18;j++)box(x,.081,z+j*6,18.5,.012,.07,ink,0,false)}
box(-600,0,0,62,.054,62,snow,0,false);for(let s of [-1,1]){box(-600+s*18,.055,0,32,.012,3,cream,0,false);box(-600,.055,s*16,3,.012,29,cream,0,false);for(let k=-3;k<=3;k++){let x=-600+s*24,z=k*8;if(k===0)continue;box(x,0,z,.55,6,.55,oak,7);for(let j=0;j<6;j++){let a=j*2.4;box(x+Math.cos(a)*1.5,4+j*.45,z+Math.sin(a)*1.5,4,3,4,snow,8,false)}}}
box(-600,0,0,8,13,8,green,6,false);add(-600,14.25,0,{yuletide:true,color:gold,"light/lamp":{range:7,intensity:48,castShadow:false}});lamp(-600,5,3)
for(let s of [-1,1]){for(let i=-2;i<=2;i++){let X=-600+s*10,Z=i*10;if(i%2===0)street(X,Z);box(X+s*2,0,Z,2,1,6,green);box(X+s*2,1,Z,2.1,.18,6.1,snow);}for(let i=0;i<6;i++){box(-600+6*s,0,4+i*3,1.8,.24,2,snow,8,false)}}
for(let j=0;j<3;j++)box(-824,j*.68,-9,1.3-j*.22,.9,1.3-j*.22,snow,8,false)
for(let i=-2;i<=2;i++){let x=-600+i*14;{detailAt(x,-51.94,18);box(x,0,-61,13.9,10,18,i===0?cream:i%2?brick:oak,1);box(x,10,-61,14,.52,19,snow);box(x,3,-51,13,.4,2,i%2?green:red);sign(x,4.6,-51.42,['TOYS','HOLLY','BAKERY','KINGSTON BANK','GIFTS','MAIN ST','DINER'][i+3])}if(!i)continue;box(x,0,-17,4,9,4,green,5,false);box(x,0,24,5,8,5,green,5,false);box(x,0,11,3,.6,.8,oak);box(x,.6,11.3,3,.65,.15,oak)}
detailAt(-548,0,14,-1.57);box(-533,0,0,20,15,42,cream,1);for(let z=-18;z<=18;z+=5)box(-547,0,z,1.6,12,1.6,snow,7);box(-545,12,0,9,2,43,cream);box(-533,15,0,21,1,43,snow);box(-533,16,0,8,6,8,cream,1);box(-533,22,0,9,.42,9,cream);box(-533,22.42,0,9.1,.19,9.1,snow)
for(let i of [1,2,3,4,5,6,8,9,10]){let [,X,Z]=stops[i];Z-=i===8?38:i===9?36:i===10?26:18;let clamp=i===8,w=clamp?31:i===6?24:15,d=clamp?44:29,h=clamp?12:7
let angle=i===3?-2.12:0,cs=Math.cos(angle),sn=Math.sin(angle);if(i===3){X=-526;Z=-42}
function b(x,y,z,W,H,D,c,k,s){return box(X+x*cs+z*sn,y,Z+z*cs-x*sn,W,H,D,c,k,s,angle)}function label(y,z,t){sign(X,y,Z+z,t,18)}
if(i===1){add(X,0,Z,{peltzer:true});frontDoor=add(X,1.89,Z+.12,{wreath:true});lamp(X,3.43,Z+1,13);rooms(add,X,Z)
b(0,0,-4.5,12,.78,9,oak);b(2.4,0,1.2,8.2,.78,2.4,cream);for(let j=0;j<5;j++)b(0,0,3.84-j*.32,3,.156*(j+1),.33,snow);for(let s of [-1,1]){b(s*5.92,.76,-4.5,.18,4.44,9,cream,1)}b(0,3,-.1,1.31,2.22,.16,ink);b(0,.76,-8.92,12,4.47,.17,cream,1);b(-8,0,-4.9,4,.78,8.88,cream);b(-9.92,0,-4.9,.16,3.48,8.88,cream);b(-8,0,-9.26,4,3.48,.16,cream);b(-8,3.4,-4.9,4,.08,8.88,cream);b(-8,1,-6,2,.85,1.1,oak);lamp(-8,2.8,-4,13);box(X+36,0,Z+40,21,11,19,brick,1);box(X+27,0,Z+48,7,16,7,cream,7);continue}

b(0,0,-d,w*2,h,.5,clamp?blue:brick,clamp?2:1);for(let s of [-1,1]){b(w*s,0,-d/2,.45,h,d,clamp?blue:brick,1);b(s*(w+3)/2,0,0,w-3,h,.45,clamp?blue:brick,clamp?2:1)}b(0,3.7,0,6,h-3.7,.6,cream);if(i!==2)b(0,-.04,-d/2,w*2,.08,d,cream,4,false);else{for(let s of [-1,1])b(s*10.5,-3,-14,9,3,29,cream);b(0,-3,-2,12,3,4,snow);b(0,-3,-26.5,12,3,5,snow)}if(i!==6)b(0,h,-d/2,w*2+1,.6,d+1,X<0?snow:ink);else{for(let s of [-1,1])b(15*s,h,-d/2,18,.5,d,snow);shutter=b(0,h,-d/2,12,.42,d,ink);b(3,1,1,.5,.6,.3,red,3)}
if(!clamp&&i!==3)label(5.2,.38,['','PELTZER','Y M C A','KINGSTON CINEMA','DORRY’S TAVERN','KINGSTON HIGH','MONTGOMERY WARD','','CLAMP CENTER','MR. WING • ANTIQUES','MIDTOWN MARKET'][i]);lamp(X+2*sn,i===3?3:4,Z+2*cs,i===3?55:clamp?130:12,i===3?[.88,.09,230]:gold);lamp(X-12*sn,5,Z-12*cs,13,cream)
if(i===5){for(let j=0;j<5;j++)b(0,0,2-j*.4,10,.12*(j+1),.42,cream);b(24,0,-17,18,9,20,brick,1);sign(X+24,4,Z-6,'SCIENCE');b(-33,0,-12,23,.07,40,green)}
if(i===10||i===9){let court=i===9?20:10
b(0,-.08,court/2,78,.13,court,[.59,.014,232],0,false)
for(let s of [-1,1]){let L=i===9?18:0
add(X+s*27,12,Z-13+L/2,{highrise:1,size:[21,24,25+L],color:s===1?brick:[.49,.068,43],passable:false});b(s*27,24,-13+L/2,22,.56,26+L,ink);if(i===9&&s===1)detailAt(X+s*27,Z-12,12,0,false,24.56);else box(X+s*27,24.56,Z-14,8,2.6,6,blue);detailAt(X+s*25,Z+L-.5,13);detailAt(X+s*34,Z+L-.5,13)
for(let j=0;j<6;j++)b(s*25,0,L+1.68-j*.38,4,.16*(j+1),.4,ink);b(s*25,.9,L-.46,3.2,2.8,.26,oak);b(s*25,3.7,L,4,.25,1.5,cream);for(let q of [-1,1])b(s*25+q*1.24,1,L-.25,.13,2.64,.27,gold)
if(i===9){for(let j=0;j<4;j++){let z=2+j*4;b(s*16.35,0,z,.36,4.5,3.6,oak);b(s*16.06,.54,z,.24,2.43,3.28,ink);b(s*16,3.2,z,2.3,.36,3.96,red);for(let l of [-1,0,1])b(s*15.88,.55,z+l,.12,2.43,.08,gold)}
for(let z of [4,10,16]){b(s*13,0,z,.23,11,.23,ink,7);b(s*13,10.6,z,.46,.41,.46,gold,7);b(s*13,.05,z,.52,.62,.52,ink,7);lamp(X+s*12,6,Z+z,11,[.73,.17,35])}
b(s*9,0,.22,11.5,4.5,.55,oak);for(let j=-2;j<=2;j++){b(s*9+j*2,.65,.55,1.84,2.6,.12,ink);for(let d=-2;d<=2;d++)b(s*9+j*2+d*.34,.68,.66,.052,2.58,.08,gold);for(let y of [1.1,2.82])b(s*9+j*2,y,.69,1.84,.064,.08,gold)}b(s*9,3.7,.8,12,.42,2.3,red);b(s*9,3.63,1.96,12,.1,.12,gold);detailAt(X+s*5,Z+18,8,3.14)
}}
}
if(i===9||i===4||clamp){let x=clamp?-17:-7,z=clamp?-11:-10;for(let j=0;j<7;j++)b(x+j*.18,1.01,z,.18,.16,.19,j%2?gold:red,8,false)}
if(i===4||i===9){for(let q=-5;q<=5;q++)detailAt(X+q*2,Z-27,16);detailAt(X+10,Z-5,17);for(let q=0;q<4;q++)detailAt(X-10+q*2,Z-15,8)}

if(i===4){for(let j=0;j<5;j++){b(11,0,-9-j*2,3,1,.54,red);b(11,0,-10-j*2,2,.76,1,oak)}sign(X+12,2,Z-5,'JUKEBOX')}

if(i===2){b(0,0,-14,12,.65,20,blue,4,false);add(X,-1.3,Z-14,{size:[12,4,20],color:blue,'water/body':{clear:4,waves:[.04,.12]},passable:false});b(0,1,-23,2,.3,6,snow)}
if(i===3){add(X,0,Z,{picturePalace:true,rotation:[0,angle,0]});
for(let [t,y,z,size,c] of [['KINGSTON',8.7,2.1,102,'#ffe5aa'],['C I N E M A',7.68,2.1,51,'#97eaff'],['SNOW WHITE AND',5.02,4.75,83,'#091432'],['THE SEVEN DWARVES',4.08,4.75,83,'#091432']])add(X+z*sn,y,Z+z*cs,{rotation:[0,angle,0],text:t,style:`white-space:nowrap;color:${c};font:900 ${size}px Arial;letter-spacing:6px`});
b(0,3.36,2.32,11,2.26,4.58,ink);b(0,7.5,-.6,8,5,1.7,cream);for(let s of [-1,1])b(s*4.1,0,.65,1.62,3.36,1.12,ink);for(let s of [-1,1])b(s*9,0,-6,11,5,.5,ink);b(0,4,-6,2,1,1,ink);lamp(X-7*sn,4,Z-7*cs,13,cream);b(0,1,-28,22,5,.3,snow,3);for(let j=-7;j<=7;j++)if(j)for(let z=-20;z<-6;z+=2)b(j*1.4,0,z,1,1.2,1,red)}
if(i===4||i===9||i===6){b(-7,0,-10,9,1,1,oak);b(-7,1,-10,1,1,.8,gold,7);b(8,0,-12,4,1,2,green);b(12,0,-6,2,3,1,red,3);for(let j=-w+3;j<w;j+=5){b(j,0,-22,2,2,8,oak);for(let k=0;k<8;k++)b(j,2,-25+k,.8,.7,.6,k%2?gold:red)}if(i===6){for(let j=0;j<5;j++){b(-19+j,0,-6,.16,2,.17,oak);b(-19+j,2,-6,.75,.78,.78,j%2?gold:red,8)}for(let j=-5;j<=5;j++)b(0,h+.15,-14+j*2.6,12,.08,.08,cream);sign(X+4,2,Z+1,'SUN',2)}if(i===6)b(14,0,-9,6,6,6,green,6,false)}
if(i===9){for(let t=0;t<6;t++)b(0,0,5-t*.7,5,.13*(t+1),.72,ink);for(let t=0;t<6;t++)b(0,0,.8-t*.7,5,.13*(6-t),.72,ink);for(let t=0;t<8;t++)b(-7,1+t*.115,-10,1.2,.055,1,oak);add(X-5,1,Z-10,{'fx/emit':{smoke:.03,push:[0,.6,0]}});add(X+8,.07,Z+12,{rainpool:true});for(let z of [4,10,16])detailAt(X,Z+z,19);for(let j=0;j<12;j++)b(-9+j*.14,.056,12,.088,.025,1.44,ink,0,false);add(X-8,.1,Z+12,{'fx/emit':{mist:.6,push:[0,2,0]}})}
if(clamp){b(-16,1.04,-29.7,29,4,.32,ink);b(-24,0,-29.7,13,1.04,.32,blue);b(-9,0,-29.7,15,1.04,.32,blue);for(let j=0;j<5;j++)b(-16.5+j*.3,1.1,-29.4,.14,.6,.2,cream);sign(X-16,2.7,Z-29,'VENT  01',4);for(let j=-1;j<=1;j++){b(-20+j*3,0,-14,2,1,4,cream);b(20+j*3,0,-14,1,1.6,1,ink);b(20+j*3,1.6,-14,1.4,.85,2,blue);b(20+j*3,4,-14,1,1,1,snow,3)}fan=b(0,4,-43,12,5,.4,blue,3);sign(X,6,Z-42,'CLAMP • NETWORK');roof(add,X,Z);add(X,0,Z,{regency:true});for(let x of [-19,-6,6,19])for(let z of [-6,-18,-32])add(X+x,5.8,Z+z,{color:[.94,.03,80],'light/lamp':{range:17,intensity:54,castShadow:false}});function panel(x,y,z,w,h,d){add(X+x,y+h/2,Z+z,{clampGlass:true,size:[w,h,d],passable:false})}panel(6,12,-20,50,204,49);panel(-25,12,-23,12,204,43);panel(-30,0,-23,2,12,42);for(let side of [-1,1])for(let j=0;j<4;j++){b(side*(5+j*7),0,3,1.5,12,1.5,cream,7);b(side*13,0,-5-j*10,1.2,12,1.2,cream,7)}b(9,0,14,6.56,1.59,1.8,ink);for(let [txt,y,font] of [['CLAMP',1.22,58],['PREMIERE   REGENCY   TRADE   CENTRE',.69,24],['&   RETAIL   CONCOURSE',.34,24]])add(X+9,y,Z+14.97,{rotation:[0,0,0],text:txt,style:`white-space:nowrap;font:italic 1000 ${font}px Arial;color:#e8e8ea;letter-spacing:3px`});for(let x of [-21,0,21])lamp(X+x,3,Z+3,13,cream);b(0,0,-11,8,.54,8,blue,4,false);add(X,.7,Z-11,{'fx/emit':{mist:1,push:[0,6,0]}});for(let s of [-1,1]){b(s*17,0,-11,10,1,2,ink);for(let j=0;j<14;j++)b(s*9,0,-14-j,3,.25*(j+1),1,ink);b(s*16,0,-27,23,3.5,5,cream);for(let j=0;j<7;j++){b(s*(5+j*3),0,-37,1.4,3,1.4,s>0?ink:blue,7);b(s*(5+j*3),3,-37,1,1,1,s>0?gold:blue,3)}lamp(X+s*15,4,Z-34,s>0?120:14);sign(X+s*15,6,Z-26,s>0?'CLAMP CABLE • LIVE':'SPLICE O’ LIFE');b(s*18,4,-21,12,5,.4,blue,3)}}}
}
export function step(dt){let p=[...having('player','voyage')].find(o=>o.player===me),a=p?.voyage.seat?.at||p?.at;if(p)useHome(p,dt);if(a?.space!==11){if(items.length){for(let o of items)destroy(o);items=[];lights=[];west?.stop(.2);east?.stop(.2);if(hint)destroy(hint)}return}if(rev!==37&&items.length){west?.stop(.1);east?.stop(.1);if(hint)destroy(hint);for(let o of items)destroy(o);items=[];lights=[]}if(!items.length){build();rev=37;west=sound('cdn/music-winter-holiday-bells-celesta-mischievous-strings-loop.mp3',undefined,{loop:true});east=sound('cdn/sfx-distant-manhattan-traffic-harbor-breeze-loop.mp3',undefined,{loop:true});hint=spawn({style:'display:none',text:'',press:{}})}if(frontDoor)doorStep(a,frontDoor,dt);let f=Math.max(0,Math.min(1,.5-a.x/380));west.gain=f*.29;east.gain=(1-f)*.25;let h=hour();for(let [b,power] of lights)b.light.lamp.intensity=h<6||h>=18.5||power===13?power:0
if(Math.random()<f)for(let i=0;i<3;i++){let x=a.x+Math.random()*32-16,y=a.y+10,z=a.z+Math.random()*32-16;if(!sheltered(x,y,z))spawn({flakeX:true,tinsel:8,passable:true,at:[11,x,y,z],color:snow,size:[.043,.043,.04],ends:time.now+6})}
fan.color=[.61+.08*Math.sin(time.now*3),.135,215+30*Math.sin(time.now)];let bench=Math.abs(a.z-11)<5&&Math.abs(a.x+600)<46,switchAt=Math.hypot(a.x+477,a.z-111)<5;hint.style=(bench||switchAt)&&p.voyage.mode===3?'position:absolute;bottom:19%;left:42%;background:#0c2335;padding:11px;color:#ffd586;font:bold 14px Arial':'display:none';hint.text='E / △   '+(switchAt?'Skylight shutters':'Advance time');if((p.voyage.use.pressed||hint.press.pressed)&&p.voyage.mode===3){if(switchAt)closed=!closed;else if(bench)wait()}shutter.at.y=closed?11.2:-20}
