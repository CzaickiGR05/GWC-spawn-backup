import {ENABLE_GANNOIDS_ECONOMY,add} from './catalog'
export const schema='u32'
export const local=true
export function drop(at,amount){if(ENABLE_GANNOIDS_ECONOMY)spawn({gannoid:amount,at,size:[.38,.38,.38],rotation:[0,0,0],passable:true,ends:time.now+40})}
export function step(t,dt){if(!ENABLE_GANNOIDS_ECONOMY){destroy(t);return}t.rotation.y+=dt*2;for(let p of near(t,1.8,'voyage','player'))if(p.player===me&&add(p,t.gannoid))destroy(t)}
export function mesh(m){for(let i=0;i<20;i++)for(let j=0;j<12;j++)for(let [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let a=(i+u)*Math.PI/10,b=(j+v-6)*Math.PI/12;m.vertex(.5*Math.cos(a)*Math.cos(b),.5*Math.sin(b),.5*Math.sin(a)*Math.cos(b))}}
export const shader=`fn fragment(c:VertexOutput)->vec4f{return vec4f(vec3f(2.,1.1,.11)*(.4+abs(c.normal.x)),1.);}`