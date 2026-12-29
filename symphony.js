import {sound} from 'lib/sound'
const {sin,cos,min,max,hypot:H,atan2}=Math
export function orchestra(p,j,I,targets,hurt,area,aim,at,r,x,z,t,m,v,d){let up=p.walk.jump.held||p.touchWing,O=at(),F=(l,y=0,w=0)=>at(x*l-z*w,y,z*l+x*w),play=(f,g=.42)=>sound(f,p,{gain:g}),bell='cdn/sfx-rich-deep-cathedral-bell-toll-f-sharp.mp3',ping='cdn/sfx-crystalline-sonar-ping.mp3',gong='cdn/sfx-resonant-temple-gong.mp3'
function fx(i,A,R=1,B=[0,r,0],life=.071){return spawn({toll:i,at:A,size:typeof R==='number'?[R,R,R]:R,rotation:B,passable:true,ends:t+life})}
function beam(A,B){let X=B[1]-A[1],Y=B[2]-A[2],Z=B[3]-A[3];fx(6,A,[1,1,H(X,Y,Z)||.1],[atan2(Y,H(X,Z)),atan2(-X,-Z),0])}
function wave(A,L,kind=2){(j.waves??=[]).push({A,L,t,kind})}
for(let w of j.waves||[]){let f=(t-w.t)*1.6;if(f<1)fx(w.kind,w.A,.1+w.L*f)}j.waves=j.waves?.filter(w=>t-w.t<.63)||[]
j.power??=100;j.next??=0;j.jet??=0
if(up&&!j.up)j.tap=t;j.up=up;if(up&&t-j.tap>.19&&!j.down&&!j.fly&&!(j.robo>t)){j.fly=true;m.vy=max(8,m.vy);j.takeoff=t;j.probe=0;wave(O,2)}
if(j.fly){if(!(j.wind>t)){play('cdn/sfx-pure-soothing-f-sharp-resonance-hum.mp3',.16);j.wind=t+2}if(!(j.tail>t)){fx(2,O,.65+j.jet,[1.57,r,0],.36);j.tail=t+.22-.14*j.jet}}else j.jet=j.bank=0
j.pull=((j.pull||0)+(j.fly?1+j.jet*2:0)*d*5)/(1+d*5);j.wide=((j.wide||0)+(j.robo>t?1:0)*d*6)/(1+d*6)
if(I.ultimate&&v.charge>=100&&!(j.robo>t)){Object.assign(j,{robo:t+4,caps:new Map(),beat:0,down:0,fly:false});v.charge=0;play('cdn/sfx-majestic-brass-cosmic-bell-chime-orchestral-crescendo.mp3')}
if(j.robo>t){let l=4+t-j.robo;fx(1,at(0,5.7),min(2.8,l*4,(4-l)*5),[.34*sin(7*l),r,0]);if(j.beat<3&&l>.85+j.beat*1.05){let R=8+5*j.beat++;play(bell);wave(O,R);wave(at(0,1),R,7);j.toll=t;for(let b of targets()){let u=b.o.at;if(u&&H(u.x-O[1],u.y+b.h-O[2],u.z-O[3])<R)hurt(b,118,1,2,j)}}return}
if(I.fight&&!j.down){if(m.airborne&&!m.stands){j.down=t;j.fly=false}else if(!(j.swing>t)){j.combo=j.swing>t-.8?(j.combo+1)%3:0;j.swing=t+.5;j.hit=false}}
if(j.swing>t){let f=1-(j.swing-t)*2,n=j.combo,h=sin(f*3.14);fx([3,4,1][n],F(1.25,.4,1.8*(.5-f)),.18+h*(n===2?2:1),[1-n*.45,r,3*f-1.5]);if(f>.4&&!j.hit){j.hit=true;play(['cdn/sfx-tuning-fork-bright-metallic-ping.mp3',gong,bell][n]);area(F(1.65),2+n*.73,31+17*n,1+n*n);wave(F(1),1+n);if(p.enemyHitAt===t)j.freeze=t+.05}}
if(j.down){fx(1,at(0,-1),2.5);if(!m.airborne||t-j.down>6){j.down=0;j.land=t+.36;area(O,6,86,6);wave(O,6);play(bell);for(let n=0;n<22*detail;n++)fx(3,F(3*sin(n*4),n%3,3*cos(n*4)),.28,[n,n,n],.32)}return}
if(j.was&&!m.airborne){wave(at(0,-.8),1.4);j.land=t+.27}j.was=m.airborne
let aimed=I.aim||v.lt.held||v.focusGun.held||p.touchAim;j.fire=I.fire&&j.power>1
if(j.fire){let A=F(.94,.52,.36),B=aim(65);if(aimed)beam(A,B);if(!(j.shot>t)){j.power=max(0,j.power-(aimed?2:4));j.shot=t+(aimed?.09:.27);if(!aimed)(j.shots??=[]).push({A,B,t,L:max(.06,H(B[1]-A[1],B[2]-A[2],B[3]-A[3])/75)});else area(B,1.4,14,.44);if(!(j.note>t)){play(aimed?'cdn/sfx-vibrating-electric-f-sharp-chord.mp3':'cdn/sfx-musical-pulse-snap.mp3',.23);j.note=t+(aimed?.54:.21)}}}else j.power=min(100,j.power+17*d)
j.shots=j.shots?.filter(({A,B,t:start,L})=>{let f=(t-start)/L;if(f>=1){area(B,1.6,33,1);wave(B,1);return false}fx(2,A.map((q,i)=>q+(B[i]-q)*f),[.78,.1,.29],[1.57,r,0]);return true})||[]
if(I.trick&&!(j.fly&&v.dash.held)&&j.power>=14&&!(j.cd>t)){let n=j.next;j.next=(n+1)%3;j.power-=14;j.cd=t+.48;j.cast=t+.54;play([ping,'cdn/sfx-shimmering-glass-bell.mp3','cdn/sfx-deep-sub-bass-wave.mp3'][n]);if(!n){j.scan=t+6;wave(O,32);area(O,10,2,0)}else if(n===1)j.shield=t+4;else{wave(F(3),7,7);for(let b of targets()){let u=b.o.at;if(!u)continue;let X=u.x-O[1],Z=u.z-O[3],L=H(X,Z);if(L<14&&X*x+Z*z>.63*L&&hurt(b,43,1,6)&&!b.box&&!b.object&&!b.fish&&!b.o.valeDead&&!b.o.crimeKind&&b.o.jewel!==22)(j.lifts??=[]).push({o:b.o,y:u.y,t})}}}
j.lifts=j.lifts?.filter(q=>{if(!q.o.at)return false;let f=min(1,(t-q.t)*1.4);q.o.at.y=q.y+8*f*(1-f);return f<1})||[]
if(j.shield>t)fx(5,O,2.3);if(j.reflect){j.reflect=false;play(ping);let b=targets().find(b=>b.o.at&&!b.box);if(b){let u=b.o.at;beam(O,[O[0],u.x,u.y+b.h,u.z]);hurt(b,35,.4)}}
if(j.scan>t&&!(j.mark>t)){j.mark=t+.15;for(let b of targets()){let u=b.o.at;if(u&&H(u.x-O[1],u.z-O[3])<32)spawn({echoMark:true,at:[O[0],u.x,u.y+b.h,u.z],passable:true,ends:t+.2})}}
if([9,21,12].includes(O[0])&&H(m.x,m.z)>1&&!(j.step>t)){wave(at(0,-.79),3);j.step=t+1.4}
}
