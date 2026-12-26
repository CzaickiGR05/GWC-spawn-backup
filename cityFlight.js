import {tension} from './avenue'
import {sound} from 'lib/sound'
const {hypot,sin,cos,atan2,min,max,exp}=Math
export function travel(p,s,d,x,z,hold,jump,stand,walls){if(!d)return;let v=p.voyage,m=s.glide??={x:0,z:0},go=hypot(x,z),X=go>.1?x/go:-sin(s.yaw||0),Z=go>.1?z/go:-cos(s.yaw||0),ground=stand||s.y<.01||walls.some(b=>Math.abs(b[5]-s.y)<.03&&s.x>b[0]-.31&&s.x<b[1]+.31&&s.z>b[2]-.31&&s.z<b[3]+.31)
if(ground)s.lastFoot=s.t;if(jump&&s.t-s.lastFoot<.13){s.vy=12.8;s.lastFoot=-2;ground=false}
let dive=v.spDive.held&&!ground;if(!hold||dive||jump)m.b=null
let wall=walls.find(b=>b[5]>s.y+.3&&b[4]<s.y+1.7&&s.x+X*.54>b[0]&&s.x+X*.54<b[1]&&s.z+Z*.54>b[2]&&s.z+Z*.54<b[3]);if(wall&&hold&&go>.2&&!dive&&!jump){m.b=null;s.vy=9;m.x=x*4;m.z=z*4;v.spPose=6}
else if(hold&&!dive&&!jump){let b=m.b;if(!b||s.t-b.t>1.18){let best=60,B;for(let a of walls){let u=(a[0]+a[1])/2-s.x,w=(a[2]+a[3])/2-s.z,f=u*X+w*Z,l=u*Z-w*X,score=Math.abs(f-19)+Math.abs(Math.abs(l)-13);if(a[5]>s.y+10&&f>4&&score<best){best=score;B=[u,min(a[5],s.y+25),w]}}
let [u,h,w]=B||[X*18+Z*6,s.y+23,Z*18-X*6];b=m.b={x:s.x+u,y:h,z:s.z+w,t:s.t,r:hypot(u,h-s.y,w),short:6};m.x+=X*max(0,10-hypot(m.x,m.z));m.z+=Z*max(0,10-hypot(m.x,m.z));sound('cdn/sfx-web-thwip-whoosh.mp3')}
let u=b.x-s.x,h=b.y-s.y,w=b.z-s.z,r=hypot(u,h,w)||1;m.vy=s.vy;tension(m,X,Z,d,b,u,h,w,r,s.t-b.t,ground?0:s.y);s.vy=m.vy;let o=s.lineMesh;o.at=[24,s.x+u*.5,s.y+1+h*.5,s.z+w*.5];o.rotation=[-atan2(h,hypot(u,w)),atan2(u,w),0];o.size.z=r;v.spPose=1;v.spPhase=min(1,s.t-b.t);v.spLean=.4*sin((s.t-b.t)*3)}else{let gain=1-exp(-d*(ground?7:2.2)),speed=ground?5:max(9,hypot(m.x,m.z)*.94);m.x+=(x*speed-m.x)*gain;m.z+=(z*speed-m.z)*gain;s.vy=dive?max(-48,min(-14,s.vy-d*58)):s.vy-32*d;if(dive)v.spPose=3}
s.x=max(-159,min(159,s.x+m.x*d));s.z=max(-159,min(159,s.z+m.z*d));s.y=max(0,min(104,s.y+s.vy*d));if(!s.y)s.vy=0;s.air=!ground||s.vy>0;s.run=s.air?0:hypot(m.x,m.z);if(hypot(m.x,m.z)>.2)p.rotation.y=atan2(-m.x,-m.z)}
