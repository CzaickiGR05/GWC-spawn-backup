export const schema='bool',local=true,vertexCount=6,instances=2500,pointerEvents='none'
export const shader=`struct VertexOutput{at:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{let n=hash(i,827u);let t=camera.time;let r=fract(n.xyz+vec3f(t*.08,-t*.98,0.));let a=camera.at+(r-.5)*vec3f(26.,17.,26.);return VertexOutput(a+camera.right*v.at.x*.009+vec3f(-.05,.35,0.)*v.at.y);}
fn fragment(c:VertexOutput)->vec4f{return vec4f(.16,.24,.32,1.);}`
