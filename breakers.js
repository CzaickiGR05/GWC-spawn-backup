export const schema='bool',bounds=170,vertexCount=6,instances=1300,pointerEvents='none'
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export const shader=`struct VertexOutput{at:vec3f,q:vec2f,a:f32}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let rnd=hash(i,92u);let x=114.*rnd.x-62.;let t=fract(camera.time*.253+x*.013+.16*sin(x*.27)+rnd.y*.24);let z=7.-.0016*x*x+2.*sin(x*.4)+1.8*cos(x*.23);let h=(3.+rnd.z*14.)*t*(1.-t);let p=vec3f(x+2.*t,h-.99,z+t*(rnd.w*10.-3.));let q=quad(v.vertexIndex);let r=(.32+1.62*rnd.w)*(.64+t);
 return VertexOutput(toWorld(p,k)+(camera.up*q.y+camera.right*q.x)*r,q*2.,(1.-t)*.85);}
fn fragment(c:VertexOutput)->vec4f{return vec4f(.84,1.,1.,c.a*(1.-smoothstep(.02,.79,length(c.q*1.6))));}`
