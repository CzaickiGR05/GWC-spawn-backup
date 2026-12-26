import {height,stops,streets,route,clear,trackY} from './metro'
import {loop} from './boulevard'
import {theme,fightScore} from './midScore'
import {sound} from 'lib/sound'
import {promptKey,cueGlass} from './interactGlass'
import {hurt} from './trauma'
import {earnUM} from './umRate'
export const schema='bool',local=true
let things=[],rides=[],gang=[],song,key,until=0,msg='',hint=spawn({style:'display:none',press:{}}),gate
const {hypot,sin,cos}=Math
function add(x,y,z,opt){let t=spawn({at:[14,x,y,z],municipal:true,passable:true,...opt});things.push(t);return t}
function wall(x,y,z,w,h,d){return add(x,y+h/2,z,{size:[w,h,d],passable:false,'physics/body':{shape:'box',fixed:true}})}
function art(x,z,i){return add(x,height(x,z),z,{boulevard:i,rotation:[0,0,0]})}
function sign(x,y,z,text,w){add(x,y,z,{text,rotation:[0,0,0],style:`font:900 ${w}px Arial;color:#fff3bc;letter-spacing:.09em;text-shadow:0 0 12px #ff6a18;white-space:pre;text-align:center`})}
function build(){add(0,-50,0,{size:[7000,100,7000],passable:false,'water/body':{clear:9,waves:[.16,.25]}});art(0,0,0).at.y=0;add(0,0,0,{surfBreak:true});things[0].curbSurvey=true
add(-226,5,46,{pinnacle:17});for(let s of [-1,1])add(-226+19*s,5,52,{fanPalm:4});for(let x of [-190,-116,10,68,160,250,334,420,508,600])for(let z of [-10,64,126,232,286])add(x-10,5,z-10,{pinnacle:18})
let seed=123,r=()=> (seed=seed*16807%2147483647)/2147483647
function approach(x,z,yaw,type){add(x,height(x,z),z,{rotation:[0,yaw,0],frontage:{x,z,yaw,type}})}
function block(x,z,i,yaw=0){if(i<20)approach(x,z,yaw,0);let h=i<20?4:i===30?145:i===31?116:i===32?70:10+i%10*6;art(x,z,i).rotation.y=yaw;wall(x,height(x,z)-.3,z,i<20?20:i>=30?29:26,h+.7,i<20?13:24).rotation=[0,yaw,0]}
let lots=[]
function reserve(x,z,R){return height(x,z)<4.98||Math.abs(height(x+12,z+12)-height(x-12,z-12))>1.35||clear(x,z)<R+11||clear(x,z,[loop])<R+3||lots.some(([a,b,h])=>hypot(x-a,z-b)<R+h)||stops.some(([,a,b],j)=>Math.abs(x-a)<R+([39,36,30,38,26,20,40,10,24,98,20,25,86,34][j])&&z>b-R-(j===9?180:j===12?68:40)&&z<b+R+16)}
for(let x=-340;x<650;x+=5)for(let z=-335;z<337;z+=5){if(clear(x,z)<26||reserve(x,z,16)||x< -140&&z< -153||x>120&&z< -114||x< -250&&z>140)continue;lots.push([x,z,16]);block(x,z,20+Math.floor((x>180&&z>60?5:0)+r()*(x>180&&z>60?5:6)));if(r()<.29)sign(x,height(x,z)+5,z+12.3,['ATOMIC • DINER','GAS   66','PALMS','ARCADE'][Math.floor(r()*4)],107);add(x+14,height(x,z),z+12,{canopy:2})}
for(let path of streets)for(let j=1;j<path.length;j++){let [x,z]=path[j-1],[X,Z]=path[j],L=hypot(X-x,Z-z);for(let v=0;v<L;v+=28)for(let s of [-1,1]){let a=x+(v*(X-x)+s*25*(Z-z))/L,b=z+(v*(Z-z)-s*25*(X-x))/L;if(a> -340&&b> -340&&(a<600||b>0)||a>790&&b>200||reserve(a,b,12))continue;lots.push([a,b,12]);let yaw=Math.atan2(-s*(Z-z),s*(X-x));block(a,b,10+Math.floor(r()*5),yaw);let tx=a-9*cos(yaw)+9*sin(yaw),tz=b+9*sin(yaw)+9*cos(yaw);if(clear(tx,tz)>10&&hypot(tx+741,tz-24)>22)add(tx,height(tx,tz),tz,{canopy:j%5})}}
for(let x=-295;x<602;x+=32)for(let z=-74;z<314;z+=32){if(clear(x,z)<22||lots.some(([a,b])=>hypot(x-a,z-b)<29)||stops.some(([,a,b])=>hypot(x-a,z-b+12)<39))continue;let y=height(x,z);if(y<5)continue;if(r()<.27)add(x,y,z,{pinnacle:19});else{for(let s of [-1,1])add(x+6*s,y,z,{canopy:1+Math.floor(r()*4)});add(x,y,z+6,{pinnacle:20})}}
for(let j=0;j<200;j++){let x=165+r()*400,z=-380+r()*281;if(!lots.some(([a,b])=>hypot(x-a,z-b)<19)&&height(x,z)>5&&clear(x,z)>15&&hypot(x-330,z+240)>61&&hypot(x-330,z+218)>44)add(x,height(x,z),z,{canopy:j%4})}
for(let j=0;j<3100;j++){let x=-940+r()*645,z=-565+r()*865;if(height(x,z)>4.8&&clear(x,z)>14&&!lots.some(([a,b])=>hypot(x-a,z-b)<19)&&!stops.some(([,a,b],i)=>hypot(a-x,b-z-(i===9?90:10))<(i===9?110:46)))add(x,height(x,z),z,{canopy:j%5})}
for(let j=0;j<1350;j++){let x=-900+r()*1900,z=-590+r()*950;if(height(x,z)<5||reserve(x,z,3))continue;add(x,height(x,z),z,{canopy:j%5})}
for(let j=0;j<2450;j++){let x=j<1750?834+r()*620:-970+r()*1920,z=j<1750?250+r()*420:-640+r()*240,y=height(x,z);if(y>2&&y<95&&clear(x,z)>22&&stops.every(([,a,b])=>hypot(x-a,z-b)>45)&&Math.abs(z-560)>16&&Math.abs(z-x*.984+360)>21&&hypot(x-1300,z-475)>58&&hypot(x-1140,z-589)>32)add(x,y,z,j%3?{canopy:5+j%5}:{fanPalm:j%5})}
for(let [i,[name,x,z]] of stops.entries()){let y=height(x,z);if([3,6,8].includes(i))approach(x,z,0,i);if(i===8){add(x,y,z,{butterflyHouse:true});for(let s of [-1,1]){wall(x+s*8.7,y,z-6,15.4,2.7,.29);wall(x+s*16.3,y,z-12,.25,3,12)}wall(x,y,z-18,32.6,3,.25);wall(x,y+2.65,z-12,32,.16,12);continue}if(i===9){
add(x,5,z,{westView:true});let X=(u,v)=>-486+(u+30)*cos(.896)-v*sin(.896),Z=(u,v)=>-146+(u+30)*sin(.896)+v*cos(.896),solid=(u,v,w,h,d)=>wall(X(u,v),5,Z(u,v),w,h,d).rotation=[0,-.896,0]
solid(-30,-27,65,10,14);solid(-30,-19,16,10,2.2);for(let j=0;j<8;j++)solid(-30,-15.56-j*.168,5.6,.17*(j+1),4.43-j*.336)
for(let a of [-58,-44,-16,-3])add(X(a,-10),5,Z(a,-10),{canopy:2});for(let [side,j] of [[-1,0],[-1,2],[-1,3],[1,1],[1,3],[1,5]]){let u=15+side*6.77,v=-34.5+j*3;add(X(u,v),5.14,Z(u,v),{boulevard:6+j%3,rotation:[0,-.896+side*Math.PI/2,0]});solid(u,v,5,1.64,2)}for(let u of [0,8])solid(u,-5,.27,8,.33)
for(let j=0;j<15;j++){let d=49.7+j*.96;wall(x-2+sin(.76)*d,5,z-116-cos(.76)*d,85,2.85+.47*j,.96).rotation=[0,-.76,0]}
continue}add(x,y,z,{pinnacle:i});for(let s of [-1,1])for(let u=0;u<4;u++){let X=x+s*(i===0?54:32),Z=z-u*12;if(clear(X,Z)>13&&height(X,Z)>4&&i!==7&&i!==12&&i!==13)add(X,height(X,Z),Z,{canopy:(u+i)%5})}if([1,2,10].includes(i))block(x,z-[0,16,23,0,0,0,0,0,0,0,24][i],i===1?32:i===2?30:31);if([3,6,8].includes(i)){let w=i===8?11:19,h=i===8?4:7;for(let s of [-1,1]){wall(x+s*(w/2+1),y,z-6,w-2,h,.25);wall(x+s*w,y,z-14,.4,h,16)}wall(x,y,z-22,w*2,h,.4);wall(x,y+h,z-14,w*2,.55,20);add(x,y+3,z-13,{color:[.86,.13,64],'light/lamp':{intensity:54,range:11,castShadow:false}})}else if(![7,13].includes(i))wall(x,y,z-(i===9?28:i===0?23:16),i===9?62:29,[12,65,130,0,17,14,0,0,0,11,105,18,5][i],22)
if(i===3)gate=add(x,y+2,z-1,{size:[6,4,.46],'shape/box':true,color:[.36,.03,230]});if(i===4){sign(x,y+6.2,z+2.6,'THE GOLDEN AGE    •    7:30',118);sign(x-12,y+16,z+1.6,'C\nI\nN\nE\nM\nA',210)}if([0,1,2,9,10,11].includes(i))sign(x+(i===1?24:0),y+(i===11?16:i===9?7:9),z+(i===11?-1.8:i===9?-12:1),['BETA FORCE','DIAMONDS','DevTech','','','','','','','MUNICIBERG HIGH','INSURICARE','MUNICIBERG BANK'][i],142)}
for(let j=0;j<4;j++)add(-76+32*(j%2),0,388+19*Math.floor(j/2),{boulevard:5});wall(-60,4,376,13,1,57)
add(1300,5,475,{pinnacle:14});wall(1300,5,451,46,18,42);add(1140,124,410,{pinnacle:15,vent:true});add(1140,125,410,{size:[10,5,10],"fx/emit":{smoke:5,glow:2,push:[0,7,0],out:2,lasts:0},color:[.72,.21,39]});add(1140,0,582,{pinnacle:16,cataract:true});sign(342,18,390,'D E V T E C H',221);sign(-60,9,365,'NOMANISAN  /  FERRY',113);for(let j=0;j<320;j++){let a=j*2.4,R=32+r()*119,x=1140+R*cos(a),z=410+R*sin(a),y=height(x,z);if(y<9||hypot(x-1140,z-589)<29)continue;add(x,y-4,z,{boulevard:34,size:[6+r()*13,9+r()*25,7+r()*10],rotation:[.32,a,.21]})}for(let [x,y,z] of [[1140,2,603],[192,67,44],[186,71,43]])add(x,y,z,{'fx/emit':{smoke:z===603?0:4,fire:z===603?0:3,mist:z===603?6:0,out:3,lasts:6,push:[1,6,0]}})
for(let j=0;j<21;j++){let a=j*2.4,d=1330+510*sin(j*44);add(155+d*cos(a),226+82*cos(j*9),d*sin(a),{cotton:true,size:[1+.48*sin(j),.76+.25*sin(j),1],rotation:[0,1.57-a,0]})}
for(let i=0;i<105;i++){let train=i<4,ped=i>53;rides.push([art(0,0,train?1:ped?2:6+i%3),route(train?loop:streets[i%6]),train?-i*15:i*67,train?19:ped?1.2:10,ped])}}
export function bots(){return gang.filter(o=>!o.valeDead)}
export function strike(p,x,y,z,r,n,s,u,f,only){let hit=false;for(let o of bots()){if(only?only!==o:hypot(o.at.x-x,o.at.y+1-y,o.at.z-z)>r+1)continue;hit=true;o.valeHP-=n;earnUM(p.voyage,3);sound('cdn/sfx-metal-clank.mp3',o);if(o.valeHP<=0){o.valeDead=true;o.at.y=-60}}return hit}
export function step(dt){for(let p of having('player','voyage'))if(p.player===me){let v=p.voyage,a=v.seat?.at||p.at;hint.style='display:none';if(a.space!==14||!v.inGame){if(things.length){for(let o of things)destroy(o);things=[];rides=[];gang=[];song?.stop(.4);key=null}return}if(things.length&&(!things[0].curbSurvey||!rides.length||typeof rides[0][1]!=="function")){for(let o of things)destroy(o);things=[];rides=[];gang=[]}if(!things.length)build();let d=(x,z)=>hypot(a.x-x,a.z-z),t=time.now
for(let [o,path,start,speed,ped] of rides){let train=speed===19,[x,z,angle]=path(start+t*speed);if(!train)z+=ped?10:3;o.at=[14,x,train?trackY(x,z)+.88:height(x,z)+.1,z];o.rotation.y=angle}
gate.at.x=520+6*Math.max(0,Math.min(1,(12-d(520,-490))/6));let i=stops.findIndex(([,x,z])=>d(x,z)<12),zone=d(1300,506)<48?1:d(-510,425)<42?2:0
if(zone&&!gang.length)for(let j=0;j<4;j++){let o=art((zone===1?1300:-510)+j*6-10,zone===1?505:435,zone===1?3:4);if(zone===1&&j===3){o.boulevard=33;o.turret=true}o.valeHP=85;o.next=t+3+j;gang.push(o)}if(!zone&&gang.length){for(let o of gang)o.at.y=-60;gang=[]}
for(let o of bots()){let q=o.at,l=d(q.x,q.z);o.rotation.y=Math.atan2(q.x-a.x,q.z-a.z);if(o.turret){q.y=7.3+.4*sin(t*2);if(l<24&&t>o.next&&!v.seat){hurt(p,5,'HOVER TURRET',0,1,.15);o.next=t+4}continue}if(l>2){q.x+=(a.x-q.x)*dt*2/l;q.z+=(a.z-q.z)*dt*2/l}else if(t>o.next&&!v.seat){hurt(p,4,'MACHINE STRIKE',0,1,.15);o.next=t+4}}
const track=v.mode===2||p.lboScore?null:zone&&bots().length?fightScore:theme
if(track!==key){song?.stop(track?.6:.15);song=track?sound(track,null,{gain:.27,loop:true,group:'music'}):null;key=track}
if(v.mode===3&&!v.seat&&(i>=0||until>t||zone)){hint.style=cueGlass+'bottom:21%;';hint.text=t<until?msg:i<0?'SECURITY PERIMETER':promptKey(v)+'   '+(i===7?'Launch to Everjust Harbor':i===13?'Ferry to Nomanisan':stops[i][0]);if(i>=0&&(v.use.pressed||hint.press.pressed)){msg=i===3?'No capes!':stops[i][0]+'  /  DISCOVERED';until=t+2;sound('cdn/sfx-soft-electronic-chime.mp3');if(i===7||i===13){let [,x,z]=stops[20-i];p.at=[14,x,height(x,z)+1.4,z];p.motion.move.vy=0;msg=stops[20-i][0]}}}
}}
