import {clip} from './watchSolid'
const {sin,cos,min,max,hypot,atan2,exp}=Math
export function steering(p){let a=p.inquiry.yaw||0,{right:x,forward:z}=p.walk.move;return {right:x*cos(a)-z*sin(a),forward:z*cos(a)+x*sin(a)}}
export function recoil(s,g,q){let u=(time.now-(s.impact??-1))/.43;if(u>=1)return g;let dir=atan2(g[0]-q[0],g[2]-q[2]),kick=sin(u*3.14159)*s.force;return [g[0]+sin(dir)*kick,g[1],g[2]+cos(dir)*kick]}
export function director(c,p,d){let s=p.inquiry,v=p.voyage,h=v.story,b=s?.beat;if(!s||h<11||h>15||s.stage!=='live'||s.mounted&&s.leap)return false
let e=c.eye.look,id=h*10+(b||0),a=p.at,bridge=h===15&&!b,climb=h===14&&b!==2,cage=h===11&&!b,ground=a.y-p.size.y/2
if(s.viewId!==id){s.viewId=id;e.turn=0;e.tilt=climb?.35:bridge?-.28:-.08;s.cy=ground;s.zoom=1;s.lastBoss=null}
s.yaw=e.turn;let yaw=e.turn,t=max(-1.21,min(1.12,e.tilt-.18)),len=bridge?(s.step>=3?16:12):climb?7:h===11&&b===1?9:cage?3.55:5.6
if(pointer.wheel)s.zoom=max(.65,min(1.55,s.zoom+pointer.wheel*.001));len*=s.zoom
let x=a.x,z=a.z,dx=sin(yaw)*cos(t),dz=cos(yaw)*cos(t),dy=-sin(t),lim=(q,r,w)=>{if(Math.abs(r)>.001)len=min(len,max(.86,(w-Math.sign(r)*q)/Math.abs(r)))}
if(h===12&&s.goal===3&&Math.abs(x+78)<13&&Math.abs(z-48)<16){lim(x+78,dx,12.2);lim(z-48,dz,14.1)}if(cage){lim(x,dx,3.87);lim(z,dz,3.87)}if(h===13&&b===1&&dz<0)len=min(len,max(.92,(z+27.36)/-dz));if(h===15&&b){lim(x-100,dx,9.35);lim(z,dz,9.35)}if(h===14){if(b)lim(x+80,dx,9.6);if(dz<0)len=min(len,max(1,(z+(b?6.4:-.35))/-dz))}
let boss=s.boss?.h??s.boss;if(typeof boss==='number'&&s.lastBoss>boss){s.impact=time.now;s.force=p.walk.impact.value};s.lastBoss=boss
let kick=max(0,1-(time.now-(s.impact??-1))*6)*p.walk.impact.value;len+=kick*.18
let y=ground+(bridge?(s.step===3?-2:-1):climb?2:1.25);s.cy+=max(-3,min(3,y-s.cy))*(1-exp(-16*d));if(Math.abs(y-s.cy)>3)s.cy=y
if(!bridge&&dy<0)len=min(len,max(1,(s.cy-(h===15?5:h===14&&b===2?40:0)-.25)/-dy));if(h===12)len=clip(s,x,s.cy,z,dx,dy,dz,len);c.at=[a.space,x+dx*len,s.cy+dy*len,z+dz*len];c.rotation=[t+.024*kick,yaw,0];c.camera=1.1+.08*kick
if(h>=13&&s.gob&&kick>0)s.gob.rotation.x=-kick*.38
return true}

export function comboDamage(s,a,heavy){let dt=a-(s.comboAt??-10),fresh=dt>2||dt<0,change=s.lastHeavy!==heavy;s.lastHeavy=heavy;s.comboAt=a;s.chain=fresh?1:s.chain+1;return fresh?10:change?14:dt>.72?8:2}
