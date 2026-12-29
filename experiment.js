import {carry} from './refraction'

import {fireSound,openSound,shutSound,transit,tickSounds} from './apertureAudio'
import {sound} from 'lib/sound'
import {raycast} from 'lib/ray'
import {asked} from 'lib/physics/asked'
import {own} from 'lib/physics/share'
// Only placement tests need the underlying surface. Other shots still travel through portals.
function surfaceHit(origin,d,far,p){
 const query=asked(),solid=query?.plain
 if(!solid?.raycast)return raycast(origin,d,far,p)
 return solid.raycast(...origin,...d,far,p)?own.hit:null
}
const H=Math.hypot,hide='display:none',hud=['◖','◗','ORANGE','CLEAR'].map(text=>spawn({text,style:hide,press:{}})),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),pos=a=>[a.x,a.y,a.z],add=(a,b,k)=>a.map((x,i)=>x+b[i]*k),sub=(a,b)=>add(a,b,-1),play=(s,rate=1)=>sound(s,null,{gain:.52,rate})
let last
function clear(j){for(let q of j.gates||[]){if(q){destroy(q.rim);if(q.door)destroy(q.door)}}j.remote=null;j.gates=[];j.hum?.stop(.2);j.hum=null}
let falling
function land(j,hurt){
 const victims=j.victims||[],w={caps:new Map()}
 j.end=0;j.victims=null;j.center=null;falling=null
 clear(j)
 for(const b of victims){
  const o=b.o
  if(o?.at?.space!==j.space)continue
  if(b.landing){
   o.at=b.landing
   if(o.velocity)o.velocity=[0,0,0]
   if(o.silkAir)o.silkAir=null
  }
  if(hurt)hurt(b,900,2,0,w)
 }
}
import {issue,away} from './summon'
export function step(){tickSounds();
 let lab=last?.lab
 if(lab?.gates?.length&&!lab.end){
  let a=last.voyage.seat?.at||last.deck?.boat?.at||last.at
  if(lab.gates.some(g=>g&&!away(a,g.rim?.at)))lab.remote=null
  else if(time.now-(lab.remote??=time.now)>=15)clear(lab)
 }
 if(falling&&(!last||last.lab!==falling||last.at.space!==falling.space||last.voyage.hero!==41||last.voyage.mode!==3||last.voyage.seat||!last.voyage.inGame||last.voyage.hp<=0||time.now>falling.end+.08))land(falling)
if(last&&(last.voyage.hero!==41||last.voyage.mode!==3||last.voyage.seat)){for(let h of hud)h.style=hide;if(last.lab?.hum){last.lab.hum.stop(.1);last.lab.hum=null}if(last.voyage.hero!==41||!last.voyage.inGame){clear(last.lab||{});if(last.lab?.cube?.at)destroy(last.lab.cube);last.lab=null;last=null}}}
export function experiment(p,j,I,targets,hurt,area,aim,at,r,x,z,t,m,v,dt){last=p;let s=p.at.space,A=pos(p.at),c=mainCamera,k=c.rotation.x,D=[x*Math.cos(k),Math.sin(k),z*Math.cos(k)],O=pos(c.at),P=(a)=>[s,...a],g=j.gates??=[],boom='cdn/sfx-metallic-spring-piston-impact.mp3',fail='cdn/sfx-portal-fizzle-energy-deactivate-yfc7kpk8.mp3',shot='cdn/sfx-punchy-electronic-energy-thump.mp3';p.rotation.y=r
for(let i=0;i<2;i++){let ink=i?'#ff7a00':'#00a8ff';hud[i].style=`position:absolute;left:calc(50% + ${i?7:-7}px);top:50%;transform:translate(-50%,-50%);color:${ink};font:24px Arial;text-shadow:0 0 4px black;opacity:${g[i]?1:.55};pointer-events:none`;hud[i].text=g[i]?i?'◗':'◖':i?'❭':'❬';hud[i+2].style=pointer.touch?`position:absolute;right:${12+i*77}px;bottom:265px;background:#061421dc;border:1px solid ${ink};border-radius:16px;color:white;font:bold 11px Arial;padding:15px 9px;z-index:90`:hide}
function place(i,a,n){let q=g[i];openSound(i,P(a),q?P(q.a):null);if(q)destroy(q.rim);for(let w of g)if(w?.door){destroy(w.door);w.door=null}let yaw=Math.abs(n[1])>.9999?r:Math.atan2(n[0],n[2]),rot=[-Math.asin(n[1]),yaw,0];g[i]={a,n,yaw,rim:spawn({at:P(a),rotation:rot,ovalGate:true,ceramic:17+i,passable:true})};if(g[0]&&g[1])for(let l=0;l<2;l++){let w=g[l],b=g[1-l];w.rim.aperture=[w,b];w.door=spawn({at:P(w.a),size:[1.6,2.44,.04],rotation:[0,w.yaw,0],passable:true,summon:{owner:p.player},'portal/to':P(add(b.a,b.n,.15)),'portal/turn':b.yaw-w.yaw+Math.PI});w.door.issuedHere=true;w.door.pairRing=w.rim}}

let fire=v.fire.pressed||I.fire&&!j.fire,orange=v.focusGun.pressed||v.lt.pressed||hud[2].press.pressed;j.fire=I.fire
if(!j.end&&(v.reload.pressed||hud[3].press.pressed)&&!I.ultimate){shutSound(g);clear(j);return}
if(j.cube?.at&&!j.cube.ballast){if(j.hold===j.cube)j.hold=null;if(j.thrown===j.cube)j.thrown=null;destroy(j.cube);j.cube=null}
if(j.hold?.at&&(I.trick||fire)){if(j.hold===j.cube){
 j.recall=null;let origin=P(pos(j.cube.at));destroy(j.cube);j.cube=issue(p,{ballast:true,at:origin,size:[.84,.84,.84],rotation:[0,r,0],velocity:fire?D.map((v,i)=>v*28+[m.x,m.vy,m.z][i]*.55):[m.x*.45,0,m.z*.45],passable:false});j.armed=fire?t+3:0;j.spin=fire?[-4*z,1.35,4*x]:[.35,.1,.28]
}else{j.thrown=j.hold;j.vel=D.map(x=>x*32)}j.hold=null;fire=false;play(shot,.85)}else if(I.trick){let hit=raycast([s,...O],D,14,p),o=hit?.thing;j.hold=o&&(o.physics?.body&&!o.player&&!o.motorArt||targets().some(b=>b.o===o&&(b.box||o.silkStop>t)&&!b.fish))?o:j.cube?.at?j.cube:(j.cube=issue(p,{ballast:true,at:at(0,1),size:[.84,.84,.84],rotation:[0,r,0],passable:true}));j.thrown=null;play('cdn/sfx-mechanical-claw-click.mp3')}
let dist=8;for(let q of g)if(q)dist=Math.min(dist,H(...sub(q.a,A)))
let bed=dist<7?'cdn/portal-ambient-loop-scifi-hum-mgt190aq.mp3':j.hold?.at?'cdn/sfx-quiet-electronic-shimmer-hum-loop.mp3':null
if(j.hum&&bed!==j.bed){j.hum.stop(.17);j.hum=null}
j.bed=bed;if(bed){let gain=dist<7?.11*(1-dist/7):.09;if(!j.hum)j.hum=sound(bed,p,{gain,loop:true});else j.hum.gain=gain}
if(I.fight&&!(j.bash>t)&&!j.recall){
 if(m.airborne)j.down=true
 else {j.combo=j.bash>t-.52?j.combo%3+1:1;j.bash=t+.38;j.wind=t;j.club=!!j.cube?.at&&j.hold===j.cube;j.connect=t+.154;play('cdn/sfx-short-air-whoosh.mp3',j.club?.79:1.19)}
}
if(j.hold?.at&&j.hold===j.cube){
 let o=j.cube;j.armed=0;if(!o.passable){let start=pos(o.at),dist=H(...sub(start,A));j.recall=dist<24&&o.at.space===s?{start,rot:pos(o.rotation),time:t,duration:.33+.043*dist}:null;let origin=P(start);destroy(o);o=j.hold=j.cube=issue(p,{ballast:true,at:origin,size:[.84,.84,.84],rotation:[0,r,0],passable:true})}
 let origin=add(A,[0,1,0],.38),wall=raycast(P(origin),D,2.55,p),goal=add(origin,D,wall?Math.max(.97,wall.distance-.57):1.95),cur=pos(o.at),ease=H(...sub(goal,cur))>4?1:1-Math.exp(-dt*22)
 let u=Math.min(1,(t-(j.wind??-10))/.38),sweep=j.club&&u<1?Math.sin(Math.PI*u):0,arcTurn=sweep*Math.cos(3.8*u),chop=j.combo===3,side=j.combo===1?1:-1
 if(sweep){let stroke=Math.sin(Math.PI*Math.min(1,u/.83))**2,shift=chop?0:side*arcTurn*1.55
 goal=add(add(origin,[x,0,z],1.95+.66*stroke-.65*Math.max(0,arcTurn)),[-z,0,x],shift);goal[1]+=chop?1.75*arcTurn-.45*stroke:-.34*stroke+.25*arcTurn
 let delta=sub(goal,origin),l=H(...delta),dir=delta.map(v=>v/l),block=surfaceHit(P(origin),dir,l+.45,p);if(block)goal=add(origin,dir,Math.max(.35,block.distance-.48));ease=1-Math.exp(-dt*68)}
 let pull=j.recall
 if(pull){let u=Math.min(1,(t-pull.time)/pull.duration),v=u*u*(3-2*u),arc=Math.sin(Math.PI*u),a=add(pull.start,sub(goal,pull.start),v)
 a[1]+=arc*Math.min(1.45,.31+pull.duration*.72);let diff=r-pull.rot[1];o.at=P(a);o.rotation=[pull.rot[0]*(1-v)+arc*.18,pull.rot[1]+Math.atan2(Math.sin(diff),Math.cos(diff))*v,pull.rot[2]*(1-v)-arc*.09];if(u>=1)j.recall=null
 }else{o.at=P(add(cur,sub(goal,cur),ease));o.rotation=[chop?sweep*3.14159:arcTurn,r+side*sweep*1.571,side*arcTurn]}
}else if(j.hold?.at){j.hold.at=P(add(add(A,[0,1,0],.38),D,1.95));if(j.hold.velocity)j.hold.velocity=[0,0,0]}
else if(!j.end&&(fire||orange)){fireSound(orange?1:0);j.orange=orange;j.flash=t+.16;let h=surfaceHit(P(O),D,165,p)
// The third-person camera can peek through a doorway while the barrel is still outside.
const shoulder=add(A,[0,1,0],.39)
if(h){let ray=sub(pos(h),shoulder),L=H(...ray);if(L>.12)h=surfaceHit(P(shoulder),ray.map(x=>x/L),L+.05,p)}
if(h&&!h.thing?.motorArt&&!h.thing?.player&&h.y>-.18){let n=[h.nx,h.ny,h.nz],center=add(pos(h),n,.038),flat=Math.abs(n[1])>.75,ok=false
 if(Math.abs(n[1])>.9999)n=[0,Math.sign(n[1]),0]
 let yaw=Math.abs(n[1])===1?r:Math.atan2(n[0],n[2]),right=[Math.cos(yaw),0,-Math.sin(yaw)],up=[-n[1]*Math.sin(yaw),H(n[0],n[2]),-n[1]*Math.cos(yaw)]
 let offsets=[[0,0]];for(let f of [.24,.5,.81])for(let k of [-f,f])offsets.push([k,0],[0,k],[k,k],[k,-k])
 // Slide a crowded shot alongside its partner. Never reserve space for the colour being moved.
 let other=g[orange?0:1],delta=other&&sub(other.a,center),paired=other&&Math.abs(dot(n,other.n))>.97&&Math.abs(dot(delta,n))<.18
 let dx=paired?dot(delta,right):0,dy=paired?dot(delta,up):0,wide=flat&&paired?1.69+.43*Math.abs(Math.sin(other.yaw-yaw)):1.69
 if(paired&&H(dx/wide,dy/2.55)<1.12){
   for(let k=0;k<24;k++){
     let theta=k*Math.PI/12,u=dx+wide*Math.cos(theta),v=dy+2.55*Math.sin(theta)
     if(H(u,v)<=2.6)offsets.push([u,v])
   }
   offsets.sort(([a,b],[c,d])=>H(a,b)-H(c,d))
 }
 for(let [u,vv] of offsets){let a=add(add(center,right,u),up,vv),good=true
 if(paired&&H((dx-u)/wide,(dy-vv)/2.55)<.999)continue
 for(let l=-1;l<12;l++){let angle=l*Math.PI/6,edge=l<0?a:add(add(a,right,.822*Math.cos(angle)),up,1.245*Math.sin(angle)),q=surfaceHit(P(add(edge,n,.13)),n.map(x=>-x),.26,p)
 if(!q||Math.abs(q.distance-.168)>.034||dot(n,[q.nx,q.ny,q.nz])<.975||q.thing?.ballast){good=false;break}}
 if(good&&!flat){
   // A supported patch on a recessed wall is not valid through a nearer facade.
   for(let [from,offset] of [[shoulder,0],[O,0],[O,.74],[O,-.74]]){
     let ray=sub(add(a,right,offset),from),L=H(...ray)
     if(dot(ray,n)>=0||L<.025||surfaceHit(P(from),ray.map(x=>x/L),L-.018,p)){good=false;break}
   }
 }
 if(good){place(orange?1:0,a,n);ok=true;break}}
 if(!ok)play(fail)}else play(fail)}
function pass(o,vel,body){if(j.end||!o?.at||o.at.space!==s||o.lastGate>t)return;for(let i=0;i<2;i++){let a=g[i],b=g[1-i];if(!a||!b)continue;let u=sub(pos(o.at),a.a),d=dot(u,a.n),speed=H(...vel);if(o===j.cube&&(speed<.2||dot(vel,a.n)>=0))continue;if(d<-.2||d>(body?.41+.57*Math.abs(a.n[1]):.46)+Math.min(.55,speed*dt)||H(...add(u,a.n,-d))>1.04||dot(vel,a.n)>.2)continue;let w=carry(a,b,vel);if(o===j.cube&&j.spin)j.spin=carry(a,b,j.spin);o.at=P(add(b.a,b.n,body?1.09:.6));o.lastGate=t+.16;if(body){m.x=w[0];m.vy=w[1];m.z=w[2];m.airborne=true;j.launch=t+.36;j.vector=w}else if(o===j.thrown)j.vel=w;else if(o.velocity)o.velocity=w;transit(i,s,b);break}}
if(g[0]&&g[1]){for(let q of g)if(q.rim?.at&&!q.rim.ovalGate)q.rim.ovalGate=true;
for(let q of g)if(q.door&&Math.abs(q.n[1])>.01){let delta=sub(O,q.a);q.door.rotation.y=Math.atan2(delta[0],delta[2]);q.door.size.y=.025;q.door.size.x=2.5}
for(let q of g)for(let o of near(P(q.a),2,'velocity'))if(o!==p&&o!==j.hold&&!o.player&&!o.motorArt)pass(o,pos(o.velocity),false);for(let b of targets())if(!b.fish&&!b.o.crimeAuto)pass(b.o,[0,0,0],false)}
if(j.cube?.velocity&&j.hold!==j.cube&&j.cube.at.space===s){
 let o=j.cube,V=pos(o.velocity),a=pos(o.at),spin=j.spin||[0,0,0],ground=false
 V[1]-=9.81*dt
 if(j.armed>t&&H(...V)>2){
  let L=H(...V),dir=V.map(x=>x/L),best=L*dt+.001,victim=null
  for(let b of targets()){
    if(b.box||!b.o.at||b.o.valeDead)continue
    let delta=sub(pos(b.o.at),a);delta[1]+=b.h
    let along=Math.max(0,Math.min(best,dot(delta,dir))),gap=sub(delta,dir.map(x=>x*along));gap[1]-=Math.max(-b.span,Math.min(b.span,gap[1]))
    if(H(...gap)>b.r+.42||raycast(P(a),dir,along,o)?.distance<along)continue
    victim=b;best=along
  }
  if(victim&&hurt(victim,32,.6,3)){
    j.armed=0;p.impactTime=t;j.knock=t+.13;play(boom);V=V.map(x=>-x*.23);V[1]=Math.max(2,V[1]);spawn({at:P(a),passable:true,'fx/emit':{dust:20,out:3,lasts:.24},ends:t+.15})
  }
 }
 for(let i of [1,0,2]){
 let dir=[0,0,0];dir[i]=Math.sign(V[i]);if(!dir[i])continue
 let h=raycast(P(a),dir,Math.abs(V[i])*dt+.425,o)
 if(h){let force=Math.abs(V[i]);a[i]+=dir[i]*(h.distance-.42);V[i]*=force>2?-.24:0
 if(i===1&&dir[i]<0){ground=true;for(let k of [0,2])V[k]*=Math.exp(-dt*7)}
 if(force>2&&!(j.knock>t)){j.knock=t+.1;sound(boom,o,{gain:Math.min(.5,force*.05)});if(j.armed>t){area(P(a),1.65,32,4);j.armed=0}}}
 else a[i]+=V[i]*dt
 }
 let rot=pos(o.rotation);for(let i=0;i<3;i++){spin[i]*=Math.exp(-dt*(ground?8:.26));rot[i]+=spin[i]*dt;if(ground&&i!==1)rot[i]+=(Math.round(rot[i]/1.570796)*1.570796-rot[i])*Math.min(1,dt*17)}
 o.rotation=rot;o.at=P(a);o.velocity=V
}
if(j.thrown?.at){let o=j.thrown;pass(o,j.vel,false);let a=pos(o.at);j.vel[1]-=dt*14;let h=raycast(P(a),j.vel.map(x=>x/H(...j.vel)),H(...j.vel)*dt+.37,o);if(h){area(P(a),1.65,32,4);play(boom);j.thrown=null}else o.at=P(add(a,j.vel,dt))}
if(j.connect&&t>=j.connect){j.connect=0;let club=j.club&&j.hold===j.cube&&j.cube?.at
 let reach=club?1.55:1,hit=area(at(x*reach,0,z*reach),1.74,j.combo*9,j.combo===3?3:.4);if(p.impactTime===t)play(boom,club?.82:1.3-j.combo*.12)}
if(j.down&&m.airborne)m.vy=-36;if(!m.airborne&&(j.down||j.speed< -13)){if(j.down)area(at(),3.5,36,5);j.down=false;j.land=t+.46;play(boom);spawn({at:at(0,-.77),passable:true,'fx/emit':{dust:23,out:4,lasts:.35},ends:t+.16})}j.speed=m.vy
if(!j.end&&I.ultimate&&v.charge>=100){v.charge=0;falling=j;j.end=t+3.5;let a=aim(18).slice(1);if(H(...sub(a,A))>16)a=add(A,[x,0,z],6);j.center=a;j.victims=targets().filter(b=>b.o.at&&H(...sub(pos(b.o.at),a))<10);
for(const b of j.victims)if(!b.fish){
 const o=b.o,u=o.at
 // Keep each actor's own footing and pivot, not the aim point at chest height.
 let y=u.y
 if(Number.isFinite(o.floorY))y=o.floorY
 else if(!b.box&&!b.object&&!o.crimeAuto){
  const floor=surfaceHit(P([u.x,u.y+.35,u.z]),[0,-1,0],24,o)
  if(floor&&Number.isFinite(floor.y)&&floor.y<y-.1)y=floor.y+.01
 }
 b.landing=P([u.x,y,u.z])
 if(j.hold===o)j.hold=null
 if(j.thrown===o)j.thrown=null
}
place(0,add(a,[0,-1,0],.8),[0,1,0]);play('cdn/sfx-portal-open-energy-whoosh-l2d7q07s.mp3');place(1,add(a,[0,1,0],6),[0,-1,0]);play('cdn/sfx-escalating-wind-rush.mp3')}
if(j.end){
 if(t>=j.end){land(j,hurt);play('cdn/sfx-supersonic-sonic-boom-thunder-crack.mp3')}
 else {let l=3.5-j.end+t;for(let [i,b] of j.victims.entries())if(b.o.at?.space===s&&!b.fish)b.o.at=P(add(add(j.center,[Math.sin(i*2.4),0,Math.cos(i*2.4)],i?.57:0),[0,1,0],5-(l*l*5+i*1.39)%5))}
}}
