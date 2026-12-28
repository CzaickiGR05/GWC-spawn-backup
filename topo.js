import {roads as highways,bridgeAt} from './atlas007'
import {streets,loop,runway} from "./metro"
import {skyline} from './mapBlocks'
import {roads as laRoads} from './magnolia'
import {regions,sample} from './relief'
import {routes as oxLanes} from './sierra'
import {routes} from './lanes'
import {lines} from './cunningham'
import {roads,paths} from './geography'
import {path} from './overworld'
import {avenues} from './land/ground'
export const schema='u8',local=true,bounds=400,pointerEvents='none',attributes={road:'float32'}
export function mesh(m,l,t){let s=t.topo,[X,Z,L]=regions[s],N=s===15?224:180,prev=[],rows=[]
 skyline(s,(x,z,w,d,h,roof=false,angle=0,base=0)=>{
 const y=sample(s,x,z),scale=1.55/L,c=Math.cos(angle),sn=Math.sin(angle)
 function point(u,v,j){return [(x-X+u*c+v*sn)/L,y+j*scale,(z-Z+v*c-u*sn)/L]}
 function face(a,b,c,k,tone){for(let pt of k?[a,b,c,a,c,k]:[a,b,c])m.vertex(...pt,tone)}
 const ring=j=>[point(-w/2,-d/2,j),point(w/2,-d/2,j),point(w/2,d/2,j),point(-w/2,d/2,j)]
 let low=ring(base-.4),top=ring(h+base)
 for(let i=0;i<4;i++){let k=(i+1)%4;face(low[i],low[k],top[k],top[i],2+i%2)}
 if(!roof)face(...top,4);else{let H=h+base+Math.min(w,d)*.38,a=point(-w/2,0,H),b=point(w/2,0,H);face(top[0],top[1],b,a,4);face(top[2],top[3],a,b,5);face(top[1],top[2],b,null,2);face(top[3],top[0],a,null,2)}
 })
 function emit(p){m.vertex(...p)}
 let cut=s===15?41:0;for(let j=cut;j<=N-cut;j++){let row=[];for(let i=0;i<=N;i++){let a=i/N-.5,b=j/N-.5,x=X+L*a,z=Z+L*b,h=sample(s,x,z),r=s===10&&path(x,z)||s===7&&x>-3500&&x<-2220&&Math.abs(z)<600&&avenues(x+3000,z)<14;let p=[a,h,b,r&&h>0?.78:0];row.push(p);if(i&&j>cut){let u=prev[i-1],v=prev[i],w=row[i-1];emit(u);emit(w);emit(v);emit(v);emit(w);emit(p)}}prev=row;if(s===15||s===22)rows[j]=row}
 // Interpolate the actual two terrain faces under each edge of the ribbon.
 // Keeps the alpine switchbacks visible even on steep, coarsely sampled slopes.
 if(s===15||s===22){
  function ribbon(x,z,span){let a=x/L,b=z/L,u=(a+.5)*N,v=(b+.5)*N,i=Math.floor(u),j=Math.floor(v);u-=i;v-=j
   let h0=rows[j][i][1],h1=rows[j][i+1][1],h2=rows[j+1][i][1],h3=rows[j+1][i+1][1]
   let h=u+v<1?h0*(1-u-v)+h1*u+h2*v:h3*(u+v-1)+h1*(1-v)+h2*(1-u)
   return [a,Math.max(h,span?(bridgeAt(x,z)||0)*2/L:0)+.0018,b,span?6:1]
  }
  let course=s===22?oxLanes.map(e=>e[1]):highways;course.forEach((path,id)=>{let left,right,span=s===15&&id>=1&&id<=3
   for(let i=1;i<path.length;i++){let [x,z]=path[i-1],dx=path[i][0]-x,dz=path[i][1]-z,d=Math.hypot(dx,dz);if(!d)continue
    let n=Math.ceil(d/11),w=(s===22?(id<3?5.8:3.4):span?12:8)/d
    for(let j=left?1:0;j<=n;j++){let a=x+j*dx/n,b=z+j*dz/n,l=ribbon(a+dz*w,b-dx*w,span),r=ribbon(a-dz*w,b+dx*w,span)
     if(left){emit(left);emit(right);emit(r);emit(left);emit(r);emit(l)}left=l;right=r}
   }
  });return
 }
 let ways=s===14?[...streets,runway,loop]:s===13?laRoads:s===11?routes:s===1?[...roads,...paths]:s===9?lines.map(([x,z,u,v])=>[[x,z],[x+u,z+v]]):[]
 for(let way of ways)for(let i=1;i<way.length;i++){let [x,z]=way[i-1],u=way[i][0]-x,v=way[i][1]-z,d=Math.hypot(u,v);if(!d)continue;let w=(s===14?(way===loop?.0017:.0025):s===11?.0019:.0014)/d,n=Math.ceil(d/L*200);function p(j,k){let a=x+u*j/n,b=z+v*j/n;return [(a-X)/L+k*v*w,sample(s,a,b)+(way===loop?.003:.0016),(b-Z)/L-k*u*w,way===loop?6:1]}
 for(let j=0;j<n;j++){emit(p(j,-1));emit(p(j,1));emit(p(j+1,1));emit(p(j,-1));emit(p(j+1,1));emit(p(j+1,-1))}}
}
export const shader=`struct VertexOutput{at:vec3f,q:vec3f,lane:f32}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 var o:VertexOutput;let a=rotation_y(k);let b=rotation_x(k);let f=cos(a)*v.at.z-sin(a)*v.at.x;let q=vec3f(cos(a)*v.at.x+sin(a)*v.at.z,cos(b)*v.at.y-sin(b)*f,sin(b)*v.at.y+cos(b)*f);let z=q.z*size_z(k);let xy=q.xy*vec2f(size_x(k),size_y(k))+vec2f(at_x(k),at_y(k));o.at=vec3f(xy*(1.-z*.01),z);o.q=v.at;o.lane=v.road;return o;}
fn cartographic(c:VertexOutput)->vec4f{
 let h=c.q.y;let slope=normalize(cross(dpdx(c.q),dpdy(c.q)));let sun=abs(dot(slope,normalize(vec3f(-.6,.75,.35))));let g=abs(fract(c.q.xz*20.+.5)-.5)/max(fwidth(c.q.xz*20.),vec2f(.00001));let grid=1.-smoothstep(.25,1.1,min(g.x,g.y));
 let contour=1.-smoothstep(.1,1.,abs(fract(h*110.+.5)-.5)/max(fwidth(h)*110.,.001));
 var tintMap=mix(vec3f(.034,.21,.31),vec3f(.29,.78,.86),min(1.,h*9.))*(.35+.8*sun)+.08*contour;
 if(h<.000001){tintMap=vec3f(.005,.029,.067);}else if(h<fwidth(h)*1.4){tintMap=vec3f(.14,.7,.77);}
 if(c.lane>5.5){return vec4f(1.,.52,.09,1.);}if(c.lane>1.5){var col=select(vec3f(.039,.22,.34),vec3f(.094,.4,.52),c.lane>2.5);if(c.lane>3.5){col=select(vec3f(.56,.94,1.),vec3f(.27,.68,.83),c.lane>4.5);}return vec4f(col,1.);}
 return vec4f(mix(tintMap+vec3f(.01,.032,.042)*grid,vec3f(.73,.88,.86),c.lane),1.);}`
