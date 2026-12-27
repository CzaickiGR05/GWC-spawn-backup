export const local=true,schema='u8',vertexCount=6,instances=d=>Math.max(26,Math.floor(Math.min(1,d*d)*120)),bounds=50,pointerEvents='none',pipeline={depthWriteEnabled:false,blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}}}
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f,dye:vec4f}
fn vertex(v:VertexInput,k:Thing,j:u32)->VertexOutput{
let uv=quad(v.vertexIndex)*2.-1.;let n=hash(j,179u);let a=6.283*n.x;let axis=vec2f(cos(a),sin(a));let kind=fuseTrail(k);let age=clamp(size_y(k),0.,1.);var t=fract(n.z+camera.time*.94);var r=.061+t*.31;var dye=vec4f(1.4,1.58,1.63,.13*(1.-t));var off=vec3f(axis.x*t*.54+t*t*.55,t*1.36,axis.y*t*.38+t*size_z(k));
if(kind==0.&&n.y<.47){t=fract(n.w+camera.time*3.4);r=.013+.03*(1.-t);dye=vec4f(8.,.28+4.*n.z,.015,1.-t*t);off=vec3f(axis.x*t*.27,t*(1.-t)*1.58,axis.y*t*.27);}
if(kind==1.){let u=axis*age*(2.+6.*n.y);off=vec3f(u.x,age*(42.*n.w-41.*age),u.y);r=.17+1.1*n.z;dye=vec4f(.95,1.44,1.63,.91*(1.-age));}
if(kind==2.){r=.11+t*.16;off=vec3f(axis.x*t*2.,-t*t*6.,axis.y*t*2.);dye=vec4f(.3,1.36,1.8,.74*(1.-t));}
if(kind>=3.){r=.14+.71*t;off=vec3f(axis.x*t*size_x(k),n.w*t*2.,axis.y*t*size_x(k));dye=vec4f(select(vec3f(.31,1.5,.035),vec3f(.67,.26,1.),kind==4.),.5*(1.-t));}
return VertexOutput(toWorld(vec3f(0.),k)+rotate(off,k)+r*(camera.right*uv.x+camera.up*uv.y),uv,dye);}
fn fragment(c:VertexOutput)->vec4f{return vec4f(c.dye.rgb,c.dye.a*(1.-smoothstep(.04,1.,dot(c.uv,c.uv))));}`
