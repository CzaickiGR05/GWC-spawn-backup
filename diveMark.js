export const schema='bool',local=true,pointerEvents='none'
export function mesh(m){let half=[[0,-.47],[.075,-.62],[.104,-.31],[.24,-.34],[.39,-.53],[.62,-.43],[.82,-.22],[1,.09],[.81,.012],[.69,.028],[.59,.12],[.54,.29],[.4,.21],[.26,.23],[.14,.34],[0,.68]],p=half.concat(half.slice(1,-1).reverse().map(([x,z])=>[-x,z]));for(let i=0;i<p.length;i++){let [x,z]=p[i],[u,v]=p[(i+1)%p.length],d=Math.hypot(x-u,z-v),a=(v-z)*.016/d,b=(x-u)*.016/d;for(let [X,Z,h] of [[x,z,1],[x,z,-1],[u,v,1],[u,v,1],[x,z,-1],[u,v,-1]])m.vertex(X+a*h,0,Z+b*h)}}
export const pipeline={depthWriteEnabled:false,blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}}}
export const shader=`fn fragment(c:VertexOutput)->vec4f{return vec4f(2.6,1.43,.28,clamp(size_y(c.thing),0.,1.));}`
export function step(t,dt){let left=t.ends-time.now;t.size.y=Math.min(1,left*2);t.size.x=t.size.z=3.35-.48*Math.pow(Math.max(0,(left-.95)*4),2)}
