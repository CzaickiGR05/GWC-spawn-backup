export const schema='u8',local=true,pointerEvents='none'
export const pipeline={depthWriteEnabled:false,blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}}}
export function mesh(m){for(let i=0;i<72;i++){let a=i*Math.PI/36,b=(i+.84)*Math.PI/36;for(let [t,r] of [[a,1],[a,.94],[b,1],[b,1],[b,.94],[a,.94]])m.vertex(Math.cos(t)*r,0,Math.sin(t)*r)}}
export const shader=`fn fragment(c:VertexOutput)->vec4f{return vec4f(tint(c.thing)*1.85,clamp(size_y(c.thing),0.,1.));}`
export function step(t,dt){let a=Math.min(1,Math.max(0,(t.ends-time.now)/(t.strikeRing?.36:.13)));t.radius??=t.size.x;t.size.x=t.size.z=t.radius*(1-.65*a*a);t.size.y=a*.79}
