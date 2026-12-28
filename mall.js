import {piece,scatter} from './casterFrame'
import {timber} from './timber'
import {sound} from 'lib/sound'
import {raycast} from 'lib/ray'
import {realmHit,foes} from './realm'
import {damageCrate,damageShark} from './umRate'
import {landed} from './principal'
const {sin,cos,hypot:H,min,max,abs,atan2}=Math
function dust(at,power=15,push=[0,1,0]){if(detail>.25)spawn({at,passable:true,'fx/emit':{dust:power*detail,out:2.3,push,lasts:.39},ends:time.now+.15})}
function sweep(A,B,list,pad){let x=B[1]-A[1],y=B[2]-A[2],z=B[3]-A[3],d=x*x+y*y+z*z||1,best=2,hit
 for(let b of list){let u=b.o.at;if(!u||b.o.valeDead)continue
 let dx=u.x-A[1],dy=u.y+b.h-A[2],dz=u.z-A[3],l=min(1,max(0,(x*dx+z*dz+y*dy)/d)),miss=H(dx-x*l,max(0,abs(dy-y*l)-b.span),dz-z*l)
 if(l<best&&miss<b.r+pad){best=l;hit=b}}
 return hit}
// Per-cast budget. Never open a fresh execute window by ticking below 5%.
function allowance(w,b,hp,full,n){let key=b.fish?'white':b.o,account=w.caps.get(key)
 if(!account){account={execute:hp<=full*.05,left:full*.15};w.caps.set(key,account)}
 if(account.execute)return hp
 // The valley handler auto-executes on any UM touch at or below 25.
 if(b.o.jewel===22&&hp<=25)return 0
 let take=min(n,account.left,max(0,hp-1));account.left-=take;return take}
export function mallKit(p,dt,I,boxes,fish,remove){let v=p.voyage,j=p.mall??={},a=p.at,s=a.space,t=time.now,m=p.motion.move,c=mainCamera,r=c.rotation.y,k=c.rotation.x,x=-sin(r),z=-cos(r),at=(X=0,Y=0,Z=0)=>[s,a.x+X,a.y+Y,a.z+Z]
 if(j.space!==undefined&&s!==j.space)j=p.mall={};j.space=s
 let cached
 function targets(){if(cached)return cached;cached=[]
 for(let o of foes()){if(o?.at?.space!==s||o.valeDead)continue;let big=o.jewel===22,object=!!o.oxHome||s===15;cached.push({o,object,h:big?1.7:object?.25:.96,r:big?1.28:o.crimeAuto?1.72:object?.63:.44,span:big?1:object?.24:.62})}
 for(let box of boxes)if(box.t?.at?.space===s)cached.push({o:box.t,box,h:0,r:.68,span:.34})
 if(fish?.at?.space===s&&v.boss>0)cached.push({o:fish,fish:true,h:0,r:1.75,span:.4});return cached}
 function hurt(b,n,stop,push=0,w=null){let o=b.o,u=o.at,um=!!w,boss=o.jewel===22||o.crimeKind==='boss';if(!u||o.valeDead)return false
 if(b.box){if(!b.box.t)return false;if(damageCrate(v,b.box,n,um)<=0){remove(o);b.box.t=null;b.box.resp=13}return true}
 if(b.fish){let d=um?allowance(w,b,v.boss,100,15):n/10;if(d<=0)return false;damageShark(v,max(0,v.boss-d),um);if(o.white)o.white.pain=1;o.silkStop=t+min(.2,stop)}else{
 if(um&&boss)n=allowance(w,b,o.valeHP,o.maxCrime||500,n)
 if(n<=0||!realmHit(p,u.x,u.y+b.h,u.z,1.2,n,true,um,false,o))return false
 if(o.at&&!o.valeDead&&!o.crimeAuto&&!b.object){o.silkStop=max(o.silkStop||0,t+(boss?min(.17,stop):stop));if(o.oxLife)o.oxStun=o.silkStop
 if(push&&!boss){let dx=u.x-a.x,dz=u.z-a.z,l=H(dx,dz)||1;dx/=l;dz/=l
 let wall=raycast([s,u.x,u.y+.83,u.z],[dx,0,dz],push+.42,p),d=wall?max(0,wall.distance-.42):push
 if(o.crimeKind){o.kx=dx*d;o.kz=dz*d}else{u.x+=dx*d;u.z+=dz*d}}}}
 if(!b.object){p.enemyHitAt=t;landed(p)}return true}
 function area(A,R,n,push,um=false,once=null){let w=um?{caps:new Map()}:null;for(let b of targets()){let u=b.o.at;if(!u||once?.has(b.o)||H(u.x-A[1],u.y+b.h-A[2],u.z-A[3])>R)continue;if(hurt(b,n,um?3:1,push,w)){once?.add(b.o);p.impactTime=t}}}
 function aim(range){let O=[s,c.at.x,c.at.y,c.at.z],D=[x*cos(k),sin(k),z*cos(k)],wall=raycast(O,D,range,p),l=wall?.distance||range,B=O.map((v,i)=>i?v+D[i-1]*l:v),h=sweep(O,B,targets(),.35);if(h){let u=h.o.at;return [s,u.x,u.y+h.h,u.z]}return B}
 if(v.seat)return
 if(j.shot){let {o,A,B,start,life}=j.shot,l=min(1,(t-start)/life),P=A.map((n,i)=>n+(B[i]-n)*l);P[2]+=3*l*(1-l);if(o.at){o.at=P;o.rotation.x=11*l}if(l>=1){if(o.at)destroy(o);area(B,2,58,2);dust(B,42);timber(5,B);scatter(p,B,16,12);j.shot=null}}
 if(j.slab){let {o,B,start}=j.slab,l=max(0,(t-start-.68)/.83);if(o.at){o.at.y=B[2]+8*(1-l*l);o.rotation.z=.16*l}if(l>=1){j.slab=null;p.impactTime=t;area(B,12,550,6,true);timber(8,B,1);scatter(p,B,120,12);for(let i=0;i<26*detail;i++)dust([s,B[1]+sin(i*2.4)*i*.31,B[2]+.6,B[3]+cos(i*2.4)*i*.31],115,[sin(i)*6,6,cos(i)*6]);if(o.at)o.at.y=B[2]-.35}return}
 if(j.air&&!m.airborne&&m.vy<1){let A=at(0,-1.56);scatter(p,A,29);timber(3,p,j.down?.88:.36);if(j.down){j.down=false;j.dropped=t;piece(14,A,r,3);area(A,4.5,100,5);dust(A,100);p.impactTime=t}}j.air=m.airborne
 if(j.down)return
 if(j.roll>t){area(at(),2.1,54,3,false,j.seen);if(!(j.trail>t)){dust(at(0,-1.4),32);j.trail=t+.065}return}
 if(j.end>t){if(I.fight)j.queue=t+.53;if(!j.done&&t>j.end-j.len*.46){j.done=true;area(at(j.dx*1.5,-.57,j.dz*1.5),2.23,[32,44,74][j.combo],j.combo===2?4:1);timber(2,p);scatter(p,at(j.dx,.1,j.dz),12)}return}
 if(j.cast>t)return
 if(I.ultimate&&v.charge>=100){v.charge=0;p.umLeft=75;j.lock=t+1.65;let B=aim(22),g=raycast([s,B[1],B[2]+2,B[3]],[0,-1,0],35,p);B[2]=g?.y??a.y-1.6;j.slab={B,start:t,o:piece(9,[s,B[1],B[2]+8,B[3]],r,2.17)};timber(7,p);return}
 if(I.trick&&!(j.cd>t)){j.roll=t+.69;j.cd=t+2.3;j.seen=new Set();j.dx=x;j.dz=z;p.spSafe=t+.69;timber(6,p);return}
 if(I.fight&&(m.airborne||m.vy>2||p.walk.jump.pressed)){j.down=j.air=true;j.dropStart=t;return}
 if(I.fight||j.queue>t){j.queue=0;j.combo=j.end>t-.86?(j.combo+1)%3:0;j.len=[.51,.6,.76][j.combo];j.end=t+j.len;j.done=false;j.dx=x;j.dz=z;p.rotation.y=r;timber(1,p,.45,1.4);return}
 if(I.fire&&!j.shot){j.cast=t+.786;let A=at(x,.62,z),B=aim(51);j.shot={A,B,start:t,life:max(.23,H(B[1]-A[1],B[2]-A[2],B[3]-A[3])/32),o:piece(10,A,r,2.6)};timber(4,p)}
}
