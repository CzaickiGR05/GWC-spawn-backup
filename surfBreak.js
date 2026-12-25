import {coast,isle,height} from './metro'
export const schema='bool',local=true,bounds=3400
export function mesh(m){for(let ring of [isle,coast])for(let i=0;i<ring.length;i++){let [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length],n=Math.ceil(Math.hypot(x-u,z-v)/3);function point(t){let X=x+(u-x)*t/n,Z=z+(v-z)*t/n,angle=Math.atan2(v-z,u-x),a=Math.sin(angle),b=-Math.cos(angle),l=-24,h=28;for(let j=0;j<7;j++){let d=(l+h)*.5;if(height(X+a*d,Z+b*d)>0)l=d;else h=d}return d=>[X+a*(h+d),.15,Z+b*(h+d)]}let p=point(0);for(let j=1;j<=n;j++){let q=point(j);for(let [r,w] of [[2,.48],[5,.19]])for(let k of [p(r),q(r),p(r+w),p(r+w),q(r),q(r+w)])m.vertex(...k);p=q}}}
export const shader=`fn vertex(v:VertexInput,k:Thing)->VertexOutput{let p=v.at;let w=sin(camera.time*1.22+p.x*.25+p.z*.33);return VertexOutput(toWorld(p+vec3f(.37*w,.11*w,.41*w),k));}
fn keep(c:VertexOutput)->bool{return grained(c.at.xz*.17+camera.time*.065).x>.39;}
fn fragment(c:VertexOutput)->Lit{return Lit(vec3f(.66,.88,.87),c.at,vec3f(0.,1.,0.),.24,0.,vec3f(.12));}`
