export const schema='bool',local=true,pointerEvents='none'
export function mesh(m){for(let i=0;i<20;i++){function v(n,z){m.vertex(Math.sin(n*Math.PI/10)*.45,Math.cos(n*Math.PI/10)*.45,z)}v(i,-.5);v(i,.5);v(i+1,.5);v(i+1,.5);v(i+1,-.5);v(i,-.5)}}
export const shader=`fn fragment(c:VertexOutput)->vec4f{let q=abs(dot(c.normal,normalize(camera.at-c.at)));return vec4f(mix(vec3f(.07,.85,4.),vec3f(4.,7.,9.),smoothstep(.01,.27,q)),1.);}`
