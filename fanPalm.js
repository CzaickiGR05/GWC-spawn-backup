import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,shader=material({},{},0,{vertex:`
let p=c.at-toWorld(vec3f(0.),k);let r=length(p.xz);let t=camera.time;let phase=at_x(k)*.12+at_z(k)*.07;
let gust=.64*sin(t*1.23+phase)+.36*sin(t*1.97+phase*.5);
let stem=smoothstep(2.,12.,p.y);let tip=smoothstep(.38,2.68,r)*smoothstep(6.,9.,p.y);
let ripple=sin(2.7*t+phase+p.x*2.+p.z*1.8);
c.at+=vec3f(.073,.0,.034)*gust*stem+tip*vec3f(.155*gust,.12*gust+.067*ripple,.062*ripple);
`})
export function mesh(m,l,t){build(m,g=>{
 let n=t.fanPalm,H=10.7+n*.82,lean=(n-2)*.135,point=y=>[lean*(y/H)**2,y,.08*Math.sin(y*.46)]
 g.color('#78604b');g.tube([point(0),point(.59),point(4),point(H-2),point(H)],[.39,.26,.2,.17,.29],12)
 for(let i=0;i<H-.52;i+=.215){g.color(Math.floor(i/.215)%3?'#9e8b70':'#655348');let r=.179+.058*(1-i/H)+.12*Math.max(0,1-i/.65);g.cylinder(point(i),point(i+.06),r+.018,r,10)}
 g.translate(lean,H,0)
 for(let j=0;j<46;j++){
 let f=j/45,a=1.28-2.78*f,dead=j>34,L=dead?.61:1.06+.28*Math.sin(7*j),R=dead?1.17:1.46+.17*Math.cos(j*1.3),w=dead?.58:.93
 g.save();g.rotate(.16*Math.cos(j),j*2.4+n,a)
 g.color(dead?'#846243':'#859048');g.cylinder([0,0,0],[L,.02,0],.066,.024,6)
 let count=l>2?8:20
 function leaf(u,v,fold){let q=u*1.07,b=v*R*(1-.24*u*u);return [L+b*Math.cos(q),.02+.19*v-.45*v**3+fold*.056*v,b*w*Math.sin(q)]}
 for(let i=0;i<count;i++){
 let u=2*i/count-1,v=u+2/count,h=.97+.08*Math.sin(i*63+j),split=.54+.13*Math.sin(i*2.17+j)
 g.color(dead?(i%2?'#8c693d':'#624326'):['#4a783e','#67954d','#395d37','#789249'][(i+j)%4]);let A=leaf(u,split,i%2),B=leaf(v,split,(i+1)%2);g.tri([L,.02,0],A,B);g.quad(A,B,leaf(v-.017,h,(i+1)%2),leaf(u+.017,h,i%2))
 }g.restore()
 }
})}
