export const schema='u8',local=true,pipeline={blend:true,depthWriteEnabled:false}
export function mesh(m,l,t){let front=t.coupeGlass===53;function P(i,v){let x=i/10-1;return [x*(.904-.115*v),.64*v,.04+v*(front?.26:-.39)-.068*(1-x*x)*(1-v)]}for(let i=0;i<20;i++){let a=P(i,0),b=P(i+1,0),c=P(i+1,1),d=P(i,1);for(let p of [a,b,c,a,c,d])m.vertex(...p)}}
export const shader=`fn fragment(c:VertexOutput)->vec4f{return vec4f(.15,.28,.38,.21+.35*pow(1.-abs(dot(normalize(camera.at-c.at),c.normal)),3.));}`
