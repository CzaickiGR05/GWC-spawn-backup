export const schema='u8',local=true,pointerEvents='none',bounds=55,vertexCount=6,instances=d=>Math.max(58,Math.round(248*Math.min(1,d*d)))
export const pipeline={depthWriteEnabled:false,blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}}}
export const shader=`struct VertexOutput {at:vec3f,uv:vec2f,dye:vec4f}
fn vertex(v:VertexInput,k:Thing,j:u32)->VertexOutput{
 let uv=quad(v.vertexIndex)*2.-1.;let n=hash(j,73u);let a=6.283*n.x;let axis=vec2f(cos(a),sin(a));let kind=spritz66(k);let age=clamp(size_y(k)-.001,0.,1.);var t=fract(n.z+camera.time*.75);var r=.064;var dye=vec4f(.83,1.43,1.62,.73);var off=vec3f(axis.x*t,t*1.3,axis.y*t);
 if(kind==0.||kind==1.){t=age;let b=select(1.,2.3,kind==1.);let u=axis*(.5+t*(1.+6.*n.y))*b;off=vec3f(u.x,(15.*n.w*t-11.*t*t)*b,u.y);r=b*(.11+.53*n.z);if(kind==1.&&n.z>.55){dye=vec4f(5.,.15+n.w*n.w*2.,.009,1.);}dye.a*=1.-t;}
 if(kind==2.){let q=axis*(1.4+t*3.3+n.y*.82);off=vec3f(q.x,t*(8.+5.*n.w),q.y);r=.5+n.w*.68;dye.a=.36*(1.-t);}
 if(kind==3.){let u=axis*size_x(k);off=vec3f(u.x,.08+n.z*.13,u.y);r=.11+.08*n.z;dye=vec4f(3.5,.05+1.65*step(.54,n.w),.006,.97);}
 if(kind==4.){let u=axis*t*.28;off=rotate(vec3f(u.x,u.y,-1.88*t),k);r=.048+.08*t;dye.a=.84*(1.-t);}
 if(kind==5.){let q=(n.x-.5)*6.;off=vec3f(q,n.w*7.+age*3.,(n.z-.5)*27.);r=.26;dye=vec4f(.08,3.,5.,1.-age);}
 if(kind==6.){let u=axis*(1.7+n.y*2.4+fract(camera.time*.6+n.w)*1.4);off=vec3f(u.x,.05+n.z*.32,u.y);r=.26;dye.a=.32;}
 return VertexOutput(vec3f(at_x(k),at_y(k),at_z(k))+off+r*(camera.right*uv.x+camera.up*uv.y),uv,dye);}
fn fragment(c:VertexOutput)->vec4f{return vec4f(c.dye.rgb,c.dye.a*(1.-smoothstep(.28,1.,dot(c.uv,c.uv))));}`
