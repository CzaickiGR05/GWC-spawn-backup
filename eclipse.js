export const schema='bool',local=true,pointerEvents='none',pipeline={blend:'alpha',depthWriteEnabled:false}
export function mesh(m){for(let k=0;k<36;k++){m.vertex(0,0,0);for(let n of [k,k+1])m.vertex(Math.sin(n*.05-.9)*10,0,-Math.cos(n*.05-.9)*10)}}
export const shader=`fn fragment(c:VertexOutput)->vec4f{let p=c.at;let d=length(p-vec3f(at_x(c.thing),at_y(c.thing),at_z(c.thing)));return vec4f(.009,.003,.006,.91*(1.-smoothstep(6.,10.,d))*(.89+.11*sin(d*7.+camera.time*18.)));}`
