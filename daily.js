import {pose} from 'lib/motion'
function face(t,a,dt){let d=a-t.rotation.y;t.rotation.y+=Math.atan2(Math.sin(d),Math.cos(d))*Math.min(1,dt*6)}
export function daily(t,dt){let n=time.now,a=t.at,l=t.locals
 if(t.listener?.at&&t.addressUntil>n&&!t.down&&!t.motion?.limp){
 let dest=t.listener.voyage.seat||t.listener,o=dest.at,x=a.x-o.x,z=a.z-o.z,r=Math.hypot(x,z)
 if(r>.05&&r<23){
 let angle=Math.atan2(x,z);face(t,angle,dt*1.65)
 pose(t,'head',Math.atan2(o.y-a.y,r)*.65+.038*Math.sin(10*n),Math.sin(angle-t.rotation.y)*.54,0,.95)
 t.again=n+1;return 0
 }}
 if(t.down||t.afraid>n||t.injured>n||t.manner==='wave'){t.errand=null;t.again=n+3;return 1}
 if(t.again===undefined)t.again=n+Math.random()*3
 let e=t.errand
 if(e&&(e.end<n||e.other&&(!e.other.at||e.other.afraid>n||e.other.motion?.limp))){t.errand=null;t.again=n+5+Math.random()*9;return 1}
 if(!e&&n>=t.again){for(let o of near(t,2.5,'locals')){if(o===t||o.motion?.limp||o.afraid>n||o.errand||Math.hypot(a.x-o.at.x,a.z-o.at.z)<.98)continue
 let end=n+5.5;t.errand={kind:'talk',other:o,end};o.errand={kind:'listen',other:t,end};break}
 if(!t.errand){let r=Math.random(),beach=a.z>245,shops=a.x>330||l.x===-25;t.errand={kind:r<.23?'jog':beach?r<.65?'shells':'watch':shops?r<.72?'browse':'stretch':r<.6?'stretch':'watch',end:n+3+Math.random()*5}}
 e=t.errand}
 if(!e)return 1
 let k=e.kind,f=e.end-n,s=Math.sin(n*4),other=e.other;t.manner=k
 if(k==='jog')return 2.25
 if(other){face(t,Math.atan2(a.x-other.at.x,a.z-other.at.z),dt);let speaking=(f>2.65)===(k==='talk');pose(t,'head',speaking?.05*s:.16*Math.sin(7*n),0,.08,.8);pose(t,'rightUpperArm',.68+.3*s,.21,-.37,speaking?.88:.14);pose(t,'rightLowerArm',1.13+s*.43,0,0,speaking?.85:.15)}
 else if(k==='shells'){face(t,Math.PI,dt);let w=Math.min(1,f*2);pose(t,'spine',-1.04,0,0,w);pose(t,'head',-.47,0,0,w);pose(t,'rightUpperArm',1.1+s*.19,0,-.14,w);for(let side of ['left','right']){pose(t,side+'UpperLeg',1.17,0,0,w);pose(t,side+'LowerLeg',-1.68,0,0,w)}}
 else if(k==='stretch'){for(let side of ['left','right']){pose(t,side+'UpperArm',2.7,0,side==='left'?.38:-.38,.95);pose(t,side+'LowerArm',.38,0,0,.98)}pose(t,'spine',.15,0,.19*Math.sin(n*2),1)}
 else {face(t,k==='browse'?(a.z>156||l.x===-25?Math.PI:0):a.z>245?Math.PI:0,dt);pose(t,'head',-.04,.54*Math.sin(n*1.45),0,1);if(k==='watch'){pose(t,'rightUpperArm',1.88,0,-.56,1);pose(t,'rightLowerArm',1.18,.73,0,1)}}return 0}
