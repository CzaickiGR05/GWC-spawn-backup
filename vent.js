export const schema='bool',local=true,bounds=440,pointerEvents='none',instances=52,vertexCount=6
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export const shader=`
struct VertexOutput { at:vec3f, ash:vec4f }
fn vertex(v:VertexInput,k:Thing,j:u32)->VertexOutput{
 let id=f32(j);let age=fract(camera.time/20.+id/52.);let a=id*2.4+age*4.;let uv=quad(v.vertexIndex%6u)*2.-1.;
 let center=toWorld(vec3f(0.),k)+vec3f(age*age*66.+sin(a)*(7.+12.*age),age*148.,cos(a)*(7.+13.*age));
 let radius=(14.+age*35.)*(1.+.2*sin(id*31.));
 return VertexOutput(center+radius*(uv.x*camera.right+uv.y*camera.up),vec4f(uv,age,id));
}
fn fragment(c:VertexOutput)->vec4f{
 let p=c.ash.xy;let a=c.ash.z;let u=p*1.85+vec2f(c.ash.w*7.,-a*3.);let n=grained(u).x*.65+grained(u*2.8).x*.25+grained(u*7.).x*.1;
 let alpha=(1.-smoothstep(.08,1.,length(p)+(.5-n)*.77))*smoothstep(0.,.052,a)*(1.-smoothstep(.24,1.,a))*.44;
 let col=mix(vec3f(.115,.103,.123),vec3f(.92,.83,.72),clamp(.15+.46*n+.24*p.y+.32*a,0.,1.))+vec3f(.72,.15,.015)*(1.-smoothstep(.0,.18,a));
 return vec4f(fogged(col,c.at),alpha);
}`
