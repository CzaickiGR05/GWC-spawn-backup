import {lines} from './gesellLines'
import {hill} from './patagonia'
import {sound} from 'lib/sound'
import {magnet,resetField} from './polarity'
import {draw} from './pad'
import {cast} from './catalog'
import {equip} from './outfits'
const {sin,cos,atan2,hypot:H,min,max,abs,PI}=Math,hide='display:none',tear='cdn/sfx-steel-groaning-metal-tear.mp3',snap='cdn/sfx-metallic-snap-zing.mp3',blast='cdn/sfx-thunderous-metal-crash-sub-bass-impact.mp3'
function wipe(p,s){resetField(p);for(let o of s.pool)destroy(o);s.pool=[];p.caseCam=null}
function quit(p,s,back){wipe(p,s);for(let b of s.ui)destroy(b);s.voice?.stop(.15);s.song.stop(.3);let v=p.voyage;v.activeSkinIds=s.before;v.mode=3;v.story=0;v.singlePerspective=false;p.inquiry=null;p.returnDesk=back;v.cool=0;p.ripTouch=false}
function line(s,i){if(s.said[i])return;s.said[i]=true;s.voice?.stop(.14);s.voice=sound(lines[i][1],undefined,{group:'voice'});s.caption=lines[i][0];s.until=s.t+[9,7,3,2,5,6,6,5,4,5,3][i]}
export function beginIron(p){let v=p.voyage,s=p.inquiry={stage:'patrol',before:v.activeSkinIds,pool:[],ui:Array.from({length:5},()=>spawn({press:{},style:hide,text:''})),said:{},t:0,kills:0,stealth:0,retries:0,task:'Reach the lodge',guide:'Flight: hold Jump. Strike in midair to crush. Aim + Throw: strip weapons or tear highlighted fixtures. Pulse reflects shots. Throw steel at both cyan coils.',song:sound('cdn/music-tense-cinematic-1960s-espionage-cellos-electric-guitar-loop.mp3',undefined,{gain:.19,loop:true})};equip(p,cast[30],cast[30].skins[10]);v.mode=3;v.charge=0;zone(p,s,0);line(s,0)}
function zone(p,s,n){wipe(p,s);Object.assign(s,{n,en:[],tools:[],gate:false,key:false,opened:false,boss:null,coils:[],pipes:[],start:s.t,alert:false,lure:null});let space=28+n,at=s.at=(x,y,z)=>[space,x,y+100,z],obj=s.obj=(k,x,y,z,solid=false,scale=1)=>{let o=spawn({at:at(x,y,z),rotation:[0,0,0],patagonia:k,passable:!solid,size:[scale,scale,scale]});s.pool.push(o);return o},loose=s.loose=(k,x,y,z)=>{let o=obj(k,x,y,z);o.isMetallic=true;return o},tool=(k,x,y,z,name)=>{let o=obj(k,x,y,z,k===6);s.tools.push({o,name});return o},enemy=s.enemy=(k,x,z)=>{let y=n?0:hill(x,z),o=obj(k,x,y,z),gun=k===23?null:obj(10,x,y,z),e={o,gun,k,hp:k===23?700:k===20?90:156,x,z,next:s.t+2,ray:obj(25,x,y,z),armed:true};s.en.push(e);return e},light=(x,y,z,c)=>{let o=spawn({patagonia:0,at:at(x,y,z),passable:true,color:c,'light/lamp':{range:15,intensity:39,castShadow:false}});s.pool.push(o)}
let z=[87,6,4][n];p.at=at(0,1.01+(n?0:hill(0,z)),z);p.rotation.y=0;p.motion.move.vy=0;mainCamera.eye.look.turn=0;mainCamera.eye.look.tilt=-.17;p.voyage.hp=100;s.coin=obj(15,0,1,z,false,.104)
if(!n){for(let side of [-1,1])obj(29,side*14,0,23,true);obj(1,0,0,0,true);obj(3,0,0,0,true);for(let i=0;i<115;i++){let x=(i%2?-1:1)*(14+17*(.5+.5*sin(i*61))),z=-34+i*17%138;obj(2,x,hill(x,z),z,true,.62+.55*abs(cos(i*17)))}tool(6,0,0,21,'IRON GATE');for(let j of [-1,1]){for(let i=1;i<=2;i++)obj(6,j*i*10.8,0,21,true);obj(19,j*9,0,17,true);for(let z of [27,44,63]){loose(8,j*6,hill(6,z)+.65,z);enemy(20,j*4,z-4)}}}
if(n===1){obj(4,0,0,0,true);for(let j of [-1,1]){for(let z of [-5,0,5]){loose(9,j*6,3.25,z);loose(18,j*3.4,0,z);let knife=loose(28,j*5,-.05,z);knife.rotation.y=1.57}light(j*6,3,0,[.88,.15,62])}enemy(21,2,-1);enemy(22,-2,-2);tool(14,0,1.25,-6.5,'OVERRIDE');s.hatch=obj(16,0,0,-8.4);line(s,4)}
if(n===2){obj(5,0,0,0,true);for(let j of [-1,1]){tool(11,j*5,5,-7,'CONDUIT');s.pipes.push(s.tools.at(-1));for(let z of [3,-6,-19,-35]){enemy(20,j*6,z);loose(8,j*9,.65,z)}for(let z of [2,-18,-36])light(j*6,4,z,[.72,.15,234]);let o=obj(12,j*6,0,-39,true);s.coils.push({o,hp:3});let u=tool(13,j*7,5.7,-26,'TURRET');s.en.push({o:u,hp:130,k:13,next:s.t,armed:true,ray:obj(25,0,0,0)});loose(16,j*4,0,-22)}s.door=obj(7,0,4,-12,true);s.boss=enemy(23,0,-33);s.shield=obj(26,0,0,-33,false,1);line(s,5)}
}
function near(a,b){return H(a.x-b.x,a.z-b.z)}
export function ironStory(p,d,k,menu){let s=p.inquiry,v=p.voyage,a=p.at,m=p.motion.move,[title,sub,prompt,button,win]=s.ui;for(let o of s.ui)o.style=hide
let floor=100+p.size.y*.5+(s.n?0:hill(a.x,a.z));if(a.y<floor){a.y=floor;if(m.vy<0)m.vy=0}
if(v.mode===4){if(k===0)v.mode=3;if(k===1){quit(p,s,false);v.story=16;v.singlePerspective=true;beginIron(p)}if(k===2)quit(p,s,menu);return}
let I=draw(p,null),t=s.t+=d,n=s.n,u=t-s.start,x=a.x,z=a.z,y=a.y-100,j=p.polarity,at=s.at,base='position:absolute;left:50%;transform:translateX(-50%);text-align:center;white-space:pre-line;color:#fff;font:bold 13px Arial;padding:8px 14px;background:#091221df;border-bottom:2px solid #bba47b;border-radius:4px;',pad=v.padCheck.label,touch=pointer.touch
function label(o,text,style){o.text=text;o.style=base+style}
if(s.until>t)label(sub,s.caption,'top:15%;width:65%')
if(s.out){let h=t-s.out;p.caseCam={at:at(1.8,2.6,-26),r:[-.42,.42,0],f:.76};s.coin.at=at(0,1.26,-29.58);s.coin.rotation=[min(1,h/6)*1.57,h<6?h*12:0,0];s.file.at.y=101.28+min(1,h*.35);if(h>14){v.mode=3;draw(p,null,true);label(win,`LEVEL COMPLETE\nREVENGE IS MAGNETIC\n\n${s.kills} defeated    •    ${s.stealth} disarms    •    ${s.retries} retries\n${Math.floor(s.finish/60)}m ${Math.floor(s.finish%60)}s\n\n${pad?'✕':touch?'TAP':'ENTER'}    RETURN TO STORY`,'top:24%;padding:18px;line-height:1.65;font-size:15px;cursor:pointer');if(win.press.pressed||v.ok.pressed)quit(p,s,true)}return}
if(v.pause.pressed||I.pause){v.mode=4;draw(p,null);return}
if(!n&&u<16&&!s.play){let f=u/16,r=.41*(1-f*f*(3-2*f)),l=4+f*2;p.caseCam={at:at(x+sin(r)*l,y+.52+f,z+cos(r)*l),r:[-.10,r,0],f:.83};s.coin.at=at(x+.35,y+.18+.12*abs(sin(t*3)),z-.39);s.coin.rotation.y=t*5;if(H(p.walk.move.forward,p.walk.move.right)||v.fire.pressed||p.walk.jump.held||I.fire||v.focusGun.held)s.play=true;else return}
p.caseCam=null;s.coin.at=at(0,-90,0);if(!n&&z<72)line(s,1);if(n===1&&u>5){line(s,10);if(!s.reinforced){s.reinforced=true;for(let side of [-1,1])for(let z of [7,9])s.enemy(20,side*1.45,z)}}
if(!n){if(!s.gate&&z<21.4&&z>20&&y<4.6)a.z=21.4;a.x=max(-32,min(32,x));a.z=max(-25,min(106,z));a.y=min(142,a.y);if(z<10.5&&z>7&&abs(x)<2&&y<5){zone(p,s,1);return}}
if(n===1){a.z=min(9.6,z);if(s.key&&z< -7&&abs(x)<2){zone(p,s,2);return}}
if(n===2){a.x=max(-14,min(14,x));a.z=max(-46,min(s.opened?12:12,z));if(!s.opened&&a.z< -11.2)a.z=-11.2;a.y=min(a.y,106.7)}
if(n===1){a.x=max(-10.5,min(10.5,x));a.z=max(-9.2,min(9.3,z));a.y=min(a.y,104.35)}
if(n===2&&s.opened&&z< -12){line(s,6);s.meet??=t;if(t-s.meet>6)line(s,7)}
let shield=s.coils.some(c=>c.hp>0),cam=mainCamera.rotation,dx=-sin(cam.y),dz=-cos(cam.y),best=-1,target,focus,aim=v.lt.held||v.focusGun.held||p.ripTouch,live=e=>e.hp>0&&e.o.at&&(!n||n!==2||s.opened||e.o.at.z> -12),available=s.en.filter(live),remain=s.en.filter(e=>e.hp>0).length
function score(o){let b=o.at,l=near(a,b)||.01;return l>36?-2:((b.x-x)*dx+(b.z-z)*dz)/l-.006*l}
for(let e of [...available,...s.coils.filter(c=>c.hp&&s.opened)]){let h=score(e.o)+(e===s.boss&&shield?-.5:0);if(h>best&&h>.48){best=h;target=e}}
for(let e of s.tools)if(!(e.name==='OVERRIDE'&&(remain||!s.reinforced))&&!e.done&&e.o.at&&near(a,e.o.at)<19&&(score(e.o)>.48||near(a,e.o.at)<4)&&(!focus||score(e.o)>score(focus.o)))focus=e
let stealth=!s.alert&&!n,strip=stealth&&target?.gun&&target.armed,action=focus?.name||(strip?'SILENT DISARM':stealth?'COIN PING':'');if(action)label(prompt,(touch?'RIP + HURL':pad?'L2 + R2':'RMB + LMB')+'   /   '+action,'top:54%;color:#9bfaff;')
function hurt(e,h,um){if(e.hp<=0||e===s.boss&&shield)return;let b=e.o.at;e.hp=max(0,e.hp-(e===s.boss&&um?e.hp>35?min(105,e.hp-1):e.hp:h));e.stun=t+.34;e.o.rotation.x=-.28;sound(snap,undefined,{gain:.32});if(!e.hp){s.kills++;e.ray.at.y=1;e.o.rotation.x=-1.55;e.o.at.y+=.21;if(e.gun&&!e.gun.lifted)e.gun.at.y-=.92;if(e===s.boss){s.out=t;s.finish=t;v.cleared|=32768;s.file=s.obj(17,0,1.24,-30);line(s,9);page.moment('Miami. The Hellfire Club.',10,9)}}}
s.pullIron=held=>{if(t<s.ripAt)return true;s.ripAt=t+.21;if(!held){s.alert=true;return false}if(focus){if(focus.name==='OVERRIDE'&&(remain||!s.reinforced))return false;focus.done=true;let o=focus.o;sound(tear);if(focus.name==='IRON GATE'){s.gate=true;o.at.x=13;o.at.z=18;o.rotation.y=1.32}else if(focus.name==='OVERRIDE'){s.key=true;s.hatch.at.x=3;o.at.y+=1}else if(focus.name==='CONDUIT'){o.at.y=101;o.rotation.y=1.57;if(s.pipes.every(q=>q.done)){s.opened=true;s.door.at.y+=9;sound(blast)}}else{let e=s.en.find(q=>q.o===o);hurt(e,180);o.at.y=101;o.isMetallic=true}return true}
if(target?.gun&&target.armed){target.armed=false;let o=target.gun;o.isMetallic=true;o.at=at(x+1,y-.8,z-1);o.rotation.z=.5;sound(tear);if(stealth){s.stealth++;line(s,2)}return true}if(stealth){s.lure={x:x+dx*14,z:z+dz*14,end:t+6};line(s,3);sound(snap);return true}return false}
s.contact=(q,l)=>[...available,...s.coils.filter(e=>e.hp)].some(e=>{let b=e.o.at;return H(q[1]-b.x,q[2]-b.y-(e.k===13?0:e.k?1:2),q[3]-b.z)<1.15+l*.6})
s.trajectory=q=>{if(!target)return;let b=target.o.at;return [b.x-q[1],b.y+(target.k===13?0:target.k?1:2)-q[2],b.z-q[3]]}
s.umPoint=()=>target?{distance:near(a,target.o.at),y:target.o.at.y}:null
s.ironHit=(q,R,h,um)=>{let hit=false;for(let e of available){let b=e.o.at;if(H(q[1]-b.x,q[3]-b.z,q[2]-b.y-1)<R+1.4){hurt(e,h,um);hit=true;s.alert=true}}
if(R===2)for(let c of s.coils)if(c.hp&&H(c.o.at.x-q[1],c.o.at.z-q[3])<3){if(!--c.hp){c.o.at.y-=9;sound(blast);if(!s.coils.some(e=>e.hp)){s.shield.at.y=20;line(s,8);page.moment('Containment failed',10,8)}}}return hit}
let trigger=v.fire.held||v.rt.held||I.fire||pointer.buttons&1;if(trigger&&!s.trigger)I.fire=true;s.trigger=trigger
v.cool=max(0,v.cool-d);magnet(p,d,I,[],null,()=>{});j=p.polarity
if(s.lure?.end>t){let q=s.lure;s.coin.at=at(q.x,hill(q.x,q.z)+1,q.z);s.coin.rotation.y=t*7}
function damage(h){if(!(s.last>t)){s.last=t+.59;v.hp=max(0,v.hp-h);p.impactTime=time.now;sound(snap)}}
for(let e of available){let o=e.o,b=o.at,L=near(a,b)||.01,gun=e.k===13,boss=e.k===23,ang=atan2(x-b.x,z-b.z),sneak=!n&&!s.alert;e.ray.at.y=1;if(!e.hp)continue;if(e.stun>t)continue;o.rotation.x=0
if(sneak){let q=s.lure?.end>t?s.lure:{x:e.x+4*sin(t*.44+e.z),z:e.z};o.rotation.y=atan2(q.x-b.x,q.z-b.z);if(L<3||L<15&&cos(ang-o.rotation.y)>.77&&y-b.y+100<4)s.alert=true;if(near(q,b)>.24){b.x+=sin(o.rotation.y)*d*1.6;b.z+=cos(o.rotation.y)*d*1.6}e.ray.at=at(b.x,b.y-99.86,b.z);e.ray.rotation=[-Math.atan(.225*cos(o.rotation.y)),o.rotation.y,-Math.atan(.225*sin(o.rotation.y))];e.ray.size=[1,1,1];e.ray.patagonia=27}
else{let l=e.armed?13:1.8;o.rotation.y=ang;if(!boss&&!gun&&L>l){b.x+=(x-b.x)/L*d*2.6;b.z+=(z-b.z)/L*d*2.6}if(L<l+4&&(!boss||!shield)&&(!gun||z< -11)){if(t>e.next-.74){let dy=a.y-b.y-(gun?0:1);e.ray.patagonia=25;e.ray.at=at((b.x+x)/2,(b.y+a.y+(gun?0:1))/2-100,(z+b.z)/2);e.ray.rotation=[-atan2(dy,L),ang,0];e.ray.size=[1,1,H(L,dy)]}if(t>e.next){e.next=t+2.4+abs(sin(b.x));if(j?.shield>time.now)hurt(e,42);else if(e.armed||L<2.3)damage(gun?9:6)}}else e.next=t+1}
if(!n)b.y=100+hill(b.x,b.z);if(!gun&&!boss){o.rotation.z=.037*sin(t*10+e.x);o.rotation.x=.028*cos(t*10+e.x)}if(e.armed&&e.gun){e.gun.at=at(b.x,b.y-100,b.z);e.gun.rotation.y=o.rotation.y}}
if(n===2&&[-4,-20,-34].some(h=>abs(h-z)<1)&&abs(x)<7&&y<1.2)damage(4)
if(!v.hp){s.retries++;s.reinforced=false;zone(p,s,n);return}
s.task=!n?(s.gate?'Reach the tavern':'Infiltrate the lodge'):n===1?remain||!s.reinforced?'Clear the tavern   /   '+remain:s.key?'Descend behind the bar':'Pull the bar override':!s.opened?'Short both conduits   /   '+s.pipes.filter(q=>q.done).length+' of 2':shield?'Overload coils   /   '+s.coils.map(c=>c.hp).join('  •  '):'Vault Director   /   '+Math.ceil(s.boss.hp/7)+'%';label(title,'0'+(n+1)+'   //   '+s.task,'top:5%;color:#ffe0a1;')
}
