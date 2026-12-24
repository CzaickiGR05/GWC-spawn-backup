export const schema='vec4f',local=true,pointerEvents='none',vertexCount=6
const size=[1728,972]
export const textures={atlasInk:{size,format:'rgba16float'},atlasDepth:{size,format:'depth32float'}}
export const passes=[{label:'Terrain survey',target:['atlasInk','atlasDepth'],shader:'fragment',camera:(v,o)=>{o.at=[14,0,0,100];o.rotation=[0,0,0];o.fov=2*Math.atan(.005)},times:()=>{for(let t of having('topoScreen'))return 1;return 0}}]
export const shader=`fn overlay(c:VertexOutput)->vec4f{let r=topoScreen(c.thing);let uv=(c.uv-r.xy)/r.zw;let bg=vec3f(.023,.055,.098)+vec3f(.04,.10,.15)*exp(-dot(uv-.5,uv-.5)*6.);let ink=atlasInk(uv);return vec4f(select(bg,displayColor(ink.rgb),all(uv>=vec2f(0.))&&all(uv<=vec2f(1.))&&atlasDepth(uv)>0.&&atlasDepth(uv)<1.&&ink.a<.88),1.);}`
