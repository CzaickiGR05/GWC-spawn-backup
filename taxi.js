import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',bounds=7,shader=material()
export function mesh(m,l,t){build(m,g=>{
let k=t.taxi,paint=[[.81,.17,79],[.32,.042,254],[.89,.014,220],[.5,.15,25],[.56,.02,228],[.81,.17,79]][k],black=[.2,.013,254],window=[.34,.044,235],silver=[.76,.014,230],red=[.62,.23,28],white=[.97,.04,85],cab=k%5===0,suv=k===2||k===4
function join(a,b){for(let i=0;i<a.length;i++){let j=(i+1)%a.length;g.quad(a[i],a[j],b[j],b[i])}}
function body(c,...rows){g.color(...c);g.metalness(c===black?0:.39);g.roughness(c===black?.78:.24);let last;for(let [y,w,f,b,e] of rows){let a=[[-w+e,y,f],[w-e,y,f],[w,y,f+e],[w,y,b-e],[w-e,y,b],[-w+e,y,b],[-w,y,b-e],[-w,y,f+e]];if(last)join(last,a);if(!last||y===rows.at(-1)[0])for(let i=1;i<7;i++)g.tri(a[0],a[i],a[i+1]);last=a}}
function bar(c,x,y,z,w,h,d){g.save();g.translate(x,y,z);let e=Math.min(.04,w*.25,d*.25);body(c,[-h/2,w/2,-d/2,d/2,e],[h/2,w/2,-d/2,d/2,e]);g.restore()}
let H=suv?1.76:1.47,B=suv?2.07:1.56
body(black,[.2,.87,-2.23,2.24,.22],[.46,.96,-2.34,2.32,.26]);body(paint,[.33,.94,-2.3,2.32,.21],[.76,.99,-2.34,2.32,.24],[.95,.92,-2.02,2.24,.21],[1,.89,-1.12,2.16,.13]);body(window,[.97,.915,-1.21,B+.17,.14],[H-.06,.748,-.49,B-.37,.15]);body(paint,[H-.08,.764,-.52,B-.34,.14],[H,.7,-.4,B-.42,.19]);bar(black,0,.56,-2.34,1.23,.28,.07);for(let j=0;j<3;j++)bar(silver,0,.5+j*.065,-2.382,1.13,.015,.02)
for(let s of [-1,1]){bar(white,s*.695,.74,-2.27,.36,.14,.18);bar(red,s*.693,.77,2.275,.39,.178,.14);if(!t.traffic)bar(paint,s*.96,1.08,-.83,.26,.113,.19);bar(silver,s*.94,.951,.21,.028,.027,2.61);bar(black,s*.814,(H+.92)/2,.32,.12,H-.98,.104);for(let z of [.17,1.21])bar(silver,s*.99,.812,z,.036,.046,.18);if(cab&&!t.traffic){bar(black,s*.992,.665,-.31,.033,.324,.34);bar(white,s*1.014,.72,-.31,.02,.038,.21);bar(white,s*1.014,.65,-.31,.02,.16,.038)}
if(t.traffic<10||!t.traffic)for(let z of [-1.46,1.55]){let last;for(let [x,r,c] of [[.76,.34,black],[.999,.357,black],[1.037,.31,black],[1.04,.218,black],[1.044,.197,silver],[1.045,.138,silver],[1.05,.052,black],[1.054,0,silver]]){g.color(...c);let a=Array.from({length:20},(_,j)=>[x*s,.351+r*Math.sin(j*.314159),z+r*Math.cos(j*.314159)]);if(last)join(last,a);last=a}}}
bar(paint,0,H-.128,.16,1.6,.19,.118);bar([.8,.14,75],0,.56,2.33,.41,.2,.02);if(cab){bar(black,0,H+.06,.35,.58,.13,1);bar(white,0,H+.21,.35,.28,.23,.92)}
})}
