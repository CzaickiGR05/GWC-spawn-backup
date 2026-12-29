import './skyBurn'
const clouds=new Set()
function ignite(t,s){
 let a=t.at,hit=!!s.landed;if(!s.ignited){s.ignited=time.now;s.spin*=.035;s.rx=.4;s.bank=.22;s.rz=0;page.moment('Gotham • Fire over the skyline',10,11)}
 sound('cdn/sfx-heavy-explosion.mp3',undefined,{gain:hit?.55:.78,rate:hit?.63:.82});sound('cdn/sfx-huge-fireball-roaring-flame-rumble.mp3',t,{gain:1});s.wave=0;s.nextFire=time.now;s.groundFire=hit
}
function burning(t,s){let now=time.now;if(now<s.nextFire||s.wave>= (s.groundFire?25:50))return
 let k=s.wave++,r=t.rotation,a=t.at,z=s.groundFire?sin(k*2.4)*23:k<14?-29+4.45*k:sin(k*2.4)*28,x=sin(k*5)*6,ax=a.x+sin(r.y)*z*cos(r.x)+cos(r.y)*x,az=a.z+cos(r.y)*z*cos(r.x)-sin(r.y)*x,ay=a.y+5-z*sin(r.x),q=[21,ax,ay,az];s.nextFire=now+(k<14?.078:.14)
 let size=(s.groundFire?27:k===7?43:k<14?30:21)+4*sin(k*7)
 if(k%2===0||detail>.45){let b=spawn({at:q,skyBurn:{age:0},passable:true,size:[1,1,1],ends:now+3.5,earthLife:true});clouds.add({b,size,start:now,ay})}
 if(k%3===0){spawn({at:q,passable:true,earthLife:true,color:[.76,.2,55],'light/lamp':{intensity:2600,range:57,castShadow:false},ends:now+.48,'fx/emit':{fire:11,smoke:9,glow:4,out:9,push:[3,14,0],lasts:3}});debris(q,34,s.x,s.z,1)}
}
function pyro(){for(let c of clouds){let b=c.b;if(!b.at){clouds.delete(c);continue}let f=(time.now-c.start)/3.5,w=c.size*min(1,.18+f*7)*(1+.33*f)*min(1,4*(1-f));b.skyBurn.age=f;b.at.y=c.ay+f*34;b.size=[w,w*(1+f*.6),w]}}
import {sound} from './heroMix'
import {raycast} from 'lib/ray'
import {byId} from './fleet'
import {elevation} from './dcAtlas'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,pointerEvents='none',surfaces={scrapIron:'cdn/texture-iron.png.pbr.json'},shader=material(surfaces)
const {hypot:H,abs,min,max,sin,cos,PI}=Math
const moving=new Set(),chunks=new Set()
export function mesh(m,l,t){build(m,g=>{let k=t.impactDC
 if(k===1){g.color('#141419');g.torus([0,0,0],[1,0,0],.281,.103,14);g.surface('scrapIron',.32).color('#a9a195').metalness(.77).roughness(.29);g.cylinder([-.087,0,0],[.087,0,0],.223,.223,12);for(let j=0;j<6;j++){g.rotate(PI/3,0,0);g.cylinder([-.095,.133,0],[.095,.133,0],.038,.038,6)}}
 else if(k===2){g.color('#a3edff').metalness(.65).roughness(.13);g.hull([[0,0,-.04],[.067,0,-.033],[.05,.015,.061],[-.033,.027,.013],[-.052,0,0]])}
 else if(k===3){g.color('#1c2230').surface('scrapIron',.7).metalness(.64);g.box([-.392,0,-.43],[.392,.04,.33],.016);g.box([-.392,.01,.33],[.392,.16,.4],.022);g.color('#adb8cc');for(let x of [-.21,.21])g.box([x,.04,-.4],[x+.018,.06,.31])}
 else if(k===4){g.color('#7e8185').metalness(.83);g.tube([[-.84,.15,0],[-.66,0,0],[.08,-.02,.1],[.68,0,0],[.83,.06,0]],.064,7)}
 else if(k===5){g.color('#ffbc52').emissive('#ff7e25',6);g.sphere([0,0,0],[.011,.018,.079],5)}
})}
// Actual dimensions in the street model kit, including the separate brake-light meshes.
function shell(t){if(!t?.at||t.at.space!==21)return;let n=t.dcForm
 if(n===252||n===253)return 'rotor'
 if(n>=150&&n<=154)n+=11;if(n>=260&&n<=267)n-=20
 return n===167?'airship':n===250||n===251?'heli':n===176?'boat':n===254?'liner':n===164||n===243||n===244||n===245?'truck':n>=161&&n<=165||n>=240&&n<=247?'car':null}
const sizes={car:[1.07,2.46,1.6,103],truck:[1.22,3.8,2.84,157],boat:[3.81,10.9,5,222],liner:[10,49,12,474],airship:[11,33,12,210],heli:[1.35,3.68,2,116]}
function debris(a,n,vx,vz,mode=0){if(detail<.3)return;let count=min(56-chunks.size,Math.ceil((n>80?19:n>26?11:5)*min(1,detail)**2))
 for(let i=0;i<count;i++){let k=mode===1?2:i===0&&n>74?1:i===1&&n>51?3:i===2&&n>33?4:i%2?5:2,angle=i*2.41+n,d=1.83+(i*743%6),t=spawn({at:a,rotation:[.21*i,angle,0],passable:true,impactDC:k,ends:time.now+(k===5?.32:k===2?1.67:5.8)});chunks.add({t,k,x:vx*.31+sin(angle)*d,z:vz*.31+cos(angle)*d,y:k===5?1.54:2.3+i%5})}}
function blast(t,s){if(s.type==="airship"){ignite(t,s);return}let a=t.at,q=[21,a.x,a.y+s.h*.6,a.z];sound('cdn/sfx-car-crash-heavy-metal-garage-door-crumple.mp3',t,{gain:.9,rate:s.water?.62:.88});debris(q,114,s.x,s.z,s.water?1:0);if(!s.water){spawn({at:q,passable:true,earthLife:true,color:[.85,.19,64],'light/lamp':{intensity:115,range:13,castShadow:false},ends:time.now+.18,'fx/emit':{fire:6,glow:4,smoke:4,out:3,push:[0,6,0],lasts:1.3}})}else spawn({at:q,earthLife:true,passable:true,ends:time.now+.46,'fx/emit':{mist:7,push:[0,6,0],out:6,lasts:2}})}
export function smashDC(t,n,vx=0,vz=0,h=null){let type=shell(t);if(type==='rotor')return smashDC(t.craft,n,vx,vz,h);if(!type||!(n>0)||t.lifted)return false
 let a=t.at,r=t.rotation,s=t.crashDC,[w,l,height,hp]=sizes[type]
 if(!s){let water=type==='boat'||type==='liner',air=type==='heli'||type==='airship';s=t.crashDC={type,w,l,h:height,hp,water,air,n:0,x:0,z:0,y:0,spin:0,rx:0,rz:0,bank:0,start:[21,a.x,a.y,a.z],r:r.y};moving.add(t);t.bentDC={length:l,height};t.passable=true}
 if(s.spent)return true
 let bx=h?h.x-a.x:-vx,bz=h?h.z-a.z:-vz,x=bx*cos(r.y)-bz*sin(r.y),z=bx*sin(r.y)+bz*cos(r.y),power=min(1,n/hp),mass=type==='liner'?7:type==='truck'?1.55:s.water?2:1
 s.n+=n;s.x+=max(-26,min(26,vx))/mass;s.z+=max(-26,min(26,vz))/mass;s.spin+=max(-5,min(5,((bx*vz-bz*vx)/l*.37+power*1.6)/mass));s.y=max(s.y,s.water?0:power*3.86);s.rx+=Math.sign(z)*power*.19;s.rz-=Math.sign(x)*power*.23;s.last=time.now
 let wear=min(1,s.n/hp);s.panel??={length:l,height,nose:0,tail:0,left:0,right:0,roof:0};let key=abs(z)/l>abs(x)/w*.75?(z>0?'nose':'tail'):x<0?'left':'right';s.panel[key]=min(1,s.panel[key]+power*2);s.panel.wear=wear;s.panel.roof=max(s.panel.roof,h&&h.y-a.y>height*.7?power*1.4:wear*.52);t.bentDC=s.panel
 if(!(s.clang>time.now)){s.clang=time.now+.17;let q=h?[21,h.x,h.y,h.z]:[21,a.x,a.y+min(1,height*.64),a.z];debris(q,n,vx,vz,s.water?1:0);sound('cdn/sfx-heavy-dull-vehicle-body-collision.mp3',q,{gain:min(.95,.35+power),rate:1.21-power*.54});if(wear>.43)sound('cdn/sfx-small-glass-crack-tinkling-shards.mp3',q,{gain:.56})}
 if(wear>=1&&!s.ruined){s.ruined=true;s.bank=s.air?1.4:s.water?.44:abs(x)>.63||n>112?Math.sign(x||1)*PI:0;blast(t,s)}
 return true}
export function blastDC(x,y,z,r,n){for(let t of near([21,x,y,z],r+8,'dcForm')){let u=shell(t);if(!u||u==='rotor')continue;let a=t.at,X=a.x-x,Z=a.z-z,D=max(.1,H(X,Z,a.y+1-y));if(D<r+sizes[u][0]){let f=min(1,1-D/(r+sizes[u][0])+.21);smashDC(t,n*f,X*f*12/D,Z*f*12/D,{x,y,z})}}}
export function carStrike(t,X,Z,a,v,u,def){if(t.at.space!==21||H(v,u)<1.3)return 1;let x=-sin(a)*v+cos(a)*u,z=-cos(a)*v-sin(a)*u,force=1
 for(let o of near(t,def.l+14,'dcForm')){let kind=shell(o);if(!kind||kind==='rotor'||o.lifted||o.crashDC?.ram>time.now)continue
 let [w,l,h]=sizes[kind],b=o.at,dx=b.x-X,dz=b.z-Z,diff=a-o.rotation.y,C=abs(cos(diff)),S=abs(sin(diff)),lat=dx*cos(a)-dz*sin(a),along=dx*sin(a)+dz*cos(a)
 if(abs(b.y-t.at.y)>h+1||abs(lat)>def.w+w*C+l*S||abs(along)>def.l+l*C+w*S||dx*x+dz*z<0)continue
 let n=H(v,u);if(smashDC(o,n*4.2+.23*n*n,x*.84,z*.84,{x:X,y:t.at.y+.81,z:Z})){o.crashDC.ram=time.now+.63;force*=n>12?.69:.58;t.shock=min(1,n/16)}}return force}
function tumble(t,s,dt){let a=t.at,r=t.rotation,fall=s.air&&!s.landed
 if(s.type==="airship"&&!s.ignited&&fall&&s.y< -6)ignite(t,s);if(s.ignited)burning(t,s);if(fall){s.y-=dt*14;s.x+=dt*.3;s.z+=dt*1.7;s.rz+=dt*.39}
 let drag=Math.exp(-(fall?.1:s.water?.8:2.18)*dt),roll=s.bank||0;r.y+=dt*s.spin;s.spin*=drag;r.z+=(roll-r.z)*min(1,dt*4.1)+s.rz*dt*3.8;r.x+=(s.rx-r.x)*dt*5.9;s.rx*=drag;s.rz*=drag
 let X=a.x+s.x*dt,Z=a.z+s.z*dt,D=H(s.x,s.z),u=s.x/(D||1),v=s.z/(D||1)
 if(D>.41&&!fall){let hit=raycast([21,a.x,a.y+1.25,a.z],[u,0,v],D*dt+s.w+.43,b=>b===t||!!b.player||b.walker||b.crashDC);if(hit){let b=hit.thing,q={x:hit.x,y:hit.y,z:hit.z};if(D>4.5&&b&&shell(b))smashDC(b,4.7*D,s.x*.6,s.z*.6,q);s.x*=-.23;s.z*=-.23;s.spin*=-.32;X=a.x;Z=a.z}}
 a.x=X;a.z=Z;s.x*=drag;s.z*=drag
 if(s.water){a.y=s.start[2]+.15*sin(time.now*2)-(s.ruined?min(24,(time.now-s.last)*1.54):0)}else{
 if(!fall)s.y-=dt*21;a.y+=s.y*dt;let floor=(s.air?max(0,elevation(X,Z)):6.071)+abs(sin(r.z))*s.w+max(0,-cos(r.z))*s.h*.89
 if(a.y<floor){if(fall){s.landed=true;s.ruined=true;s.bank=1.58;blast(t,s)}a.y=floor;s.y=abs(s.y)>.95?abs(s.y)*.24:0}}
 if(s.n>s.hp*.35&&!s.water&&time.now-s.last<9&&!(s.puff>time.now)){s.puff=time.now+.26;spawn({at:[21,X,a.y+.77,Z],passable:true,earthLife:true,ends:time.now+.32,'fx/emit':{fire:s.ruined?1.6:0,smoke:s.ruined?2.4:.62,push:[0,2.7,0],out:.56,lasts:2}})}
 if(t.main){t.main.at=[21,X,a.y+2.29,Z];t.main.rotation=[r.x,r.y,r.z];t.tail.at=[21,X-7.88*sin(r.y),a.y+1.52,Z-7.88*cos(r.y)];t.tail.rotation.y=r.y}
 if(t.beam)t.beam.at.y=-500}
export function step(dt){let p=mainCamera?.eye?.own,v=p?.voyage,here=v?.seat?.at||p?.at
 if(!here||here.space!==21){moving.clear();for(let q of chunks)if(q.t.at)destroy(q.t);chunks.clear();return}
 if(v.mode!==3||dt<=0)return;pyro();dt=min(dt,.065)
 for(let t of moving){let s=t.crashDC,b=t.at;if(!s||!b){moving.delete(t);continue}
 if(time.now-s.last>24&&H(b.x-here.x,b.z-here.z)>105){moving.delete(t);t.at=s.start;t.rotation=[0,s.r,0];t.crashDC=null;delete t.bentDC;t.passable=false;continue}
 if(!t.lifted)tumble(t,s,dt)}
 for(let q of chunks){let a=q.t.at;if(!a){chunks.delete(q);continue}a.x+=q.x*dt;a.z+=q.z*dt;a.y+=(q.y-=dt*19)*dt;let floor=(a.y>3?6.08:0)+(q.k===1?.34:.06);if(a.y<floor){a.y=floor;q.y*=-.31;q.x*=.77;q.z*=.77}let r=q.t.rotation;r.x+=dt*(q.k===1?q.z*3:abs(q.y)*2);r.y+=dt*abs(q.x);if(q.k===1)r.z+=dt*1.13}
}
