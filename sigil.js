export const schema='u8',local=true,bounds=120
export const pipeline={blend:{color:{srcFactor:'one',dstFactor:'one'},alpha:{srcFactor:'zero',dstFactor:'one'}},depthWriteEnabled:false}
export const attributes={uv:'float32x2'}
export function mesh(m,l,t){let s=t.sigil,n=s===2?32:1;for(let i=0;i<40;i++)for(let j=0;j<n;j++)for(let [x,y] of [[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){let u=(i+x)/40,v=(j+y)/n,a=u*6.283185,b=v*3.14159,r=s===2?Math.sin(b):s===1?.5:.83+.17*v;m.vertex(Math.cos(a)*r,s===2?Math.cos(b):s===1?v-.5:0,Math.sin(a)*r,u,v)}}
export const shader=`struct VertexOutput {at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.uv);}
fn fragment(c:VertexOutput)->vec4f{let q=c.uv*vec2f(22.,10.392);let g=vec2f(1.,1.732);let a=q-g*round(q/g);let b=q-g*round(q/g-.5);let d=abs(select(a,b,dot(a,a)>dot(b,b)));let f=max(d.x,dot(d,vec2f(.5,.866)));let h=sigil(c.thing);let k=select(select(.6,1.6,h==1.),.018+.21*smoothstep(.46,.5,f)+.18*pow(1.-abs(dot(normalize(camera.at-c.at),c.normal)),4.),h==2.);return vec4f(vec3f(.09,1.,.43)*k,1.);}`
