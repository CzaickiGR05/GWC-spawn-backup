import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u8',pointerEvents='none',shader=material({}, {},0)
export function mesh(m,l,t){let h=t.diveMark-1;build(m,g=>{
 g.color(null);g.emissive(.84,.1,[52,82,37,215,195,147,24,254,19,85,44,49,145,221,350,112,298,28][h]||190,1.7)
 const pt=(a,r,y=0)=>[r*Math.sin(a),y,r*Math.cos(a)],arc=(a,n,r,y=0)=>g.tube(Array.from({length:25},(_,i)=>pt(a+i*n/24,r,y)),.009,5)
 if(h<0){for(let i=0;i<4;i++)g.cylinder(pt(i*1.57,1),pt(i*1.57,1,1.6),.044,.001,5);return}
 if(h===18){for(let i=0;i<4;i++){g.rotate(0,Math.PI/2,0);for(let j=-5;j<=5;j++){let z=Math.round(Math.sqrt(64-j*j))/8;g.box([j/8-.059,0,z-.015],[j/8+.059,.01,z+.015])}}return}
 if(h===13){for(let i=0;i<4;i++)g.tube(Array.from({length:13},(_,j)=>pt(i*1.57+j*.12,.34+.08*Math.sin(j*18),j*.11)),.014,6)}
 if(h===8||h===17||h===1){for(let i of h===8?[-1,1]:[1])g.tube([[-.55*i,.55,-.45],[0,.04,-.4],[i*.65,0,-.65]],.027,6)}
 let n=h===3?10:h===16?8:h===7?5:h===5?6:h===6?12:h===11?16:0
 for(let i=0;i<n;i++){let a=i*6.283/n;g.tube(h===16?[pt(a,.1),pt(a+.25,.45,.32),pt(a,.85,.08),pt(a-.35,1,.26)]:[pt(a,.16),pt(a+(h===5?2.094:h===7?2.513:0),1)],h===16?[.065,.048,.033,.002]:.009,6)}
 if(h===3||h===5||h===7||h===4)for(let r of [.33,.66])arc(0,6.283,r)
 if(h===9||h===14){for(let i=0;i<4;i++)arc(i*1.57,1.27,.9,.04*i)}else arc(0,6.283,1)
}, {},{},l)}
on('frame',()=>{for(let o of having('diveMark'))if(o.diveMark){let t=Math.max(0,(o.ends-time.now)/.36),r=o.radius??=o.size.x,f=r*(1-.85*t*t);o.size=[f,Math.max(.001,r*t),f]}})
