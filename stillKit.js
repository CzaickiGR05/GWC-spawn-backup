import {precision} from "./precision"
import {orchestra} from "./symphony"
import {warn} from './safety'
import {scrawl} from './den'
import {experiment} from "./experiment"
import {arsenal} from './willpower'
import {retrieve} from './retrieval'
import {hiss} from './spores'
import {equipped} from './outfits'
import {rasp,growl,clark} from './still'
import {raycast} from 'lib/ray'
import {realmHit,foes} from './realm'
import {damageCrate,damageShark} from './umRate'
import {landed} from './principal'
const {sin,cos,hypot:H,min,max,abs,atan2}=Math
function chips(A){for(let i=0;i<19*detail*detail;i++)spawn({at:[A[0],A[1]+sin(i*4)*i*.09,A[2]+.08,A[3]+cos(i*4)*i*.09],haberdash:27,rotation:[i,2*i,i*.71],passable:true,ends:time.now+.65})}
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
export function stillKit(p,dt,I,boxes,fish,remove){let v=p.voyage,life=v.hero===38,key=v.hero===46?'peace':v.hero===45?'ringState':v.hero===44?'ringState':v.hero===43?"diagram":v.hero===42?"den":v.hero===41?"lab":v.hero===40?'ringState':v.hero===39?'therapy':life?'germ':'clark',j=p[key]??={},a=p.at,s=a.space,t=time.now,m=p.motion.move,c=mainCamera,r=c.rotation.y,k=c.rotation.x,x=-sin(r),z=-cos(r),at=(X=0,Y=0,Z=0)=>[s,a.x+X,a.y+Y,a.z+Z]
 if(j.space!==undefined&&s!==j.space){if(v.hero===41){for(let q of j.gates||[])if(q){destroy(q.rim);if(q.door)destroy(q.door)}if(j.cube?.at)destroy(j.cube);j.hum?.stop(.1)}j=p[key]={}};j.space=s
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
 if(v.hero===46)return butterfly(p,j,I,targets,hurt,area,aim,at,r,x,z,t,m,v,dt);if(v.hero===45)return precision(p,j,I,targets,hurt,area,aim,at,r,x,z,t,m,v,dt);if(v.hero===44)return orchestra(p,j,I,targets,hurt,area,aim,at,r,x,z,t,m,v,dt)
 if(v.hero===43)return warn(p,j,I,targets,hurt,area,aim,at,r,x,z,t,m,v,dt)
 if(v.hero===42)return scrawl(p,j,I,targets,hurt,area,aim,at,r,x,z,t,m,v,dt)
 if(v.hero===41)return experiment(p,j,I,targets,hurt,area,aim,at,r,x,z,t,m,v,dt)
 if(v.hero===40)return arsenal(p,j,I,targets,hurt,area,aim,at,r,x,z,t,m,v,dt)
 if(v.hero===39)return retrieve(p,j,I,targets,hurt,area,aim,at,dust,r,x,z,t,m,v)
 let ink=!life&&equipped(p,clark).slot===2
 function blot(n){for(let i=0;i<n*detail*detail;i++){let f=i*2.4;spawn({at:at(j.dx*.81+sin(f)*.95,cos(i*2)*.54,j.dz*.81+cos(f)*.95),rotation:[i,f,i+t],wallInk:24,passable:true,ends:t+.17})}}
 if(!life&&!m.airborne&&!m.swims&&v.dash.held&&H(m.x,m.z)>1&&!(j.em>t||j.roll>t||j.end>t||j.lock>t||j.cast>t)){j.runTime=(j.runTime||0)+dt;if(j.runTime>1.23){growl(p,0,.26);j.runTime=-1.22}}else if(!v.dash.held)j.runTime=0
 if(!life&&!j.air&&m.airborne&&m.vy>1&&!I.fight&&!j.down)growl(p,1,.42)
 if(j.shot){let {o,A,B,start,life}=j.shot,l=min(1,(t-start)/life),P=A.map((n,i)=>n+(B[i]-n)*l);P[2]+=3*l*(1-l);if(o.at){o.at=P;o.rotation.x=11*l}if(l>=1){if(o.at)destroy(o);area(B,2,58,2);dust(B,42);if(life){hiss(4,B);spawn({at:B,hypha:10,size:[2,1,2],ends:t+.5,passable:true})}else{rasp(7,B);chips(B)};j.shot=null}}
 if(j.air&&!m.airborne&&m.vy<1){let A=at(0,-1.18);if(j.down){j.down=false;area(A,4,116,6);if(life){hiss(2,p,.75);spawn({at:A,hypha:9,ends:t+.53,passable:true})}else{chips(A);rasp(6,p,.84)};dust(A,124);p.impactTime=t;spawn({at:A,effigy:14,rotation:[0,r,0],ends:t+1,passable:true})}else dust(A,32)}j.air=m.airborne
 if(j.down)return
 if(life&&j.pit){let w=j.pit,age=t-w.start
 if(age>.44&&!w.hit){w.hit=true;hiss(10,p,.68);for(let b of targets()){let u=b.o.at;if(!u||H(u.x-w.x,u.z-w.z)>12||abs(u.y-w.y)>5)continue;if(!b.object&&!b.box&&!b.fish&&!b.o.crimeAuto&&b.o.at&&!b.o.valeDead){b.o.silkStop=t+3;w.falls.push({o:b.o,y:u.y,b})}else hurt(b,460,3,0,w)}}
 if(age>=3.37&&!w.crushed){w.crushed=true;for(let f of w.falls)if(f.o.at&&!f.o.valeDead){f.o.at.y=f.y;hurt(f.b,460,1.2,4,w)}hiss(2,p)}
 if(age>3.46)j.pit=null;return}
 if(j.lock>t&&life)return
 if(j.lock>t){let w=j.um;p.rotation.y=w.r
 for(let b of targets()){let u=b.o.at;if(!u||w.seen.has(b.o))continue;let X=u.x-w.x,Z=u.z-w.z,D=H(X,Z);if(D>10||X*j.dx+Z*j.dz<D*.62||abs(u.y-a.y)>4)continue
 if(j.lock-t>.67){if(!b.object&&!b.fish&&!b.box&&!b.o.crimeAuto&&!b.o.crimeKind&&b.o.jewel!==22){u.x+=(a.x+j.dx-u.x)*min(1,dt*4);u.z+=(a.z+j.dz-u.z)*min(1,dt*4);b.o.silkStop=t+.4}}
 else{w.seen.add(b.o);if(hurt(b,485,3,7,w))p.impactTime=t}}
 if(!w.bite&&j.lock-t<.67){w.bite=true;v.hp=min(100,v.hp+15);dust(at(j.dx,.3,j.dz),92);rasp(5,p)}return}
 if(j.roll>t){if(j.freeze>t)return;if(!j.rushed){j.rushed=true;if(life)hiss(6,p);else rasp(8,p)}if(ink&&!(j.blotted>t)){blot(8);j.blotted=t+.046}area(at(),1.9,65,1,false,j.seen);dust(at(0,-1.11),19);return}
 if(j.end>t){if(I.fight)j.queue=t+.61;if(!j.done&&t>j.end-j.len*.49){j.done=true;if(ink)blot(19);area(at(j.dx*(life?1.93:1.31),-.26,j.dz*(life?1.93:1.31)),life?2.16:1.89,[31,47,83][j.combo],j.combo===2?5:1);if(life)hiss(1,p);else rasp(j.combo===2?0:5,p,.62);if(p.enemyHitAt===t)j.stop=t+.05}return}
 if(j.cast>t)return
 if(I.ultimate&&v.charge>=100){v.charge=0;p.umLeft=75;if(life){j.lock=t+3.5;let A=at(x*4,-1.31,z*4);j.pit={start:t,x:A[1],y:A[2],z:A[3],caps:new Map(),falls:[]};p.fallGrid=j.pit;spawn({at:A,pitfall:true,ends:j.lock,passable:true,'fx/emit':{mist:4,glow:1.2,out:6,lasts:.6},color:[.88,.12,94]});hiss(9,p,.77);return}j.lock=t+1.65;j.um={caps:new Map(),seen:new Set(),x:a.x,z:a.z,r};j.dx=x;j.dz=z;spawn({at:at(0,-1.175),rotation:[0,r,0],eclipse:true,color:[ink?1:0,0,0],passable:true,ends:j.lock});rasp(9,p,.79);return}
 if(I.trick&&!(j.cd>t)){j.freeze=t+(life?1.5:.25);j.roll=j.freeze+.34;j.cd=t+2.65;j.rushed=false;j.seen=new Set();j.dx=x;j.dz=z;p.rotation.y=r;if(life){j.decoy={x:a.x,y:a.y,z:a.z,until:t+1.5};hiss(5,p)}else{p.spSafe=j.freeze;rasp(10,p)};return}
 if(I.fight&&(m.airborne||m.vy>2||p.walk.jump.pressed)){j.down=j.air=true;j.dropStart=t;if(!life)growl(p,2,.57);return}
 if(I.fight||j.queue>t){j.queue=0;j.combo=j.end>t-.86?(j.combo+1)%3:0;j.len=[.51,.6,.76][j.combo];j.end=t+j.len;if(!life)growl(p,j.combo,.4+.08*j.combo);j.done=false;j.dx=x;j.dz=z;p.rotation.y=r;if(!life)rasp(10,p,.21);return}
 if(I.fire&&!j.shot){j.cast=t+.786;if(life)hiss(3,p);else growl(p,1,.46);let A=at(x,.62,z),B=aim(51);j.shot={A,B,start:t,life:max(.23,H(B[1]-A[1],B[2]-A[2],B[3]-A[3])/32),o:spawn({at:A,...(life?{hypha:10}:{haberdash:24+((j.toss=(j.toss||0)+1)%3)}),rotation:[0,r,0],passable:true,ends:t+3})};if(!life)rasp(6,p,.34)}
}
import {butterfly} from './butterfly'
