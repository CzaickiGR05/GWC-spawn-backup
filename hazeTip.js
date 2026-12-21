export const local=true,schema={seed:'f32'},vertexCount=6,pointerEvents='none',bounds=1.4
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export function step(k,dt){let t=1.13-(k.ends-time.now),f=k.hazeTip.seed;k.at.x+=dt*(.084+.052*Math.sin(f*4+t*3));k.at.z+=dt*(.032+.044*Math.cos(f*3.1+t*4));k.at.y+=dt*(.34+.042*Math.cos(f*4));k.size=[t,t,t]}
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f,age:f32}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{let q=quad(v.vertexIndex);let t=size_y(k);return VertexOutput(toWorld(vec3f(0.),k)+(camera.right*q.x+camera.up*q.y)*(.054+.143*t),2.*q,t);}
fn fragment(c:VertexOutput)->vec4f{let t=c.age;return vec4f(.84,.89,.96,.116*exp(-3.9*dot(c.uv,c.uv))*smoothstep(.0,.09,t)*pow(max(0.,1.-t/1.13),2.1));}`
