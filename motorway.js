import {build,material} from 'lib/mesh'
import {roads,deckHeight,sites} from './atlas007'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
export const surfaces={seal007:'cdn/texture-faded-old-cracked-asphalt-with-gravel.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['seal007']})
export function mesh(m,l,t){build(m,g=>{
 let i=t.motorway,path=roads[i],bridge=i>=1&&i<=3,origin=path?.[0]||sites[28].slice(1,3),[X,Z]=origin
 if(i===90){g.color('#434751');g.box([-32,5.96,-300],[32,6.14,153]);g.color('#f6eee0');for(let j=0;j<21;j++)g.box([-.6,6.14,-295+j*21],[.6,6.19,-283+j*21]);for(let s of [-1,1]){g.box([s*30,6.14,-298],[s*30+.3,6.17,149]);for(let k=0;k<5;k++)g.box([s*4+k*4-9,6.14,118],[s*4+k*4-7,6.17,146])}return}
 let track=[];for(let j=1;j<path.length;j++){let [x,z]=path[j-1],dx=path[j][0]-x,dz=path[j][1]-z,n=Math.ceil(Math.hypot(dx,dz)/(bridge?8:4));for(let k=0;k<n;k++)track.push([x+k*dx/n,z+k*dz/n])}track.push(path[path.length-1]);let prev
 for(let j=0;j<track.length;j++){
 let [x,z]=track[j],[a,b]=track[Math.max(0,j-1)],[u,v]=track[Math.min(track.length-1,j+1)],d=Math.hypot(u-a,v-b),dx=(v-b)/d,dz=(a-u)/d
 let y=bridge?(i===1?13:i===2?8:10):deckHeight(x,z),at=(r,h=0)=>[x-X+r*dx,y+.106+i*.0019+h,z-Z+r*dz]
 if(prev){let strip=(c,r,s,h=0)=>{g.color(c);g.quad(prev(r,h),prev(s,h),at(s,h),at(r,h))}
 g.surface('seal007',6);strip('#474852',-8.7,8.7);g.surface(null);for(let h of [-1,1]){strip('#dad5bb',h*7.55,h*7.71,.024);strip('#b6ac95',h*8.55,h*9.9,.006);if(j%3)strip('#efe5c8',h*.11,h*.21,.03)}
 if(bridge){g.color('#8a98a5');for(let s of [-1,1]){g.quad(prev(s*10),prev(s*10,-1.4),at(s*10,-1.4),at(s*10));g.cylinder(prev(s*9,1.14),at(s*9,1.14),.13,.13,7);g.cylinder(at(s*9),at(s*9,1.14),.12,.12,7);if(j%7===0)g.cylinder(at(s*6,-43),at(s*6),1.64,2.1,8)
 if(i===1){let n=track.length-1,h=k=>1.6+49*Math.pow(Math.min(1,Math.abs(k/n-.5)*3.02),2);g.color('#eee1cb');g.cylinder(prev(s*10,h(j-1)),at(s*10,h(j)),.39,.39,9);g.cylinder(at(s*10),at(s*10,h(j)),.085,.085,6);if(j===Math.round(n/6)||j===Math.round(n*5/6)){g.color('#b44334');g.cylinder(at(s*11,-40),at(s*11,59),2.42,1.6,8);for(let k of [19,50])g.cylinder(at(11,k),at(-11,k),1.55,1.55,7)}}}}
 }prev=at
 }
},surfaces,{},l)}
