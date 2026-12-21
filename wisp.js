export const schema='u16',local=true,vertexCount=192,bounds=4,pointerEvents='none'
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let i=u32(wisp(k)-1.);let a=boneTurn(k,i);let off=vec3f(-.023,-.022,-.144);
 let p=boneAt(k,i)+rotate(off+2.*cross(a.xyz,cross(a.xyz,off)+a.w*off),k);
 let q=quad(v.vertexIndex%6u);let t=(f32(v.vertexIndex/6u)+q.y+.5)/32.;let f=camera.time*3.2-10.*t;
 let shift=vec3f(.006+.002*sin(f),.049,.003*cos(f*1.4))*t;
 return VertexOutput(p+shift+camera.right*q.x*(.014+.026*t),vec2f(q.x*2.,t));}
fn fragment(c:VertexOutput)->vec4f{let t=c.uv.y;let u=c.uv.x;return vec4f(.84,.89,.93,.21*exp(-4.*u*u)*(1.-t)*(.8+.2*sin(camera.time*4.-14.*t)));}`
