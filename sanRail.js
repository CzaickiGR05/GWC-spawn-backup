export {pipeline} from './dbGlass'
export const schema='u8',local=true,pointerEvents='none'
export const attributes={uv2:'float32x2'}
export function mesh(m,l,o){let flag=o.sanRail===1;function P(u,v){let x=u*2-1,y=v*2-1,a=u*6.283;return flag?[x*1.8,.62-.58*x*x-.22*y*y+.04*Math.sin(x*26),y*.84]:[.057*Math.sin(a),.057*Math.cos(a),-v*1.45]}
for(let i=0;i<60;i++)for(let j=0;j<16;j++)for(let n of [0,1,3,0,3,2]){let u=(i+n%2)/60,v=(j+(n>>1))/16;m.vertex(...P(u,v),u,v)}}
export const shader=`struct VertexOutput{at:vec3f,q:vec2f}fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.uv2);}fn fragment(c:VertexOutput)->vec4f{let q=c.q;if(sanRail(c.thing)==1.){let p=abs(q-.5);let d=abs(p.x-p.y);let b=min(p.x*2.,p.y);var col=select(vec3f(.014,.046,.32),vec3f(1.),d<.1||b<.17);col=select(col,vec3f(.86,.01,.03),d<.041||b<.1);return vec4f(col,.84);}let f=pow(abs(cos(q.x*18.85)),32.);return vec4f(.5+f,.81+f,1.,select(.15+.65*f,.98,q.y<.012||q.y>.987));}`
