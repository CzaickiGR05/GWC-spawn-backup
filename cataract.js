export const schema='bool',local=true,bounds=100
export function mesh(m){for(let i=0;i<15;i++)for(let j=0;j<29;j++)for(let [x,y] of [[0,0],[0,1],[1,1],[1,1],[1,0],[0,0]]){let a=i+x-7,b=j+y;m.vertex(a,36-b*1.35+.48*Math.sin(a),-3+b*.62+Math.sin(b*.31)*2+Math.cos(a*4)*.42)}}
export const shader=`fn fragment(c:VertexOutput)->Lit{let p=c.at;let t=camera.time;let f=grained(vec2f(p.x*2.,p.y*.19+t*4.)).x;let a=mix(vec3f(.035,.47,.55),vec3f(.89,.97,1.),smoothstep(.24,.88,f)+.22*sin(p.y+t*9.));return Lit(a,p,c.normal,.23,0.,a*.29);}`
