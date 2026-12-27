export const schema='bool',local=true,pointerEvents='none',pipeline={blend:'alpha',depthWriteEnabled:false}
export function mesh(m){let p=(a,b,x)=>m.vertex(x+.46*Math.sin(a)*Math.cos(b),.76+.49*Math.sin(b),-.58-.55*Math.cos(a)*Math.cos(b));for(let x of [-.54,.54])for(let i=-10;i<10;i++)for(let j=0;j<8;j++){let a=i*.155,b=j*.175;p(a,b,x);p(a+.155,b,x);p(a,b+.175,x);p(a+.155,b,x);p(a+.155,b+.175,x);p(a,b+.175,x)}}
export const shader=`fn fragment(c:VertexOutput)->vec4f{return vec4f(.54,.85,1.,.18+.56*pow(1.-abs(dot(normalize(camera.at-c.at),c.normal)),3.));}`
