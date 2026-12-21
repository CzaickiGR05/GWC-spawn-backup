import {daily} from './daily'
import {citizen,slideVictim} from './reactions'
import {column,roadsD} from './land/ground'
import {loop,bank} from './geography'
export const schema={x:'f32',z:'f32',u:'f32',v:'f32',phase:'f32'},local=true
const h=(x,z)=>column(x,z,1)
export const people=['#bc3928','#254773','#db9242','#efebe2','#328d81','#803c59'].map((tone,i)=>JSON.stringify({skin:{tone:['#c48861','#995936','#e8ae80'][i%3]},face:{kind:i%2?'man':'woman',age:24+i*4},hair:{like:i%2?'side part':'bob',tone:['#492717','#1c1714','#ad7437'][i%3]},wear:[{kind:'top',tone,sleeve:.33,neck:'crew'},{kind:'legs',tone:i%2?'#444f64':'#e3caac',hem:'ankle'},{kind:'shoes',tone:'#edeadd'}]}))
export function populate(){
function item(cape,x,z,a=0){if(h(x,z)<-.28||roadsD(x,z)<4.7)return;spawn({harbor:true,cape,passable:false,at:[1,x,h(x,z),z],rotation:[0,a,0]})}
for(let d of having('harbor','waterfront'))if(d.at.x===299||d.at.x===321)d.at.y=h(d.at.x,d.at.z)
for(let i=1;i<loop.length;i++){let [x,z]=loop[i-1],[X,Z]=loop[i],len=Math.hypot(X-x,Z-z),u=(X-x)/len,v=(Z-z)/len,a=Math.atan2(-v,u);for(let j=12;j<len-5;j+=26){let b=x+j*u+v*6.25,c=z+j*v-u*6.25;if(bank(b,c)<7||b>330&&c>115&&c<195||b< -40&&c<48)continue;item(28,b,c,a);if(j===12)item(32,b-u*4,c-v*4,a+1.57);for(let n=0;n<9;n++){let X=b+u*(n-4)+v*(1+Math.sin(n)),Z=c+v*(n-4)-u*(1+Math.sin(n));if(roadsD(X,Z)>5)spawn({harbor:true,strand:n%3,passable:true,at:[1,X,h(X,Z)-.06,Z],size:[2,1.6,2]})}}}
for(let s of [-1,1])for(let i=0;i<4;i++){let z=-99+i*15,x=310+s*6;item(29,x,z+2,-s*1.57);for(let d of [-4,4])item(33,x+s,z+d,1.57);item(22,x+s*9,z+6)}
item(30,314,-42,3.14);item(30,405,150,3.14);item(30,415,162);item(30,384,150,3.14)
let id=0
function walk(x,z,u,v,n){for(let j=0;j<n;j++){let i=id++%6,H=1.61+i*.037;spawn({harbor:true,passable:true,locals:{x,z,u,v,phase:id*.449},at:[1,x+u*(1-Math.abs(id*.449%2-1)),h(x+u*(1-Math.abs(id*.449%2-1)),z+v*(1-Math.abs(id*.449%2-1)))+H/2,z+v*(1-Math.abs(id*.449%2-1))],size:[.53,H,.53],rotation:[0,0,0],avatar:{person:people[i],grounded:true}})}}
for(let s of [-1,1]){walk(310+s*4.85,-96,0,46,3);walk(346,156+s*4.85,33,0,3);walk(395,156+s*4.86,39,0,3)}
for(let i=0;i<5;i++)walk(186+i*39,258+i*.32,32,.3,3)
walk(-25,14.3,59,0,5);walk(269,-28,42,-2.36,3);walk(283,228.9,51,3.01,4)
}
export function step(t,dt){slideVictim(t,dt);let low=!!t.motion?.limp
 if(!t.solidNPC||!t.solidNPC.at){t.solidNPC=spawn({harbor:true,passable:false,at:[1,t.at.x,t.at.y,t.at.z],size:[.61,t.size.y,.61],rotation:[0,0,0],'physics/body':{kinematic:true,shape:'capsule',layer:30,mask:2147483647,friction:.46}});t.solidNPC.pedestrian=t}
 let body=t.solidNPC
 if(body.prone!==low){body.prone=low;body.size=low?[.61,1.53,.61]:[.61,t.size.y,.61];body.rotation=[low?1.57:0,t.rotation.y,0]}
 body.at=[1,t.at.x,t.at.y-(low?t.size.y*.5-.31:0),t.at.z]
 let pace=citizen(t,dt)*daily(t,dt);if(!pace)return;let l=t.locals,old=l.phase;l.phase+=pace*dt*(1.15+.29*Math.sin(l.x+l.phase*5))/Math.hypot(l.u,l.v);if(t.fled&&Math.floor(old)!==Math.floor(l.phase)){l.phase=Math.floor(old)+.999;t.sheltered=true}let d=l.phase%2,f=d>1?2-d:d,x=l.x+f*l.u,z=l.z+f*l.v;let len=Math.hypot(l.u,l.v)||1,dx=l.u/len*(d>1?-1:1),dz=l.v/len*(d>1?-1:1),side=0
 for(let o of near(t,2.7,'locals')){if(o===t)continue;let X=o.at.x-t.at.x,Z=o.at.z-t.at.z,along=X*dx+Z*dz
 if(along>-.38&&along<2.38&&Math.abs(X*dz-Z*dx)<1.1)side=Math.max(side,Math.min(1,(2.38-along)*.9))}
 let lane=t.lane||0;lane+=(side-lane)*Math.min(1,dt*(side?6:2));t.lane=lane
 x+=dz*lane*.78;z-=dx*lane*.78
 let X=x-t.at.x,Z=z-t.at.z,k=Math.min(1,dt*Math.max(1.86,pace*1.58)/(Math.hypot(X,Z)||1));x=t.at.x+X*k;z=t.at.z+Z*k
 if(t.dodge?.end>time.now){let u=t.at.x+t.dodge.x*dt*3.3,v=t.at.z+t.dodge.z*dt*3.3;if(Math.abs(h(u,v)-h(t.at.x,t.at.z))<.22){x=u;z=v;t.manner='dodge'}}
 for(let i=0;i<3;i++)for(let o of near(t,1.6,'locals')){if(o===t)continue;let u=x-o.at.x,v=z-o.at.z,r=Math.hypot(u,v),gap=o.motion?.limp?1.12:.79;if(r>=gap)continue;if(r<.001){u=dz;v=-dx;r=1}x=o.at.x+u*gap/r;z=o.at.z+v*gap/r}
 if(Math.hypot(x-t.at.x,z-t.at.z)<dt*.27)l.phase=old
 for(let p of near(t,1.55,'voyage')){if(p.voyage.seat||p.deck||Math.abs(t.at.y-p.at.y)>1.5)continue;let u=x-p.at.x,v=z-p.at.z,r=Math.hypot(u,v);if(r<.69&&r>.001){x=p.at.x+.69*u/r;z=p.at.z+.69*v/r}}
 t.at=[1,x,h(x,z)+t.size.y/2,z];let facing=Math.atan2(-l.u,-l.v)+(d>1?Math.PI:0),delta=facing-t.rotation.y;t.rotation.y+=Math.atan2(Math.sin(delta),Math.cos(delta))*Math.min(1,dt*9)}
