import {sound} from 'lib/sound'
const {min,max,hypot:H,sin,cos,atan2}=Math
export function precision(p,j,I,targets,hurt,area,aim,at,r,x,z,t,m,v,d){let O=at(),F=(l,y=0,w=0)=>at(x*l-z*w,y,z*l+x*w),play=(f,g=.38)=>sound(f,p,{gain:g}),click='cdn/sfx-holographic-blueprint-mechanical-lock-click.mp3',boom='cdn/sfx-thundering-heavy-artillery-barrage.mp3',hit='cdn/sfx-heavy-metallic-energy-impact.mp3',shot='cdn/sfx-tactical-carbine-crack.mp3'
let hue45=({3:1,5:2,7:3,8:4})[p.jRig?.cut007]||0;function fx(i,A,S=1,R=[0,r,0],life=.066){return spawn({at:A,draft:i+40*hue45,rotation:R,size:typeof S==='number'?[S,S,S]:S,passable:true,ends:t+life})}
function angle(A,B){let X=B[1]-A[1],Y=B[2]-A[2],Z=B[3]-A[3];return [atan2(Y,H(X,Z)),atan2(-X,-Z),0]}
function ray(A,B,w=1){fx(12,A,[w,w,H(...B.slice(1).map((u,i)=>u-A[i+1]))||.1],angle(A,B),.13)}
function grid(A,R){fx(13,A,[R,1,R],[0,r,0],.33)}
j.power??=100;j.next??=0;j.jet??=0;let up=p.walk.jump.held||p.touchWing
if(v.trick.pressed)j.keyAt=t;if(up&&!j.up)j.tap=t;j.up=up;if(up&&t-j.tap>.2&&!j.fly&&!j.down&&!(j.robo>t)){j.fly=true;j.takeoff=t;m.vy=9;j.probe=0}
if(j.fly){if(!(j.wind>t)){play('cdn/sfx-emerald-turbine-flight-hum.mp3',.17);j.wind=t+2}if(!(j.tail>t)){fx(13,F(-.62,-.61),.24+j.jet*.4,[1.57,r,0],.19);j.tail=t+.085}}else j.jet=j.bank=0
j.pull=((j.pull||0)+(j.fly?1+j.jet*2:0)*d*5)/(1+d*5);j.wide=((j.wide||0)+(j.robo>t?1:0)*d*6)/(1+d*6)
if(j.post?.end>t&&j.post.A[0]===O[0]){let q=j.post,A=q.A,best=26,B;for(let b of targets()){if(b.object||b.box||!b.o.at)continue;let u=b.o.at,L=H(u.x-A[1],u.z-A[3],u.y-A[2]);if(L<best){best=L;B=[O[0],u.x,u.y+b.h,u.z];q.b=b}}fx(t<q.start?26:6,A,1,B?angle(A,B):[0,q.r,0]);if(B&&t>q.fire){q.fire=t+.32;ray(A,B);hurt(q.b,13,.12);play(shot,.13)}}
if(I.ultimate&&v.charge>=100&&!(j.robo>t)){Object.assign(j,{robo:t+4,caps:new Map(),beat:0,down:0,fly:false,zone:aim(27)});v.charge=0;play('cdn/sfx-military-brass-percussion-surge.mp3');play(click)}
if(j.robo>t){let l=t+4-j.robo,fire=j.beat<3&&l>1.55+j.beat*.73,B=j.zone;for(let s of [-1,1])for(let n=0;n<3;n++){let a=l-n*.22;if(a<=0)continue;let A=F(-1,6.9-n*2.17,s*(2.3+n*1.32));fx(a<.62?31:11,A,min(1,a*3,2*(4-l))*(n?1:1.38),angle(A,B));if(fire)ray(A,B,7)}if(fire){for(let n=0;n<8;n++)ray([B[0]+0,B[1]+6*sin(n*2.4),B[2]+12,B[3]+6*cos(n*2.4)],B,4);play(boom);j.beat++;grid(B,8);for(let b of targets()){let u=b.o.at;if(u&&H(u.x-B[1],u.z-B[3],u.y+b.h-B[2])<12)hurt(b,155,1,2,j)}}return}
if(I.fight&&!j.down){if(m.airborne&&!m.stands){j.down=t;j.fly=false;play('cdn/sfx-pressurized-falling-whistle.mp3')}else if(!(j.swing>t)){j.combo=j.swing>t-.8?(j.combo+1)%3:0;j.swing=t+.5;j.hit=false;play(click)}}
if(j.swing>t){let f=1-(j.swing-t)*2,n=j.combo;fx(n+1+(f<.24?20:0),F(.64+n*.37,.36,n===1?0:1.5*(.5-f)),.4+.78*sin(f*3.14),[0,r+(n===1?0:2*f-1),.24]);if(f>.42&&!j.hit){j.hit=true;area(F(1.44),2+n*.53,31+16*n,1+n*n);play(hit);if(n===2)grid(F(2,-.75),2);if(p.enemyHitAt===t)j.freeze=t+.05}}
if(j.down){fx(t-j.down<.1?24:4,O);if(!m.airborne||t-j.down>6){j.down=0;j.land=t+.35;area(O,5.5,93,6);grid(at(0,-.75),5.5);play(boom)}return}
if(j.was&&!m.airborne){grid(at(0,-.79),1);j.land=t+.26}j.was=m.airborne
let rail=v.lt.held||v.focusGun.held||p.touchAim,cost=rail?18:4;if(rail||I.fire){if(!(j.ready>t)||rail!==j.rail){j.form=t;j.rail=rail;play(click,.16)}j.ready=t+.27}
if(j.ready>t){let A=F(.36,.43,.23),B=aim(rail?130:80);fx((rail?10:8)+(t-j.form<.09?20:0),A,.52,angle(A,B));if(I.fire&&!(j.shot>t)&&j.power>=cost){j.shot=t+(rail?.75:.18);j.power-=cost;play(rail?'cdn/sfx-electromagnetic-railgun-crack.mp3':shot);ray(A,B,rail?2:1);if(!rail)area(B,.72,29,.2);else{let k=mainCamera.rotation.x;for(let b of targets()){let u=b.o.at;if(!u)continue;let X=u.x-mainCamera.at.x,Y=u.y+b.h-mainCamera.at.y,Z=u.z-mainCamera.at.z,L=(X*x+Z*z)*cos(k)+Y*sin(k);if(L>0&&L<130&&X*X+Y*Y+Z*Z-L*L<(b.r+.53)**2)hurt(b,98,.58,2)}}}}if(!I.fire)j.power=min(100,j.power+d*16)
if(((I.trick&&!(j.fly&&(v.dash.held||v.trick.held)))||(j.fly&&v.trick.released&&t-j.keyAt<.25))&&j.power>=18&&!(j.cd>t)){let n=j.next;j.next=(n+1)%3;j.power-=18;j.cd=t+.48;j.cast=t+.54;play(click);play(['cdn/sfx-heavy-steel-lock-thud.mp3','cdn/sfx-turret-servo-whir.mp3','cdn/sfx-structural-girder-locking.mp3'][n]);if(!n){j.shield=t+5;j.wall=F(2,.14);j.wallR=r}else if(n===1)j.post={A:F(2,.2,1),start:t+.33,end:t+8.33,r,fire:t+.34};else{let A=F(5.2,.36),R=[.28,r,0];fx(27,A,1,R,.32);j.bridge={A,R,start:t+.31}}}
if(j.bridge&&t>j.bridge.start){let {A,R}=j.bridge;fx(7,A,1,R,10);issue(p,{at:A,rotation:R,size:[2.6,.2,10],ends:t+10});j.bridge=null}
if(j.shield>t&&j.wall){fx(j.shield-t>4.72?25:5,j.wall,1,[0,j.wallR,0]);if(H(O[1]-j.wall[1],O[3]-j.wall[3])>4)j.shield=0;if(j.reflect){play(hit);j.reflect=false}}
}

import {issue} from './summon'
