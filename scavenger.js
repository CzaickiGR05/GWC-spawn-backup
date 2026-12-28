import {sound} from 'lib/sound'
import {raycast} from 'lib/ray'
import {realmHit,foes} from './realm'
import {damageCrate,damageShark} from './umRate'
import {landed} from './principal'
const {sin,cos,hypot:H,min,max,abs,atan2}=Math
const snap=['cdn/sfx-meaty-comic-hand-slap.mp3','cdn/sfx-heavy-punch-smack.mp3','cdn/sfx-heavy-double-boot-kick-impact-thump.mp3']
const call=(file,where,gain=.47,rate=1)=>sound(file,where,{gain,rate})
const prop=(steveProp,at,yaw,ends)=>spawn({steveProp,at,rotation:[0,yaw,0],size:[1,1,1],passable:true,ends})
function dust(at,power=15,push=[0,1,0]){if(detail>.25)spawn({at,passable:true,'fx/emit':{dust:power*detail,out:2.3,push,lasts:.39},ends:time.now+.15})}
function shock(a,R){let count=Math.floor(25*detail*detail);for(let i=0;i<count;i++){let r=6.283*i/count,x=sin(r),z=cos(r);dust([a.space,a.x+x*.56,a.y-.72,a.z+z*.56],19,[x*R*2,.85,z*R*2])}}
// Sweep a segment against each target's upright body, including passable foes.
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
function stingFX(w,t,marks){let age=t-w.start,fade=min(1,(6-age)*3),size=min(1,age*4+.06),N=12+Math.floor(68*detail*detail)
 while(w.bees.length<N)w.bees.push(prop(5,w.at,0,w.start+6))
 while(w.bees.length>N){let o=w.bees.pop();if(o.at)destroy(o)}
 for(let i=0;i<N;i++){let o=w.bees[i],u=o.at;if(!u)continue
 let b=marks.length&&i%6?marks[i%marks.length]:null,m=b?.o.at,q=i*2.39996,theta=q+age*(i%2?1:-1)*(5+i%7),reach=(.34+.058*(i%13)+.15*cos(theta*2.7))*size*(m?1:2.45),x=m?.x??w.at[1],y=m?m.y+b.h:w.at[2]+.72,z=m?.z??w.at[3]
 let X=x+reach*cos(theta),Y=y+size*(.63*sin(q*41+age*7)+.19*cos(theta*2.1)),Z=z+reach*sin(theta),l=min(1,w.dt*max(10,26/(H(X-u.x,Y-u.y,Z-u.z)||.01)))
 o.rotation.y=atan2(u.x-X,u.z-Z);o.rotation.z=.62*sin(theta);u.x+=(X-u.x)*l;u.y+=(Y-u.y)*l;u.z+=(Z-u.z)*l
 if(fade<1)o.size=[fade,fade,fade]}}
export function scavenge(p,dt,I,boxes,fish,remove){let v=p.voyage,j=p.scav??={},a=p.at,s=a.space,t=time.now,m=p.motion.move,c=mainCamera,r=c.rotation.y,k=c.rotation.x,x=-sin(r),z=-cos(r),at=(X=0,Y=0,Z=0)=>[s,a.x+X,a.y+Y,a.z+Z]
 if(j.space!==undefined&&s!==j.space)j=p.scav={};j.space=s
 let cached
 function targets(){if(cached)return cached;cached=[]
 for(let o of foes()){if(o?.at?.space!==s||o.valeDead)continue;let big=o.jewel===22,object=!!o.oxHome||s===15;cached.push({o,object,h:big?1.7:object?.25:.96,r:big?1.28:o.crimeAuto?1.72:object?.63:.44,span:big?1:object?.24:.62})}
 for(let box of boxes)if(box.t?.at?.space===s)cached.push({o:box.t,box,h:0,r:.68,span:.34})
 if(fish?.at?.space===s&&v.boss>0)cached.push({o:fish,fish:true,h:0,r:1.75,span:.4});return cached}
 function hurt(b,n,stop,push=0,w=null){let o=b.o,u=o.at,um=!!w,boss=o.jewel===22||o.crimeKind==='boss';if(!u||o.valeDead)return false
 if(b.box){if(!b.box.t)return false;if(damageCrate(v,b.box,n,um)<=0){remove(o);b.box.t=null;b.box.resp=13}return true}
 if(b.fish){let d=um?allowance(w,b,v.boss,100,1.25):n/10;if(d<=0)return false;damageShark(v,max(0,v.boss-d),um);if(o.white)o.white.pain=1;o.silkStop=t+min(.2,stop)}else{
 if(um&&boss)n=allowance(w,b,o.valeHP,o.maxCrime||500,n)
 if(n<=0||!realmHit(p,u.x,u.y+b.h,u.z,1.2,n,true,um,false,o))return false
 if(o.at&&!o.valeDead&&!o.crimeAuto&&!b.object){o.silkStop=max(o.silkStop||0,t+(boss?min(.17,stop):stop));if(o.oxLife)o.oxStun=o.silkStop
 if(push&&!boss){let dx=u.x-a.x,dz=u.z-a.z,l=H(dx,dz)||1;dx/=l;dz/=l
 let wall=raycast([s,u.x,u.y+.83,u.z],[dx,0,dz],push+.42,p),d=wall?max(0,wall.distance-.42):push
 if(o.crimeKind){o.kx=dx*d;o.kz=dz*d}else{u.x+=dx*d;u.z+=dz*d}}}}
 if(!b.object){p.enemyHitAt=t;landed(p)}return true}
 function blast(R,combo){let plunge=combo<0,hit=false
 for(let b of targets()){let u=b.o.at;if(!u)continue;let X=u.x-a.x,Y=u.y+b.h-a.y,Z=u.z-a.z
 if(plunge?H(X,Y,Z)<=R:H(X-j.dx*1.07,Y,Z-j.dz*1.07)<R&&X*j.dx+Z*j.dz>-.25){if(hurt(b,plunge?62:[19,29,54][combo],plunge?.96:combo===2?.88:.36,plunge?3:combo===2?2.25:0))hit=true}}
 if(hit){j.stop=t+(combo===2?.087:.049);j.lunge=0;p.impactTime=t;if(!plunge){call(snap[combo],p,.66);dust(at(j.dx*1.1,.16,j.dz*1.1))}}}
 function launch(hive){let yaw=hive?j.r:r,X=-sin(yaw),Z=-cos(yaw),A=at(X*.51,hive?.72:.52,Z*.51),O=[s,c.at.x,c.at.y,c.at.z],D=[X*cos(k),sin(k),Z*cos(k)],far=hive?16:47,hit=raycast(O,D,far,p),range=hit?.distance||far,B=[s,O[1]+D[0]*range,O[2]+D[1]*range,O[3]+D[2]*range],b=sweep(O,B,targets(),.14)
 if(b){let u=b.o.at;B=[s,u.x,u.y+b.h,u.z]}
 else if(hive&&!hit){B=at(X*11,-.62+max(0,sin(k)*8),Z*11)}
 let life=max(.12,H(B[1]-A[1],B[2]-A[2],B[3]-A[3])/(hive?17:38)),id=hive?1:j.corn?2:3
 ;(j.shots??=[]).push({A,B,id,start:t,life,o:prop(id,A,yaw,t+life+.5)})
 call(hive?'cdn/sfx-heavy-object-throw-whoosh.mp3':'cdn/sfx-fast-fist-swish.mp3',p,.53)}
 if(j.shots?.length)j.shots=j.shots.filter(q=>{let u=q.o.at;if(!u)return false;let hive=q.id===1,l=min(1,(t-q.start)/q.life),A=[s,u.x,u.y,u.z],B=q.A.map((n,i)=>n+(q.B[i]-n)*l);B[2]+=(hive?6.6:3.6)*min(1,q.life)*l*(1-l)
 let X=B[1]-u.x,Y=B[2]-u.y,Z=B[3]-u.z,d=H(X,Y,Z),wall=d>.001&&raycast(A,[X/d,Y/d,Z/d],d,p)
 if(wall)B=[s,wall.x,wall.y,wall.z];let b=sweep(A,B,targets(),hive?.29:.08)
 if(!wall&&!b&&l<1){q.o.at=B;q.o.rotation.x=l*(hive?6:16);return true}
 destroy(q.o);dust(B,hive?85:13);if(hive){p.impactTime=t;call('cdn/sfx-explosive-dry-paper-hive-crack-and-splinter.mp3',B,.8);call('cdn/sfx-frantic-mariachi-acoustic-guitar-trumpet-and-percussion-sting.mp3',p,.43)
 j.swarm={start:t,at:B,bees:[],caps:new Map(),beat:0,sound:call('cdn/sfx-six-seconds-intense-angry-swarming-bees-buzzing.mp3',B,.73)};p.umLeft=75
 }else{if(b)hurt(b,q.id===2?24:31,.74);call(q.id===2?'cdn/sfx-soggy-corn-splat.mp3':'cdn/sfx-sharp-rock-clack.mp3',B,.61)}return false})
 let w=j.swarm
 if(w&&t>=w.start+6){w.sound?.stop(.12);j.swarm=null}
 else if(w){let marks=[],pulse=t-w.start>=w.beat*.5;if(pulse)w.beat++
 for(let b of targets()){let u=b.o.at;if(!u||H(u.x-w.at[1],u.y+b.h-w.at[2],u.z-w.at[3])>10)continue
 if(pulse)hurt(b,b.box||b.object?80:12,.38,0,w)
 if(!b.box&&!b.object&&b.o.at&&!b.o.valeDead)marks.push(b)}w.dt=dt;stingFX(w,t,marks)}
 if(j.decoy){let d=j.decoy,u=j.can?.at;if(t>=d.until||!u)j.decoy=null;else{let l=min(1,(t-d.start)/.42);u.x=d.x+(d.ax-d.x)*(1-l);u.z=d.z+(d.az-d.z)*(1-l);u.y=d.y+(d.ay-d.y)*(1-l)+l*(1-l)*1.4;j.can.rotation.x=l*7.86
 if(l>=1&&!d.hit){d.hit=true;call('cdn/sfx-metallic-tin-can-clattering-rattle.mp3',j.can,.62)}}}
 if(v.seat)return
 if(j.air&&!m.airborne&&!(m.vy>1)){j.land=t+.34;if(j.down){j.down=false;blast(3.4,-1);shock(a,3.4);p.impactTime=t;call('cdn/sfx-heavy-dusty-canyon-ground-slam-thud.mp3',p,.69);call('cdn/sfx-startled-male-yelp.mp3',p,.37)}}j.air=m.airborne
 if(j.lock){p.rotation.y=j.r;if(t>=j.lock-.4&&!j.released){j.released=true;j.swat=j.lock+1.1;launch(true)}if(t<j.lock)return;j.lock=0}
 if(j.throwAt&&t>=j.throwAt){j.throwAt=0;launch(false)}
 if(j.roll>t||j.pitch>t||j.down)return
 if(j.end>t){p.rotation.y=j.facing;let phase=(t-j.start)/j.dur
 if(j.combo===2&&phase>.22&&!j.leapt){j.leapt=true;j.lunge=j.start+.49}
 if(!j.done&&phase>=[.38,.46,.53][j.combo]){j.done=true;blast(j.combo===2?1.86:1.41,j.combo)}
 if(I.fight)j.queue=t+.47;return}
 if(I.ultimate&&v.charge>=100&&!j.swarm){v.charge=0;j.r=r;p.rotation.y=r;j.lock=t+2;j.released=false;j.queue=0;call('cdn/sfx-loud-frantic-paper-hive-shaking-rattle.mp3',p,.68);return}
 if(I.trick&&!(j.cd>t)){j.roll=t+.56;j.cd=t+1.42;j.burstUntil=t+2.2;p.spSafe=t+.49;j.dx=x;j.dz=z;j.queue=0
 let h=raycast(at(),[-x,0,-z],1.36,p),d=h?max(.05,h.distance-.14):1.36,X=a.x-x*d,Z=a.z-z*d,g=raycast([s,X,a.y+.2,Z],[0,-1,0],9,p)
 j.decoy={x:X,y:(g?.y??a.y-.81)+.07,z:Z,space:s,until:t+2.85,start:t,ax:a.x,ay:a.y,az:a.z};if(j.can?.at)destroy(j.can);j.tin=!j.tin;j.can=prop(j.tin?4:2,at(),r,t+2.85);call('cdn/sfx-clothing-scraping-ground-tumbling-roll.mp3',p);return}
 if(I.fight&&(m.airborne||p.walk.jump?.pressed||m.vy>2)){j.air=j.down=true;j.dx=x;j.dz=z;j.queue=0;call('cdn/sfx-fast-fist-swish.mp3',p,.43,.68);return}
 if(I.fight||j.queue>t){j.queue=0;j.combo=j.end>t-.74?(j.combo+1)%3:0;j.dur=[.33,.45,.87][j.combo];j.start=t;j.end=t+j.dur;j.done=j.leapt=false;j.facing=p.strikeYaw??r;p.rotation.y=j.facing;j.dx=-sin(j.facing);j.dz=-cos(j.facing);call('cdn/sfx-fast-fist-swish.mp3',p,.39,j.combo===2?.68:1.11);return}
 if(I.fire){p.rotation.y=r;j.pitch=t+.48;j.throwAt=t+.16;j.corn=!j.corn}
}
