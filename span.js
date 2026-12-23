import {loop} from './geography'
import {column} from './land/ground'
export const schema={points:'vec3f[13]'},local=true,bounds=140,vertexCount=12*6,pointerEvents='none'
export const shader=`fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 var c:VertexOutput;let i=v.vertexIndex/6u;let q=quad(v.vertexIndex);let a=span_points(k,i);let b=span_points(k,i+1u);let p=mix(a,b,q.x+.5);let n=normalize(cross(camera.at-p,b-a));c.at=p+n*q.y*clamp(distance(camera.at,p)*.0012,.025,.066);return c;}
 fn fragment(c:VertexOutput)->vec4f{return vec4f(.023,.022,.019,1.);}`
let built=false
function connect(a,b){let town=a.cape===10
 function end(t,i){let u=t.rotation.y,w=i*(town?.8:1);return [t.at.x+w*Math.cos(u),t.at.y+(town?8.72:i===0?6.72:7.65),t.at.z-w*Math.sin(u)]}
 for(let i of [-1,0,1]){let A=end(a,i),B=end(b,i),L=Math.hypot(...A.map((v,j)=>v-B[j])),p=Array.from({length:13},(_,j)=>A.map((v,k)=>v+(B[k]-v)*j/12-(k===1?L*.033*Math.sin(j*Math.PI/12):0)))
 let t=spawn({harbor:true,passable:true,span:{points:p},at:[1,...p[6]]});t.lineSim={a,b,p,old:p.map(q=>q.slice()),len:L*1.003/12,phase:A[0]+i*.33}
 }}
function lineUp(list,town){if(!town){let k=0;for(let t of list){let best=1e9;for(let j=1;j<loop.length;j++){let [x,z]=loop[j-1],dx=loop[j][0]-x,dz=loop[j][1]-z,r=t.at.x-x,s=t.at.z-z,f=Math.max(0,Math.min(1,(r*dx+s*dz)/(dx*dx+dz*dz))),d=Math.hypot(r-f*dx,s-f*dz);if(d<best){best=d;t.orderRoad=j+f}}}}list.sort((a,b)=>town?a.at.x-b.at.x:a.orderRoad-b.orderRoad)
 for(let j=0;j<list.length;j++){let p=list[j-1]||list[j],n=list[j+1]||list[j];list[j].rotation.y=Math.atan2(n.at.x-p.at.x,n.at.z-p.at.z)}
 for(let j=1;j<list.length;j++){let a=list[j-1],b=list[j];if(Math.hypot(a.at.x-b.at.x,a.at.z-b.at.z)<69)connect(a,b)}}
export function step(dt){if(!built){let posts=[...having('cape')].filter(t=>t.cape===28&&!t.fallen);if(posts.length<2)return;lineUp(posts,false);lineUp([...having('cape')].filter(t=>t.cape===10&&!t.fallen),true);built=true}
 let count=0;for(let t of having('span')){let points=t.span?.points;if(!points)continue;count++;let l=t.lineSim;if(!l)continue;let {a,b,p,old,len,phase}=l,lo=a.at&&!a.broken?1:0,hi=b.at&&!b.broken?11:12
 if(!lo||hi===12){if(!l.drop){l.drop=true;t.ends=time.now+7;l.floor=p.map(q=>column(q[0],q[2],1)+.08)}}else if(Math.hypot(t.at.x-mainCamera.at.x,t.at.z-mainCamera.at.z)>70)continue
 let h=Math.min(.024,dt);if(h<=0)continue
 for(let j=lo;j<=hi;j++){let q=p[j],w=old[j],wind=Math.sin(time.now*2+phase+j*.16);for(let k=0;k<3;k++){let v=q[k];q[k]+=(v-w[k])*Math.exp(-h*2.3)+h*h*(k===1?-9.81:wind*(k===0?1.1:1.75));w[k]=v}}
 for(let n=0;n<6;n++)for(let i=0;i<12;i++){let q=p[i],r=p[i+1],d=Math.hypot(r[0]-q[0],r[1]-q[1],r[2]-q[2]),u=(1-len/Math.max(.001,d))*(i<lo||i>=hi?1:.5);for(let k=0;k<3;k++){let v=(r[k]-q[k])*u;if(i>=lo)q[k]+=v;if(i<hi)r[k]-=v}}
 for(let j=lo;j<=hi;j++){if(l.drop)p[j][1]=Math.max(l.floor[j],p[j][1]);points[j]=p[j]}
 }if(!count)built=false}
