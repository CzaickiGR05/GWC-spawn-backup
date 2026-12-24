export const schema='bool',local=true,vertexCount=6,pointerEvents='none'
const size=[1248,832]
export const textures={vuPicture:{size,format:'rgba16float'},vuDepth:{size,format:'depth32float'}}
export const passes=[{label:'Fleet turntable',shader:'fragment',target:['vuPicture','vuDepth'],camera:(view,out)=>{out.at=[5,0,100,50];out.rotation=[0,0,0];out.fov=.31},times:()=>{for(let b of having('vuWindow'))return 1;return 0}}]
export const shader=`fn overlay(c:VertexOutput)->vec4f{let col=vuPicture(c.uv);return vec4f(displayColor(col.rgb),select(.86,1.,col.a>.96));}`
