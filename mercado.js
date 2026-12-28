import {height,loose,clearShoulder,routes,pads,riverX} from './sierra'
import {cliffBodies} from './cima'
import {score} from './oaxScore'
import {sound} from 'lib/sound'
import {earnUM} from './umRate'
import {hurt} from './trauma'
export const schema='bool',local=true
const {hypot:H,sin,cos,min,max,abs,PI}=Math
let live=false,root=[],regions=[],guests=[],birds=[],traffic=[],rivals=[],objects=[],decor=[],seed=58233,sequence=0,activity=-1,ring=null,flash=0,reveal=0,lights=[],tap=0
const random=()=> (seed=seed*16807%2147483647)/2147483647
function put(list,id,x,y,z,a=0,s=1){let o=spawn({plazaForm:id,at:[22,x,y,z],passable:true,rotation:[0,a,0],size:[s,s,s]});list.push(o);return o}
function wall(list,x,y,z,w,h,d,yaw=0,tilt=0){let o=spawn({mercado:true,at:[22,x,y+h/2,z],rotation:[tilt,yaw,0],size:[w,h,d],passable:false,'physics/body':{shape:'box',fixed:true}});list.push(o);return o}
function lamp(list,x,y,z,intensity,range,angle=0){let o=spawn({mercado:true,passable:true,at:[22,x,y,z],color:[.94,.07,81],rotation:[-1.55,0,0],'light/lamp':{intensity,range,angle,castShadow:false}});list.push(o);return o}
function clean(a){for(let o of a)if(o?.at)destroy(o);a.length=0}
function area(x,z,r,maker){regions.push({x,z,r,maker,items:[],in:false})}
function object(A,id,x,y,z,a=0){let u=put(A,id,x,y,z,a);u.oxLife=id===31?6:18;u.oxHome=[22,x,y,z];objects.push(u);return u}
const plate=spawn({style:'display:none',text:''})
function setRing(A,x,y,z,r){wall(A,x,y,z,2*r,.78,2*r);for(let s of [-1,1])for(let i=0;i<3;i++)wall(A,x,y,z+s*(r+.94-.37*i),1.77,(i+1)*.26,.45);for(let j of [-1,1])for(let k of [-1,1])wall(A,x+j*r,y,z+k*r,.23,2.17,.23)
 for(let j of [-1,1]){for(let k=0;k<4;k++)object(A,32,x+5.6*j,y+.43,z+k*1.52-2,-j*1.57);lights.push(lamp(A,x+j*3.5,y+(r>3?8:5.5),z,56,12,1.44))}}
function flag(A,x,y,z,r=0){put(A,9,x,y,z,r);put(A,12,x,y,z,r)}
function house(i,x,z,y=6,r=0){let data=put(root,i,x,y,z,r);let w=i>=100?12:i===19?7:8,d=i>=100?11:i===19?12:7;area(x,z,56,A=>wall(A,x,y-.25,z,w,i>=100?(i%3===1?4.52:7.53):5,d,r));return data}
function villager(id,x,y,z,r=2,a=0){let o=put(root,id,x,y,z,a);guests.push({o,x,y,z,r,phase:random()*6,a})}
function init(){live=true;seed=371;sequence=0;reveal=time.now
 // The avenue is kept clear from the market to the arena.
 put(root,1,-28,6,222);put(root,3,366,6,184);put(root,4,-510,18,-50);put(root,27,-510,18,-50);put(root,28,-510,18,-50);put(root,6,588,18,356);put(root,20,604,30,-431)
 area(-28,222,80,A=>{for(let a of [-1,1]){wall(A,-28+17.82*a,6,222,.46,10,30);wall(A,-28+10.6*a,6,236.9,14.8,10,.57);wall(A,-28+9.1*a,6,238.84,5.53,3.41,3.93)}wall(A,-28,6,207.1,36,10,.4);wall(A,-28,15.95,222,36,.43,30);wall(A,-28,10,237,6,6,1)})
 area(-28,222,45,A=>{put(A,2,-28,6,222);setRing(A,-28,6,222,3.7);for(let j of [-1,1]){wall(A,-28+j*9.97,6,211.2,15.2,4,.32);for(let i=0;i<5;i++)wall(A,-28+j*(8.3+i*1.43),6,222,1.5,.61*(1+i),22);lamp(A,-28+j*7,13,225,34,15)}lamp(A,-28,9,209,10,7)})
 area(366,184,63,A=>{setRing(A,366,6,184,2.91);wall(A,366,6,176.5,16,4,.26);for(let j of [-1,1])wall(A,366+j*8,6,184,.3,5,15);wall(A,366,11.9,184,16,.19,16)})
 area(-510,-50,67,A=>{put(A,5,-510,18,-50);for(let j of [-1,1]){wall(A,-510+23*j,18,-50,.5,6,38);for(let b of [-1,1]){wall(A,-510+13*j,18,-50+19*b,20,6,.44);wall(A,-510+14*j,18,-50+12*b,.42,6,14)}wall(A,-510+18.4*j,23.94,-50,10,.26,38);wall(A,-510,23.94,-50+j*14.65,28,.24,9);for(let k=-2;k<=2;k++)wall(A,-510+k*6.5,18,-50+j*10,.75,6,.75);lamp(A,-510+j*18,22,-47,13,9)}wall(A,-510,18,-61,16,6,.52);wall(A,-510,18,-69,15,5,.44);for(let j of [-1,1]){
  wall(A,-510+7.61*j,18,-27.01,4.75,10.4,7.95);wall(A,-510+3.55*j,18,-24.35,3.84,10.2,1.2);wall(A,-510+5.19*j,18,-27.64,.6,10.22,7.26);wall(A,-510+1.68*j,18,-25.12,.21,3.44,1.76);
  wall(A,-510+7.61*j,32.31,-25.45,4.72,.52,4.71);wall(A,-510+7.61*j,32.8,-25.45,3.19,1.51,3.19)
  for(let a of [-1,1])for(let b of [-1,1])wall(A,-510+7.61*j+1.56*a,28.4,-25.45+1.56*b,1.24,3.88,1.24)
 }
 wall(A,-510,22.35,-24.35,3.35,7.45,1.13);wall(A,-510,27.54,-27.77,10.44,.43,6.54);wall(A,-510,22.65,-31,6,5.31,.52);lamp(A,-510,23,-27,12,8)
 for(let [x,z] of [[11.7,24.58],[-12,26.1],[-14.3,27.9],[13.8,21.9],[-24,14],[-25,6],[21,21],[-24,48],[-16.83,65],[-11.17,65]])wall(A,x-510,18,z-50,.24,3.41,.24)
 wall(A,-528,18,-44,2.15,1.28,2.15);for(let i of [-10,-3])wall(A,-529,18,-50+i,2.1,1.14,5);for(let i of [-12,-7,6,12])wall(A,-492,18,-50+i,3.22,.86,2);let steam=spawn({mercado:true,passable:true,at:[22,-528,19.42,-44],'fx/emit':{mist:2,dust:1,push:[0,.5,0],lasts:1}});A.push(steam)})
 area(588,356,69,A=>{put(A,8,588,18,356);for(let s of [-1,1]){wall(A,588+16*s,18,356,.45,7.5,18);wall(A,588+9*s,18,365,14,7.5,.5);wall(A,588+s*20,18,356,1.77,1.48,38);wall(A,588+s*7,18,356,2,.65,7)}wall(A,588,18,347,32,7.5,.44);wall(A,588,25.46,356,33,.3,19);lamp(A,588,23,356,38,14)})
 area(604,-431,100,A=>cliffBodies(A,(a,x,y,z,...rest)=>wall(a,x,y,z-92,...rest)))
 for(let [x,z,k] of [[-543,-30,1.57],[-481,-37,1.95],[-549,-6,1.23],[-479,5,1.72],[-542,-72,2.04],[-486,-74,1.74],[-535,-75,1.88]]){put(root,25,x,18,z,k,k);wall(root,x,18,z,.51*k,3.85*k,.51*k)}
 for(let [x,z,k] of [[-537,-26,.98],[-539,-25,1.21],[-540,-28,.68],[-474,9,1.14],[-477,11,.8],[-550,-4,.95]]){put(root,22,x,18,z,k,k);wall(root,x,18,z,.45*k,3.69*k,.45*k)}
 for(let i=0;i<8;i++)birds.push(put(root,71,-520+i*2.74,24.19,-40,PI))
 for(let i=0;i<2;i++)birds.push(put(root,76,604,134,-431,0,1.7))
 // breaks in the grid leave four good north/south vehicle routes
 for(let i=0;i<16;i++)for(let j=0;j<10;j++){
 let x=32+18*i+(i%3===1?-2:i%3===2?-6:0),z=153+16*j+(j%3===1?-2:j%3===2?-5:0)
 if((abs(x-146)<43&&abs(z-222)<41)||abs(z-228)<15||abs(x-132)<12||abs(x-240)<9||abs(z-277)<10||x>298&&z<194||random()<.105)continue
 house(100+Math.floor(random()*12),x,z,6,j%3===0?PI:0)}
 put(root,7,155,6,221);wall(root,155,6,221,5.64,.76,5.64)
 for(let [x,z,i] of [[138,228,10],[147,217,11],[168,237,10],[137,205,11],[166,207,11],[111,240,10],[-51,247,11],[-5,247,10]]){put(root,i,x,6,z);wall(root,x,6,z,3.69,1.14,1.5);villager(61,x,6,z-1.2,0);object(root,30,x-2.6,6.51,z);object(root,31,x+2.54,6.45,z)}
 for(let x of [7,30,53,76,99,121,144,167,190,213,236,259,282])flag(root,x,6,231,PI/2)
 for(let z of [197,219,241,263])flag(root,154,6,z)
 for(let z of [201,247])for(let x of [118,161,186])put(root,25,x,6,z,0,.75+random()*.46);for(let i of [-1,1]){flag(root,-28,6,250+i*4);flag(root,-510,18,-50+7*i);put(root,25,588+i*13,18,372)}
 for(let i=0;i<24;i++){let x=115+random()*69,z=217+random()*23,s=1+random()*4;if(H(x-144,z-234)<s+3||abs(x-132)<3+s||H(x-155,z-221)<s+3.52)x=x<140?121:177;villager(i%6+60,x,6,z,s)}
 for(let i=0;i<7;i++){villager(60+i%7,-47+i*6,6,245,3);villager(72,153+sin(i)*13,6,230+cos(i)*10,2);villager(i%3===0?73:72,-340+i*3,8,171,3);villager(60+i%6,-580+i*4,5,273,1)}
 for(let i=0;i<12;i++)traffic.push(put(root,74+i%2,0,-44,0))
 put(root,14,442,9,43);wall(root,442,9,40,8,3,.2);for(let i of [-1,1])wall(root,442+i*3.7,9,43,.22,3,6);object(root,33,446,9.55,48);object(root,30,439,9.51,48)
 for(let i=0;i<6;i++){house(13,-365+i*12,141,8);for(let j=0;j<5;j++)put(root,22,-365+i*12,8,146+j*4,0,.56)}house(19,-314,144,8);for(let i=0;i<12;i++)for(let j=0;j<5;j++)put(root,23,-359+3.56*i,8,181+4*j,0,1.1)
 put(root,18,-350,13,-185);for(let i=0;i<=72;i++){let t=i/72,x=riverX(t),z=-185-280*t,water=13.12-13.3*t;if(height(x,z)>water+.4)continue;put(root,26,x,water,z,0,1.29);if(i%4===0)for(let s of [-1,1]){let u=x+s*(5+random()*1.8);put(root,i%8?24:23,u,height(u,z)-.16,z,t*11,.56+random()*.44)}}
 for(let i=0;i<5;i++)house(13,-591+i*11,260,5);for(let i=0;i<4;i++)if(i!==2)house(13,-595+i*13,272,5);let ax=-569,az=280;for(let i=0;i<2;i++){let x=ax-36.9*i,z=az+19.4*i;put(root,15,x,5,z,-1.087);wall(root,x-18.4,4.91,z+9.66,3.31,.26,41.89,-1.087)}for(let j=0;j<5;j++)put(root,16+(j%2),-649+j*12,.07,344+sin(j)*9,j)
 for(let i=0;i<5;i++){object(root,33,177+i*1.18,6.56,239);object(root,30,-11,6.5,239+i*1.15);object(root,31,-503+i*1.34,18.45,-44)}
}
function vegetation(){for(let k=0;k<100&&sequence<4900;k++,sequence++){let x=random()*1650-825,z=random()*980-490;if(loose(x,z)<.8||pads.some(([u,v,w,d])=>abs(x-u)<w+9&&abs(z-v)<d+9))continue;let y=height(x,z);if(y<2.3||z>316&&abs(x)<335||x< -300&&z< -126&&abs(x+350-124*(z+170)/250)<20)continue
 let q=random(),id=z< -151&&q<.1?21:q<.26?24:q<.48?22:q<.91?23:25;
 let s=.57+random()*(id===21?1.13:id===24?1.9:.69);let angle=random()*PI;if(!clearShoulder(x,z,(id===21?14.1:id===25?3.7:id===24?2.3:1.12)*s))continue;if(id!==21&&id!==22&&id!==25&&sequence>3000*detail)continue;let o=put(root,id,x,y-.1,z,angle,s);decor.push(o);if(id===21)area(x,z,64,A=>wall(A,x,y-5*s,z,16*s,26.95*s,16*s));else if(id===24||id===25||id===22)area(x,z,19,A=>wall(A,x,y-.13,z,(id===24?2:.38)*s,(id===24?1.56:3.61)*s,(id===24?2:.38)*s))}}
function effect(x,y,z){spawn({at:[22,x,y,z],mercado:true,passable:true,color:[.75,.14,63],'fx/emit':{dust:54,out:3,lasts:.48},ends:time.now+.18})}
const interact=[[138,7,229,'Buttered elote'],[147,7,218,'Tortilla chips'],[-499.12,19,-25.03,'Pull the bell rope'],[-528,19,-44,'Check the soup'],[604,127,-431,'Claim eagle egg'],[-23.92,7,225.7,'Ring the arena bell'],[369.29,7,186.91,'Ring the alley bell']]
let offer=0,venue=5
export function nearby(p){if(p.voyage.mode!==3||p.at.space!==22||p.voyage.seat||p.deck)return null;let a=p.at;for(let [i,[x,y,z,name]] of interact.entries())if(H(x-a.x,y-a.y,z-a.z)<(i===4?4:3.56)){if(i>=5&&ring)return null;return {ox:true,i,name:i>=5&&venue===i&&offer>time.now?'Spar  •  optional':name}}return null}
export function use(p,o,tell){let i=o.i,t=time.now;if(t<tap)return;tap=t+.38;let [x,y,z]=interact[i],v=p.voyage;effect(x,y,z)
 if(i<=1){let gain=min(25,100-v.hp);v.hp+=gain;tell((i?'Tortilla chips':'Elote con mantequilla')+'   •   '+(gain?'+'+gain+' HP':'Full health'));sound('cdn/sfx-crunch-crisp-tortilla-chips.mp3')}
 if(i===2){for(let j=0;j<8;j++)birds[j].oxLift=t+j*.059;sound('cdn/sfx-big-resonating-bronze-church-bell-double-strike.mp3');sound('cdn/sfx-flock-of-pigeons-taking-flight.mp3');tell('Campanas de Oaxaca');page.moment('Every bird in the cloister took off',5,6)}
 if(i===3){tell('Nacho’s soup   •   Beans, onions… still needs salt.');sound('cdn/sfx-thick-soup-bubbling-in-metal-cauldron.mp3')}
 if(i===4){p.eggTill=t+45;tell('EAGLE POWERS   •   Higher jumps and faster steps');sound('cdn/sfx-echoing-hawk-screech.mp3');page.moment('Above the clouds at Eagle Nest',8,7)}
 if(i>=5){flash=t+4;sound('cdn/sfx-wrestling-bell-ding-ding.mp3');sound('cdn/sfx-excited-stadium-crowd-cheering-burst.mp3',null,{gain:.39});if(offer>t&&venue===i){offer=0;ring={x:i===5?-28:366,z:i===5?222:184,r:i===5?3.7:2.91,n:0};tell('SPARRING   /   Step away to stop');opponent()}else{offer=t+8;venue=i;tell('The crowd wants a match. Ring again to spar.')}}}
function opponent(){let o=put(rivals,68+ring.n,ring.x,6.78,ring.z-1.5);o.oxLife=65;ring.n++;activity=time.now+6;ring.next=time.now+2.4}
export function targets(){return [...rivals,...objects].filter(o=>o.at&&!o.valeDead)}
export function damage(p,x,y,z,r,n,um,only){let hit=false;activity=time.now+5;for(let o of targets()){if(only&&o!==only)continue;let a=o.at,f=rivals.includes(o);if(H(a.x-x,a.y+(f?.86:0)-y,a.z-z)>r+.5)continue;hit=true;o.oxLife-=n||18;effect(a.x,a.y+.7,a.z);if(!um)earnUM(p,f?14:6);if(f){sound('cdn/sfx-heavy-boxing-glove-body-punch.mp3');o.oxStun=time.now+.34;o.rotation.z=.27;if(o.oxLife<=0){clean(rivals);if(ring.n<3)opponent();else{ring=null;page.moment('Three falls in Oaxaca',10,6);sound('cdn/sfx-excited-stadium-crowd-cheering-burst.mp3')}}break}
 if(o.oxLife<=0){sound(o.plazaForm===31?'cdn/sfx-clay-flowerpot-shattering.mp3':o.plazaForm===32?'cdn/sfx-metal-chair-clattering-to-floor.mp3':'cdn/sfx-wood-crate-cracking-splintering.mp3',o);o.valeDead=time.now+35;o.at.y=-75}}return hit}
const highway=routes[0][1],distances=[0];for(let i=1;i<highway.length;i++)distances.push(distances[i-1]+H(highway[i][0]-highway[i-1][0],highway[i][1]-highway[i-1][1]))
function tickTraffic(t,a){let L=distances[distances.length-1];for(let [i,o] of traffic.entries()){let u=(t*(i%2?12:13)+i*L/6)%(L*2),s=u>L?-1:1;if(s<0)u=2*L-u;let j=1;while(distances[j]<u)j++;let [x,z]=highway[j-1],[X,Z]=highway[j],k=(u-distances[j-1])/(distances[j]-distances[j-1]),r=Math.atan2(X-x,Z-z)+(s<0?PI:0);x+=(X-x)*k-2.66*cos(r);z+=(Z-z)*k+2.66*sin(r);o.at=[22,x,height(x,z)+.02,z];o.rotation.y=r}}
function reset(){for(let a of regions)clean(a.items);clean(root);clean(rivals);score(null);plate.style='display:none';live=false;ring=null;regions=[];objects=[];guests=[];traffic=[];birds=[];lights=[];decor=[];offer=flash=0}
export function step(dt){let p=mainCamera?.eye?.own,v=p?.voyage,a=v?.seat?.at||p?.deck?.boat?.at||p?.at;if(a?.space!==22||!v?.inGame||v.story){if(live)reset();return}
 if(live&&p.oaxRevision!==6)reset();if(!live){init();p.oaxRevision=6}vegetation();let t=time.now,x=a.x,z=a.z
 for(let r of regions){let inView=abs(r.x-x)<r.r+(r.in?10:0)&&abs(r.z-z)<r.r+(r.in?10:0);if(inView===r.in)continue;r.in=inView;if(inView)r.maker(r.items);else{clean(r.items);objects=objects.filter(o=>o.at);lights=lights.filter(o=>o.at)}}
 let inside=abs(x+28)<17.9&&abs(z-222)<15&&a.y<16||abs(x+510)<5&&z< -24&&z> -31&&a.y<27||abs(x+510)<23&&abs(z+50)<19&&(abs(x+510)>14||abs(z+50)>10)&&a.y<24||abs(x-588)<16&&abs(z-356)<9&&a.y<25
 score(p,inside,!!ring||activity>t,dt);tickTraffic(t,a)
 for(let g of guests){if(H(x-g.x,z-g.z)>100||!g.r)continue;let u=t*.36+g.phase;g.o.at.x=g.x+g.r*sin(u);g.o.at.z=g.z+g.r*cos(u);g.o.rotation.y=u+PI*.5;g.o.at.y=g.y+.047*abs(sin(u*8))}
 for(let [j,o] of birds.entries()){if(j>=8){let u=t*.33+j*PI;o.at=[22,604+sin(u)*14,136+2*sin(3*u),-431+cos(u)*14];o.rotation.y=u+1.57;continue}let l=t-(o.oxLift??t);if(l>=0&&l<9){let h=sin(l*PI/9);o.at=[22,-520+j*2.74+17*h*sin(l+j),24.19+h*(13+j),-40+24*h*cos(l)];o.rotation.y=l+j}else if(l>=9)o.at=[22,-520+j*2.74,24.19,-40]}
 for(let [i,o] of lights.entries()){if(!o?.at)continue;o.light.lamp.intensity=t<flash?194:52;o.rotation.x=t<flash?-1.53+.7*sin(3*t+i):-1.55}
 for(let o of objects)if(o.valeDead&&t>o.valeDead){o.at=o.oxHome;o.valeDead=0;o.oxLife=16}
 if(ring&&(H(x-ring.x,z-ring.z)>9||v.hp<=0||v.seat)){clean(rivals);ring=null}
 let text=p.eggTill>t?'EAGLE POWERS  •  '+Math.ceil(p.eggTill-t)+'s':''
 if(ring&&v.mode===3){let b=rivals[0],u=b.at,lure=p.scav?.decoy,divert=lure?.until>t&&H(lure.x-u.x,lure.z-u.z)<10,X=divert?lure.x:x,Z=divert?lure.z:z,d=H(X-u.x,Z-u.z),r=Math.atan2(X-u.x,Z-u.z);text='SPAR  '+ring.n+' / 3    •    '+Math.ceil(b.oxLife)+' HP';if(b.oxStun<t||!b.oxStun){b.rotation.y=r;b.rotation.z=0;if(d>1.42){let k=ring.r-.24,u0=2.9*dt;u.x=ring.x+max(-k,min(k,u.x-ring.x+sin(r)*u0));u.z=ring.z+max(-k,min(k,u.z-ring.z+cos(r)*u0))}else if(!divert&&t>ring.next){if(!ring.wind){ring.wind=t+.83;sound('cdn/sfx-sharp-foot-scuff.mp3')}if(t<ring.wind){b.rotation.x=-.31;text+='   •   DODGE'}else{b.rotation.x=.2;hurt(p,8,'Sparring',u.x,u.z,1);ring.wind=0;ring.next=t+2.36}}else b.rotation.x=0}}
 plate.style=text&&v.mode===3?'position:absolute;top:14%;left:50%;transform:translateX(-50%);font:800 13px Arial;color:#ffe09e;background:#0a1528cc;border-left:3px solid #ee4532;padding:9px 15px;white-space:nowrap;pointer-events:none':'display:none';if(text&&pointer.touch&&canvas.width<canvas.height)plate.style+=';top:calc(env(safe-area-inset-top) + 67px);left:73%;font-size:10px;line-height:1.2;text-align:center;max-width:40vw;white-space:normal;padding:6px 7px;';plate.text=text
}
