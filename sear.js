export const schema='f32',local=true,pointerEvents='none'
export const attributes={burnUV:'float32x2'}
export function mesh(m){function edge(i){let a=i*Math.PI/24,r=.44+.031*Math.sin(11*a)+.022*Math.cos(19*a);m.vertex(r*Math.cos(a),r*Math.sin(a),0,Math.cos(a),Math.sin(a))}for(let i=0;i<48;i++){m.vertex(0,0,0,0,0);edge(i);edge(i+1)}}
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.burnUV);}
fn fragment(c:VertexOutput)->vec4f{let d=length(c.uv);let heat=sear(c.thing);let ember=exp(-abs(d-.69)*13.)*(.65+.35*cos(c.uv.x*45.+c.uv.y*20.));return vec4f(fogged(vec3f(.014+.055*d*d)+vec3f(6.,.82,.045)*ember*min(1.,heat),c.at),1.);}`
export function step(t,dt){if(t.sear>0)t.sear=Math.max(0,t.sear-dt*.29)}
