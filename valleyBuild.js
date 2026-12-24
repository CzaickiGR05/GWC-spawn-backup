import {earnUM} from './umRate'
import {vale} from './vale'
import {sound} from './heroMix'
import {drop} from './gannoid'
import {hurt} from './trauma'
import {levels} from './dragonProfile'

let planted=0,objects=[],units=[],tracks=[],live=false,cap,balloon,arena=false
const {sin,cos,hypot,abs,min,max}=Math
function make(data){let o=spawn({realm:true,passable:true,...data});objects.push(o);return o}
function put(k,x,z,y=vale(x,z),r=0,s=1){let o=make({at:[4,1200+x,y,z],jewel:k,passable:k===7||k>=9&&k!==10&&k!==12||k===14,rotation:[0,r,0],size:[s,s,s]});if(k>=16){units.push(o);o.valeNest=[x,z,y];o.valeHP=k===22?500:k===21?80:k===20?40:k===17?35:12}return o}
function music(name,gain,where){tracks.push(sound(name,where,{gain,loop:true}))}
let gates=['Stone Hill','Dark Hollow','Town Square','1998 Story Gate'],points=[]
export function realmOn(on){if(on===live&&planted===3&&(!on||balloon?.at))return;if(on&&live){for(let u of objects)if(u.realm)destroy(u);for(let t of tracks)t.stop(0);objects=[];units=[];tracks=[];points=[]}live=on;if(!on){for(let o of objects)if(o.realm)destroy(o);for(let t of tracks)t.stop(0);objects=[];units=[];tracks=[];points=[];arena=false;return}
planted=3
let state=492,rnd=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
for(let i=0;i<4300;i++){let x=rnd()*208-104,z=rnd()*208-104,d=hypot(x,z),y=vale(x,z),edge=min(abs(x-2*sin(z*.12)),abs(z-x*.15+2*sin(x*.14)));if(y<.2||d>104||d<13.4||edge<2.8)continue;let rock=i%11===0,scale=rock?.25+rnd()**3*1.2:.56+rnd()*.83;make({strand:rock?3+i%3:i%3,at:[4,1200+x,y-.09,z],rotation:[0,i,0],size:[scale*1.32,scale*.85,scale],color:rock?[.63,.06,58]:[.56,.16,132]})}
make({meadowAir:true,at:[4,1200,4,0]})
make({at:[4,1200,-9.9,0],size:[240,20,240],'water/body':{clear:5,waves:[.08,.1]}})
put(14,0,0,2);put(5,-5,0,2.13,0,.82);points.push([-5,0,'Golden Guardian'],[68,60,'Balloonist'],[-52,61,'Challenge the Bully Captain'])
for(let i=0;i<46;i++){let a=i*6.283/46,x=sin(a)*120,z=cos(a)*120;put(11,x*1.5,z*1.5,0,a,.8+.6*sin(i*7)**2);put(12,x,z,7,a,1.25);if(abs(sin(a)*cos(a))>.16)put(13,sin(a)*12,cos(a)*12,2.16)}
for(let i=0;i<430;i++){let x=sin(i*49)*99,z=cos(i*71)*99,d=hypot(x,z);if(d>104||d<16||abs(x)<6||abs(z-x*.15)<5||x>24&&z>10||x< -30&&z<12||abs(z+24)<8)continue;put(i%3?13:7,x,z,undefined,i,.55+sin(i)**2)}
for(let s of [-1,1]){for(let z of [-55,-82]){let o=put(0,16*s,z,4);make({at:[4,1200+16*s,30,z],vortex:2})}put(1,9*s,-55,4);put(1,9*s,-82,4);for(let z of [-60,-70,-80])put(1,16*s,z,4,1.57);put(2,10*s,-46,4);put(0,s*7,-89,4,0,1.38);for(let z of [7,-11,-39,-53])put(18,s*5,z)}put(3,0,-55,3);put(3,0,-82,4);put(10,0,-24,1.05)
for(let j=0;j<4;j++){let x=-72+9*j,z=-23+abs(j-1.5)*3,y=vale(x,z);put(4,x,z,y);make({at:[4,1200+x,y+2.77,z],vortex:0});points.push([x,z,gates[j]]);make({at:[4,1200+x,y+7.85,z],text:gates[j].toUpperCase(),style:'font:900 42px Arial;color:#ffdf93;text-shadow:0 4px 5px #471337;white-space:nowrap;'})}
for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){let x=50+i*6,z=28+j*6;if(abs(i)===3&&j||abs(j)===3&&i!==1||abs(j)===1&&abs(i)<3&&i!==j*2&&i!==0||abs(i)===2&&j===0)put(6,x,z,undefined,abs(i)===3||!j?1.57:0)}put(8,50,28);put(3,32,28,vale(32,28),1.57);put(14,68,60,vale(68,60),0,.49);balloon=put(9,68,60,24);for(let i=-2;i<=2;i++)put(15,68+i*4,66)
for(let i=0;i<82;i++){let a=rnd()*6.28,x=38+cos(a)*(10+rnd()*3),z=-26+sin(a)*(8+rnd()*3),r=.23+rnd()**2*1.24;if(x<29&&abs(z+24)<4)continue;make({at:[4,1200+x,max(-.14,vale(x,z))-.16,z],jewel:25,size:[r,r,r],rotation:[0,i,0]})}
for(let i=0;i<60;i++){let a=i*.37,r=.25+rnd()*.82;make({at:[4,1238+cos(a)*3.4,.09+rnd()*.23,-30+sin(a)*1.27],jewel:25,size:[r,r*.65,r],rotation:[0,i,0]})}
for(let j=0;j<14;j++){let a=j*.242;put(12,38+cos(a)*13,-35-sin(a)*9,-6+sin(a)*4,a,.64+.26*sin(a)**2)}put(12,38,-42,-1);make({at:[4,1238,7,-31],vortex:1});make({at:[4,1238,.38,-31],'fx/emit':{mist:4,out:3,lasts:1.4}})
for(let i=0;i<14;i++){let a=i*.449;if(i!==6&&i!==7)put(1,-52+18*cos(a),61+18*sin(a),-2,a*-1+1.57,.64)}cap=put(22,-52,68,undefined,3.14,1.7)
for(let [x,z] of [[-12,6],[8,6],[42,14],[58,40],[-59,6],[14,-38],[-20,-69],[62,58],[-34,51]]){put(17,x,z);put(16,x+2,z)}put(17,9,-55,13);for(let i=0;i<11;i++)put(19,-18-13*sin(i*7),19+i*2);for(let [x,z] of [[-15,-40],[26,-63],[-34,30]])for(let j=0;j<3;j++)put(j===1?21:20,x+j*3,z+j*2)
}
function act(o,k,t,walking,guard){let b=o.at,a=o.rotation.y,s=o.size.x,phase=o.valeNest[0],u=t*2.9+phase,walk=walking?sin(t*9+phase):0,hit=max(0,(o.stung||0)-t)*4,parts=o.costume||(o.costume=[]);let i=0
function joint(id,x,y,z,pitch=0,roll=0,yaw=0){let q=parts[i];if(!q?.at){q=make({jewel:id,at:[4,b.x,b.y,b.z],size:[s,s,s],rotation:[0,0,0]});parts[i]=q}i++;if(q.jewel!==id)q.jewel=id;q.at.x=b.x+s*(x*cos(a)+z*sin(a));q.at.z=b.z+s*(z*cos(a)-x*sin(a));q.at.y=b.y+s*y;q.rotation=[pitch,a+yaw,roll]}
if(k===19){let graze=max(0,min(1,.4+1.1*sin(.57*u))),y=1.15-.485*graze+.046*sin(u),z=.601+.153*graze; joint(30,0,y,z,.57*graze,.084*sin(u),.138*sin(u*.6));for(let h of [-1,1]){joint(31,h*.226,y+.077,z+.093,.15+graze*.26,h*(.19+.109*sin(u)+.45*max(0,sin(u*3+h))**9));for(let j of [-1,1])joint(32,h*.277,.536,j*.343,.08*j)}return}
let lift=.057*sin(u)+.069*abs(walk),wind=o.valeWind?min(1,1.36-(o.valeWind-t)*1.9):0,swing=max(0,1-abs(t-(o.valeNext||0)+2.04)*4),reach=wind*1.96-swing*.73
joint(k+13,0,2.03+lift,.24-.11*wind,.04*sin(u)-.36*hit-.17*wind,.046*walk,.106*sin(.69*u));joint(36,-.83,1.694+lift,.08,-.34+walk*.26-reach,-.27-.44*wind);joint(k===20?37:38,.79,1.61+lift,.12,k===20?-.19-walk*.32:-.067-.226*(guard?1:0),.11,guard?-.19:0);for(let h of [-1,1])joint(39,h*.343,.558+.136*max(0,h*walk),.05+h*walk*.215,.31*h*walk);o.rotation.x=.036*sin(u)-wind*.12+.16*swing+.24*hit;o.rotation.z=.055*walk}
export function site(p,dt){let a=p.at,x=a.x-1200,z=a.z,t=time.now,v=p.voyage,alert=false,stop=null;if(!live)return null
let radius=hypot(x,z);if(radius>110){a.x=1200+x*109.8/radius;a.z=z*109.8/radius}
if(v.hp<=0){arena=false;if(cap?.at)cap.valeHP=500}
if(balloon?.at)balloon.at.y=24+.54*sin(t);for(let [X,Z,name] of points)if(hypot(X-x,Z-z)<5.3&&!(arena&&name.startsWith('Challenge')))stop={x:X+1200,z:Z,name,realm:true}
for(let o of units){let k=o.jewel,b=o.at;if(o.valeDead||!b||k<19||!o.valeNest)continue;let dx=a.x-b.x,dz=z-b.z,d=hypot(dx,dz)||.01
if(k>=23){let dy=a.y-b.y,l=hypot(d,dy);o.rotation.y+=dt*5;o.rotation.z=.4*sin(t*11);if(l<1.25){sound('cdn/sfx-tiny-crystalline-fairy-chime.mp3',p);v.hp=min(100,v.hp+(k===24?25:3));destroy(o)}else if(l<12){let f=min(1,dt*13/l);b.x+=dx*f;b.z+=dz*f;b.y+=dy*f}continue}
let [X,Z,Y]=o.valeNest;if(k===19){o.rotation.x=0;o.rotation.y=sin(X*7)*2+.09*sin(t+X);b.y=Y+.014*sin(t*4+Z);act(o,k,t,false,false);continue}if(k===22&&!arena){act(o,k,t,false,false);continue}if(k===22)v.boss=o.valeHP/5
if(o.baggedUntil>t){act(o,k,t,false,false);continue}if(o.savedScale){let s=o.savedScale;o.size=[s,s,s];o.baggedUntil=o.savedScale=0}
if(o.silkAir){let j=o.silkAir,u=min(1,(t-j.start)/j.span);b.y=j.floor+4*u*(1-u)*j.height;if(u>=1)o.silkAir=null}
if(o.silkStop>t||o.silkAir){o.valeWind=0;act(o,k,t,false,false);o.rotation.x+=.14*sin((o.silkStop-t)*17);continue}
let angry=d<15&&abs(b.y-a.y)<5,step=angry?3:1;if(angry)alert=true;else{dx=X+1200+3*sin(t*.5)-b.x;dz=Z-b.z;d=hypot(dx,dz)||.01}
o.rotation.y=Math.atan2(dx,dz);act(o,k,t,!o.valeWind&&d>(angry?2.6:.3),angry);if(o.valeWind){if(t>=o.valeWind){o.valeWind=0;if(angry&&d<3.6)hurt(p,k===22?19:8,'GNORC CLUB',-dx,-dz,3)}}else if(angry&&d<2.6){if(!(o.valeNext>t)){o.valeWind=t+.7;o.valeNext=t+2.8}}else if(d>.3){b.x+=dt*step*dx/d;b.z+=dt*step*dz/d;b.y=vale(b.x-1200,b.z)}}
p.valeCombat=alert;return stop}
export function readSite(p,s,tell){let n=s.name;sound('cdn/sfx-tiny-crystalline-fairy-chime.mp3',p);if(n.startsWith('Challenge')){arena=true;p.voyage.boss=100;return}if(n===gates[3])tell('COMING SOON   •   '+levels.map(l=>l.name).join('   /   '),9);else if(n==='Balloonist')tell("Balloonist's away—realm flights coming soon!");else if(n===points[0][2]){tell('The first Artisan shaped this valley from a single golden scale.');spawn({realm:true,at:[4,1196,6,0],color:[.9,.15,85],'fx/emit':{glow:3,dust:3,out:2},ends:time.now+2})}else tell(n+'   /   Coming Soon')}
export function realmHit(p,X,Y,Z,r,n,strong,um,fire=false,only=null){if(!live)return false;let v=p.voyage,hit=false
for(let o of units.slice()){if(only&&only!==o)continue;let b=o.at,k=o.jewel;if(!b||o.valeDead||k>=23||k===22&&!arena||hypot(X-b.x,Y-b.y-(k===22?1.7:.8),Z-b.z)>r+(k===22?1.45:.76))continue
if(k===18){if(fire&&!o.valeLit){o.valeLit=true;make({at:[4,b.x,b.y+1.6,b.z],'fx/emit':{fire:1.5,glow:1}})}continue}
if(k===21&&!strong&&(p.at.x-b.x)*sin(o.rotation.y)+(p.at.z-b.z)*cos(o.rotation.y)>0){sound('cdn/sfx-sharp-metallic-impact-ping-and-ring.mp3',o);continue}
if(k===21&&strong)o.jewel=20
if(k===22&&um){if(o.valeHP<=25)n=o.valeHP;else{n=min(n,p.umLeft??75,o.valeHP-1);p.umLeft=(p.umLeft??75)-n}}
if(n>0&&k!==19)p.enemyHitAt=time.now;o.stung=time.now+.25;o.valeHP-=n;hit=true;if(!um&&n>0)earnUM(v,11);if(k===22)v.boss=max(0,o.valeHP/5);o.rotation.x=.31;spawn({realm:true,passable:true,at:[4,b.x,b.y+1,b.z],'fx/emit':{dust:3,out:3},ends:time.now+.21});sound('cdn/sfx-heavy-swing-whoosh-thud.mp3',o,{gain:.4});if(o.valeHP<=0){o.valeDead=true;for(let piece of o.costume||[])if(piece.at)destroy(piece);if(k===22){arena=false;points=points.filter(q=>!q[2].startsWith('Challenge'));page.moment('Bully Captain defeated',5,3)}if(k===19)put(24,b.x-1200,b.z,b.y+1);else{drop([4,b.x,b.y+1,b.z],40);v.hp=min(100,v.hp+6);if(!um&&n>0)earnUM(v,12);sound('cdn/sfx-tiny-crystalline-fairy-chime.mp3',o)}destroy(o)}}return hit}
export function targetRealm(p){let best=2,out,c=mainCamera,r=c.rotation.y,k=c.rotation.x;for(let o of units){if(!o.at||o.jewel>=23||o.jewel===22&&!arena)continue;let x=o.at.x-c.at.x,y=o.at.y+1-c.at.y,z=o.at.z-c.at.z,d=hypot(x,y,z),miss=1-((-x*sin(r)-z*cos(r))*cos(k)+y*sin(k))/d;if(d<48&&miss<.026&&miss<best){out=o;best=miss}}return out}

export function foes(){return live?units.filter(o=>o.at&&!o.valeDead&&o.jewel>=16&&o.jewel<=22&&o.jewel!==18&&o.jewel!==19&&(arena||o.jewel!==22)):[]}
