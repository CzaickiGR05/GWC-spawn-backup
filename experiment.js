import {contacts} from 'lib/physics'
import {fireSound,openSound,shutSound,transit,tickSounds} from './apertureAudio'
import {sound} from 'lib/sound'
import {raycast} from 'lib/ray'
const H=Math.hypot,hide='display:none',hud=['◖','◗','ORANGE','CLEAR'].map(text=>spawn({text,style:hide,press:{}})),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),pos=a=>[a.x,a.y,a.z],add=(a,b,k)=>a.map((x,i)=>x+b[i]*k),sub=(a,b)=>add(a,b,-1),play=(s,rate=1)=>sound(s,null,{gain:.52,rate})
let last
function clear(j){for(let q of j.gates||[]){if(q){destroy(q.rim);if(q.door)destroy(q.door)}}j.gates=[];j.hum?.stop(.2);j.hum=null}
export function step(){tickSounds();if(last&&(last.voyage.hero!==41||last.voyage.mode!==3||last.voyage.seat)){for(let h of hud)h.style=hide;if(last.lab?.hum){last.lab.hum.stop(.1);last.lab.hum=null}if(last.voyage.hero!==41||!last.voyage.inGame){clear(last.lab||{});if(last.lab?.cube?.at)destroy(last.lab.cube);last.lab=null;last=null}}}
export function experiment(p,j,I,targets,hurt,area,aim,at,r,x,z,t,m,v,dt){last=p;let s=p.at.space,A=pos(p.at),c=mainCamera,k=c.rotation.x,D=[x*Math.cos(k),Math.sin(k),z*Math.cos(k)],O=pos(c.at),P=(a)=>[s,...a],g=j.gates??=[],boom='cdn/sfx-metallic-spring-piston-impact.mp3',fail='cdn/sfx-portal-fizzle-energy-deactivate-yfc7kpk8.mp3',shot='cdn/sfx-punchy-electronic-energy-thump.mp3';p.rotation.y=r
for(let i=0;i<2;i++){let ink=i?'#ff7a00':'#00a8ff';hud[i].style=`position:absolute;left:calc(50% + ${i?7:-7}px);top:50%;transform:translate(-50%,-50%);color:${ink};font:24px Arial;text-shadow:0 0 4px black;opacity:${g[i]?1:.55};pointer-events:none`;hud[i].text=g[i]?i?'◗':'◖':i?'❭':'❬';hud[i+2].style=pointer.touch?`position:absolute;right:${12+i*77}px;bottom:265px;background:#061421dc;border:1px solid ${ink};border-radius:16px;color:white;font:bold 11px Arial;padding:15px 9px;z-index:90`:hide}
function place(i,a,n){let q=g[i];openSound(i,P(a),q?P(q.a):null);if(q)destroy(q.rim);for(let w of g)if(w?.door){destroy(w.door);w.door=null}let yaw=Math.atan2(n[0],n[2]),rot=[-Math.asin(n[1]),yaw,0];g[i]={a,n,yaw,rim:spawn({at:P(a),rotation:rot,ovalGate:true,ceramic:17+i,passable:true})};if(g[0]&&g[1])for(let l=0;l<2;l++){let w=g[l],b=g[1-l];w.door=spawn({at:P(w.a),size:[1.60,2.44,.04],rotation:[-Math.asin(w.n[1]),w.yaw,0],passable:true,'portal/to':P(add(b.a,b.n,.15)),'portal/turn':b.yaw-w.yaw+Math.PI})}}
let fire=I.fire&&!j.fire,orange=v.focusGun.pressed||v.lt.pressed||hud[2].press.pressed;j.fire=I.fire
if((v.reload.pressed||hud[3].press.pressed)&&!I.ultimate){shutSound(g);clear(j);return}
if(j.cube?.at&&!j.cube.ballast){if(j.hold===j.cube)j.hold=null;if(j.thrown===j.cube)j.thrown=null;destroy(j.cube);j.cube=null}
if(j.cube?.at&&j.hold!==j.cube){for(let c of contacts)if((c.a===j.cube||c.b===j.cube)&&Math.abs(c.speed)>1.4&&!(j.knock>t)){
 j.knock=t+.12;sound(boom,j.cube,{gain:Math.min(.6,.055*Math.abs(c.speed)),rate:.86});if(j.armed>t){area(P(pos(j.cube.at)),1.65,32,4);j.armed=0}
}}
if(j.hold?.at&&(I.trick||fire)){if(j.hold===j.cube){
 let origin=P(pos(j.cube.at));destroy(j.cube);j.cube=spawn({ballast:true,at:origin,size:[.84,.84,.84],rotation:[0,r,0],velocity:D.map((v,i)=>v*28+[m.x,m.vy,m.z][i]*.55),'physics/body':{shape:'box',mass:18,friction:.62,restitution:.29,linearDamping:.055,angularDamping:.47,rolling:.16},'physics/awake':{angularVelocity:[-4*z,1.35,4*x]}});j.armed=t+3
}else{j.thrown=j.hold;j.vel=D.map(x=>x*32)}j.hold=null;fire=false;play(shot,.85)}else if(I.trick){let hit=raycast([s,...O],D,14,p),o=hit?.thing;j.hold=o&&(o.physics?.body&&!o.player&&!o.motorArt||targets().some(b=>b.o===o&&(b.box||o.silkStop>t)&&!b.fish))?o:j.cube?.at?j.cube:(j.cube=spawn({ballast:true,at:at(0,1),size:[.84,.84,.84],rotation:[0,r,0],passable:true})));j.thrown=null;play('cdn/sfx-mechanical-claw-click.mp3')}
let dist=8;for(let q of g)if(q)dist=Math.min(dist,H(...sub(q.a,A)))
let bed=dist<7?'cdn/portal-ambient-loop-scifi-hum-mgt190aq.mp3':j.hold?.at?'cdn/sfx-quiet-electronic-shimmer-hum-loop.mp3':null
if(j.hum&&bed!==j.bed){j.hum.stop(.17);j.hum=null}
j.bed=bed;if(bed){let gain=dist<7?.11*(1-dist/7):.09;if(!j.hum)j.hum=sound(bed,p,{gain,loop:true});else j.hum.gain=gain}
if(j.hold?.at&&j.hold===j.cube){
 let o=j.cube;j.armed=0;if(o.physics?.body){let origin=P(pos(o.at));destroy(o);o=j.hold=j.cube=spawn({ballast:true,at:origin,size:[.84,.84,.84],rotation:[0,r,0],passable:true})}
 let origin=add(A,[0,1,0],.38),wall=raycast(P(origin),D,2.55,p),goal=add(origin,D,wall?Math.max(.97,wall.distance-.57):1.95),cur=pos(o.at),ease=H(...sub(goal,cur))>4?1:1-Math.exp(-dt*22)
 o.at=P(add(cur,sub(goal,cur),ease));o.rotation=[0,r,0]
}else if(j.hold?.at){j.hold.at=P(add(add(A,[0,1,0],.38),D,1.95));if(j.hold.velocity)j.hold.velocity=[0,0,0]}
else if(fire||orange){fireSound(orange?1:0);j.orange=orange;j.flash=t+.16;let h=raycast(P(O),D,165,p);if(h&&!h.thing?.motorArt&&!h.thing?.player&&h.y>-.18){let n=[h.nx,h.ny,h.nz],a=add(pos(h),n,.055),ok=true;for(let l of [-1,1]){let q=raycast(P(add(add(a,n,.21),Math.abs(n[1])>.7?[0,0,1]:[0,1,0],l*.85)),n.map(q=>-q),.45,p);if(!q)ok=false}if(ok){place(orange?1:0,a,n);}else play(fail)}else play(fail)}
function pass(o,vel,body){if(!o?.at||o.at.space!==s||o.lastGate>t)return;for(let i=0;i<2;i++){let a=g[i],b=g[1-i];if(!a||!b)continue;let u=sub(pos(o.at),a.a),d=dot(u,a.n),speed=H(...vel);if(o===j.cube&&(speed<.2||dot(vel,a.n)>=0))continue;if(d<-.2||d>(body?.41+.57*Math.abs(a.n[1]):.46)+Math.min(.55,speed*dt)||H(...add(u,a.n,-d))>1.04||dot(vel,a.n)>.2)continue;let w=b.n.map(q=>q*speed);o.at=P(add(b.a,b.n,body?1.09:.6));o.lastGate=t+.16;if(body){m.x=w[0];m.vy=w[1];m.z=w[2];m.airborne=true;j.launch=t+.36;j.vector=w}else if(o===j.thrown)j.vel=w;else if(o.velocity)o.velocity=w;transit(i,s,b);break}}
if(g[0]&&g[1]){for(let q of g)if(q.rim?.at&&!q.rim.ovalGate)q.rim.ovalGate=true;
for(let q of g)if(q.door&&Math.abs(q.n[1])>.75){let delta=sub(O,q.a),yaw=Math.atan2(delta[0],delta[2]);q.door.rotation.y=yaw;q.door.size.y=Math.max(.04,1.83*Math.abs(delta[1])/H(...delta));q.door.at.y=q.a[1]+q.n[1]*.025}
for(let q of g)for(let o of near(P(q.a),2,'velocity'))if(o!==p&&o!==j.hold&&!o.player&&!o.motorArt)pass(o,pos(o.velocity),false);for(let b of targets())if(!b.fish&&!b.o.crimeAuto)pass(b.o,[0,0,0],false)}
if(j.thrown?.at){let o=j.thrown;pass(o,j.vel,false);let a=pos(o.at);j.vel[1]-=dt*14;let h=raycast(P(a),j.vel.map(x=>x/H(...j.vel)),H(...j.vel)*dt+.37,o);if(h){area(P(a),1.65,32,4);play(boom);j.thrown=null}else o.at=P(add(a,j.vel,dt))}
if(I.fight&&!(j.bash>t)){if(m.airborne)j.down=true;else{j.combo=j.bash>t-.52?j.combo%3+1:1;j.bash=t+.38;area(at(x,0,z),1.74,j.combo*9,j.combo===3?3:.4);play(boom,1.3-j.combo*.12)}}if(j.down&&m.airborne)m.vy=-36;if(!m.airborne&&(j.down||j.speed< -13)){if(j.down)area(at(),3.5,36,5);j.down=false;j.land=t+.46;play(boom);spawn({at:at(0,-.77),passable:true,'fx/emit':{dust:23,out:4,lasts:.35},ends:t+.16})}j.speed=m.vy
if(I.ultimate&&v.charge>=100){v.charge=0;j.end=t+3.5;let a=aim(18).slice(1);if(H(...sub(a,A))>16)a=add(A,[x,0,z],6);j.center=a;j.victims=targets().filter(b=>b.o.at&&H(...sub(pos(b.o.at),a))<5);place(0,add(a,[0,-1,0],.8),[0,1,0]);play('cdn/sfx-portal-open-energy-whoosh-l2d7q07s.mp3');place(1,add(a,[0,1,0],6),[0,-1,0]);play('cdn/sfx-escalating-wind-rush.mp3')}
if(j.end){let a=j.center,l=3.5+j.end*-1+t;for(let b of j.victims)if(b.o.at&&!b.fish)b.o.at=P(add(a,[0,1,0],5-(l*l*5)%5));if(t>=j.end){place(1,add(a,[x,0,z],2),[0,1,0]);let w={caps:new Map()};for(let b of j.victims)hurt(b,900,2,11,w);j.end=0;play('cdn/sfx-supersonic-sonic-boom-thunder-crack.mp3')}}}
