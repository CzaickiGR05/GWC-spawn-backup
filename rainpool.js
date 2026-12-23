export const schema='bool',local=true
export function mesh(m){for(let i=0;i<64;i++){function edge(j){let a=j*Math.PI/32,r=.93+.061*Math.sin(5*a)+.083*Math.cos(7*a)+.032*Math.sin(15*a);m.vertex(3.6*r*Math.cos(a),0,1.85*r*Math.sin(a))}m.vertex(0,0,0);edge(i+1);edge(i)}}
export const shader=`fn fragment(c:VertexOutput)->Lit{let p=c.at.xz;let d=distance(p,vec2f(608.,104.));let ring=sin(d*26.-camera.time*6.)*.017;let n=normalize(vec3f(ring,1.,.016*sin(p.x*11.+camera.time)));return Lit(vec3f(.047,.063,.073),c.at,n,.077,.27,vec3f(0.));}`
