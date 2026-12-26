import {build,material} from 'lib/mesh'
import {clearance,zoneAt,roads,deckHeight,sites} from './atlas007'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
export const surfaces={seal007:'cdn/texture-faded-old-cracked-asphalt-with-gravel.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['seal007'],fragment:`
let damp=smoothstep(.46,.72,.5+grained(c.at.xz*.106).r*.65+grained(c.at.xz*.49).g*.35);
s.color*=.95-.33*damp;s.roughness=mix(.73,.17,damp);
`})
export function mesh(m,l,t){build(m,g=>{
 let i=t.motorway,path=roads[i],bridge=i>=1&&i<=3,origin=path?.[0]||sites[28].slice(1,3),[X,Z]=origin
 if(i===90){g.color('#434751');g.box([-32,5.96,-300],[32,6.14,153]);g.color('#f6eee0');for(let j=0;j<21;j++)g.box([-.6,6.14,-295+j*21],[.6,6.19,-283+j*21]);for(let s of [-1,1]){g.box([s*30,6.14,-298],[s*30+.3,6.17,149]);for(let k=0;k<5;k++)g.box([s*4+k*4-9,6.14,118],[s*4+k*4-7,6.17,146])}return}
 // Institute fork: meet at one pavement instead of overlapping three road ribbons.
 let gate=i===16||i===18
 if(gate){path=path.slice();let node=path.findIndex(([x,z])=>x===-888&&z===870)
 if(i===16){let A=path.slice(0,node),B=path.slice(node+1);A.push([-912,870]);B.unshift([-888+24*9/Math.sqrt(202),870+24*11/Math.sqrt(202)]);path=[...A,null,...B];court(g,X,Z)}else path[0]=[-888-24*7/Math.sqrt(170),870+24*11/Math.sqrt(170)]}
 let track=[];for(let j=1;j<path.length;j++){if(!path[j]){track.push(path[j-1],null);continue}if(!path[j-1])continue;let [x,z]=path[j-1],dx=path[j][0]-x,dz=path[j][1]-z,n=Math.ceil(Math.hypot(dx,dz)/(bridge?8:4));for(let k=0;k<n;k++)track.push([x+k*dx/n,z+k*dz/n])}track.push(path[path.length-1]);let prev
 for(let j=0;j<track.length;j++){
 if(!track[j]){prev=null;continue}
 let [x,z]=track[j],[a,b]=track[j-1]||track[j],[u,v]=track[j+1]||track[j],d=Math.hypot(u-a,v-b),dx=(v-b)/d,dz=(a-u)/d
 let y=bridge?(i===1?13:i===2?8:10):deckHeight(x,z),at=(r,h=0)=>[x-X+r*dx,y+.106+i*.0019+h,z-Z+r*dz]
 if(gate&&(!track[j-1]||!track[j+1])&&Math.hypot(x+888,z-870)<25){if(!track[j-1]){let L=Math.hypot(x+888,z-870);dx=(z-870)/L;dz=-(x+888)/L}}
 if(prev){let strip=(c,r,s,h=0)=>{g.color(c);g.quad(prev(r,h),prev(s,h),at(s,h),at(r,h))}
 g.surface('seal007',6);for(let sign of [-1,1]){for(let [a,b] of [[0,2.65],[2.65,3.16],[3.16,4.79],[4.79,5.31],[5.31,8.7]]){let crown=r=>bridge?0:.067*(1-r/8.7);g.color(a===2.65||a===4.79?'#42434b':'#474852').quad(prev(sign*a,crown(a)),prev(sign*b,crown(b)),at(sign*b,crown(b)),at(sign*a,crown(a)))}}g.surface(null);for(let h of [-1,1]){strip('#dad5bb',h*7.55,h*7.71,.032);strip('#b6ac95',h*8.55,h*9.9,.006);if(j%3)strip('#efe5c8',h*.11,h*.21,.085)}
 if(!bridge&&!gate&&(['riviera','saigon','istanbul','udaipur'].includes(zoneAt(x,z))||Math.hypot(x+1902,z+318)<235||Math.hypot(x+1596,z-720)<340)){
 for(let h of [-1,1]){let [u,,v]=at(h*11.6);if(clearance(X+u,Z+v)<10.9)continue
 let gap=Math.min(Math.abs(u-28*Math.round(u/28)),Math.abs(v-28*Math.round(v/28)))
 if(gap<2.58){strip('#807e77',h*8.69,h*11.63,.035);continue}
 strip('#bcb6a7',8.69*h,8.99*h,.127);strip('#706a5d',8.99*h,9.04*h,.121);strip('#a49e93',9.04*h,11.63*h,.117)
 for(let r of [8.69,11.63])g.color('#736f66').quad(prev(r*h,.126),at(r*h,.126),at(r*h,-.14),prev(r*h,-.14))
 }}
 if(!bridge&&i!==90&&j%53===22&&Math.hypot(u-a,v-b)>6.8){for(let k=-6;k<=6;k++)strip('#a7a494',k*1.13-.29,k*1.13+.29,.089)}
 if(!bridge&&j%13===4){let v=at(6.75,.047);g.color('#272a30').cylinder(v,[v[0],v[1]+.017,v[2]],.37,.37,14);g.color('#59595a').cylinder([v[0],v[1]+.017,v[2]],[v[0],v[1]+.024,v[2]],.309,.309,14);for(let k=-3;k<=3;k++){let w=.28-.016*k*k;g.color('#272933').box([v[0]-w,v[1]+.024,v[2]+k*.066],[v[0]+w,v[1]+.03,v[2]+k*.066+.027])}}
 if(!bridge&&j%9===2){g.color('#26272a').quad(prev(-8.41,.042),prev(-7.86,.042),at(-7.86,.042),at(-8.41,.042));for(let k=0;k<4;k++)strip('#535158',-8.38+k*.15,-8.33+k*.15,.057)}
 if(bridge){g.color('#8a98a5');for(let s of [-1,1]){g.quad(prev(s*10),prev(s*10,-1.4),at(s*10,-1.4),at(s*10));g.cylinder(prev(s*9,1.14),at(s*9,1.14),.13,.13,7);g.cylinder(at(s*9),at(s*9,1.14),.12,.12,7);if(j%7===0)g.cylinder(at(s*6,-43),at(s*6),1.64,2.1,8)
 if(i===1){let n=track.length-1,h=k=>1.6+49*Math.pow(Math.min(1,Math.abs(k/n-.5)*3.02),2);g.color('#eee1cb');g.cylinder(prev(s*10,h(j-1)),at(s*10,h(j)),.39,.39,9);g.cylinder(at(s*10),at(s*10,h(j)),.085,.085,6);if(j===Math.round(n/6)||j===Math.round(n*5/6)){g.color('#b44334');g.cylinder(at(s*11,-40),at(s*11,59),2.42,1.6,8);for(let k of [19,50])g.cylinder(at(11,k),at(-11,k),1.55,1.55,7)}}}}
 }prev=at
 }
},surfaces,{},l)}

function court(g,X,Z){
 const arms=[[0,-1,7.5,11],[9,11,8.55,24],[-7,11,8.55,24],[-1,0,8.55,24]].map(([a,b,w,r])=>{let l=Math.hypot(a,b);return (s,d=r,h=0)=>[-888-X+(a*d-b*s)/l,45.19+h,870-Z+(b*d+a*s)/l]})
 let center=[-888-X,45.19,870-Z]
 for(let j=0;j<4;j++){
 let A=arms[j],B=arms[(j+1)%4],w=j?8.55:7.5,v=j===3?7.5:8.55
 let a=A(w),b=B(-v),da=A(w,0),db=B(-v,0),u=a[0]-da[0],q=a[2]-da[2],r=b[0]-db[0],s=b[2]-db[2],k=((db[0]-da[0])*s-(db[2]-da[2])*r)/(u*s-q*r),m=[da[0]+u*k,45.19,da[2]+q*k]
 g.surface('seal007',6).color('#474852').tri(center,A(-w),a)
 let last=a,edge=A(w+1.35),line=A(w-.93)
 for(let i=1;i<=16;i++){let f=i/16,t=1-f,pt=a.map((x,h)=>x*t*t+2*m[h]*t*f+b[h]*f*f),dx=(m[0]-a[0])*t+(b[0]-m[0])*f,dz=(m[2]-a[2])*t+(b[2]-m[2])*f,L=Math.hypot(dx,dz),off=(d,h)=>[pt[0]+d*dz/L,pt[1]+h,pt[2]-d*dx/L],e=off(1.35,.006),l=off(-.93,.024)
 g.surface('seal007',6).color('#474852').tri(center,last,pt);g.surface(null).color('#b6ac95').quad(last,edge,e,pt);g.color('#dad5bb').quad(line,[line[0]+(last[0]-line[0])*.17,45.214,line[2]+(last[2]-line[2])*.17],off(-.77,.024),l);last=pt;edge=e;line=l}
 if(j)g.color('#efe5c8').quad(A(.2,22,.03),A(7.2,22,.03),A(7.2,22.48,.03),A(.2,22.48,.03))
 }
}
