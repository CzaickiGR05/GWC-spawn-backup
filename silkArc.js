// A taut bundle with a bright spine and two fine helically wrapped filaments.
export const schema={ivory:'bool',palm:'thing',black:'bool',from:'vec3f',to:'vec3f'}, local=true, bounds=120,vertexCount=6*32,pointerEvents='none'
export const shader=`struct VertexOutput{at:vec3f,thread:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 var c:VertexOutput;let i=v.vertexIndex%6u;let q=vec2f(select(0.,1.,i==1u||i==2u||i==4u),select(-.5,.5,i==2u||i>=4u));let f=(f32(v.vertexIndex/6u)+q.x)/32.;var a=silkArc_from(k);let hand=silkArc_palm(k);if(silkArc_black(k)>0.&&has(hand)){a=toWorld(vec3f(0.,-.425,0.),hand);}let b=silkArc_to(k);let p=mix(a,b,f);let d=distance(camera.at,p);let n=normalize(cross(camera.at-p,b-a));c.at=p+n*q.y*max(.048,d*3.7/camera.resolution.y);if(silkArc_black(k)>0.){c.at+=n*(.089*q.y+.056*sin(f*40.+camera.time*14.)*sin(f*3.14));}c.thread=vec2f(q.y*2.,f*distance(a,b));return c;}
fn castShadow(c:VertexOutput)->bool{return false;}
fn fragment(c:VertexOutput)->vec4f{let x=abs(c.thread.x);if(silkArc_ivory(c.thing)>0.){return vec4f(vec3f(1.,.95,.82)*(1.-.38*x*x),1.);}if(silkArc_black(c.thing)>0.){return vec4f(vec3f(.004,.006,.013)+vec3f(.14,.19,.25)*pow(max(0.,1.-abs(c.thread.x-.45)),12.),1.);}let w=abs(sin(c.thread.y*8.));let l=1.-smoothstep(.26,.78,x);return vec4f(vec3f(.18,.26,.35)+vec3f(.95,1.,1.1)*max(l,.68*(1.-smoothstep(.08,.29,abs(x-w*.87)))),1.);}`
