export const schema='bool',local=true,vertexCount=6,instances=detail=>Math.max(180,Math.floor(670*Math.min(1,detail))),bounds=440,pointerEvents='none'
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f,light:f32}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let seed=hash(i,3457u);let t=camera.time;let box=vec3f(38.,14.,38.);
 let path=seed.xyz*box+vec3f(.18*t+.43*sin(.72*t+seed.z*26.),.25*t+.29*sin(.65*t+seed.w*19.),.71*cos(.41*t+seed.x*63.));
 let diff=(fract((path-camera.at)/box+.5)-.5)*box;
 let p=diff+camera.at;let d=length(diff);let blink=.57+.43*sin(seed.z*45.+t*2.6);
 let fade=smoothstep(.74,3.,d)*(1.-smoothstep(11.,18.9,d))*smoothstep(.24,1.,p.y)*(1.-smoothstep(10.,19.,p.y));
 let q=quad(v.vertexIndex)*2.-1.;let sz=(.009+.024*seed.y+.001*d)*fade;
 return VertexOutput(p+sz*(q.x*camera.right+q.y*camera.up),q,blink*fade);
}
fn fragment(c:VertexOutput)->vec4f{let a=length(c.uv);let t=c.light;if(a>.61*t+.11){discard;}return vec4f(vec3f(2.94,1.62,.215)*t*(1.4-a),1.);}
fn castShadow(c:VertexOutput)->bool{return false;}`
