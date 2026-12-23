import {build,material} from 'lib/mesh'
import {north,lane} from './alberta'
export {attributes} from 'lib/mesh'
export const schema='u8',shader=material(),bounds=3400
export function mesh(m,l,t){build(m,g=>{let k=t.timberX;function rod(a,b,r,d=r){g.cylinder(a,b,r,d,7)}g.color(.35,.048,55);if(k>1){rod([0,0,0],[0,1,0],.029,.003);for(let i=0;i<7;i++){let y=.17+i*.108,w=.2-.022*i;g.color(.32,.058,163);rod([0,y,0],[0,y+.33,0],w,.002);if(k===3){g.color(.89,.025,234);rod([0,y+.047,0],[0,y+.34,0],w*.91,.002)}}return}
function pt(z,a){let x=lane(z)+a;return [x+5000,north(x,z)-100.21,z+1510]}
for(let z=-1420;z<-120;z+=5)if(Math.sin(z*.03)>.1)for(let i of [-1,1]){let a=pt(z,i*6),b=pt(z+5,i*6);g.color(.57,.024,221);rod(a,[a[0],a[1]+.85,a[2]],.07);a[1]+=.72;b[1]+=.72;rod(a,b,.12)}let last;for(let z=-1480;z<-860;z+=36){let [x,y,v]=pt(z,-9);g.color(.41,.056,52);rod([x,y-.2,v],[x,y+12,v],.21,.14);rod([x-2,y+11,v],[x+2,y+11,v],.13);if(last)for(let i of [-1,0,1]){g.color(.2,0,0);g.tube(Array.from({length:9},(_,j)=>[x+i*1.6+(last[0]-x)*j/8,y+11+(last[1]-y)*j/8-1.2*Math.sin(j*.393),v-j*4.5]),.038,5)}last=[x,y]}
for(let i=0;i<220;i++){let x=52*Math.sin(i*43),z=51*Math.cos(i*3.6);if(Math.abs(x-14)<8||Math.abs(x)<32&&Math.abs(z)<33)continue;g.color(.43,.03,76);for(let j=0;j<8;j++)rod([x,-.1,z],[x+.4*Math.sin(j),.33+.21*Math.sin(i+j),z+.4*Math.cos(j)],.055,.006)}for(let i=0;i<13;i++){g.color(.71,.058,212);g.cylinder([-162+65*Math.sin(i),-9.99,6+42*Math.cos(i)],[-162+65*Math.sin(i),-9.86,6+42*Math.cos(i)],16,16,8)}
})}
