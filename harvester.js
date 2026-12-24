import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
let sign=new OffscreenCanvas(768,80),ctx=sign.getContext('2d');ctx.fillStyle='#dbc681';ctx.fillRect(0,0,768,80);ctx.fillStyle='#252427';ctx.font='900 57px Arial';ctx.fillText('KENTUCKY HARVESTER',15,61,738)
export const textures={railName:{source:sign}},schema='u8',local=true,shader=material({},textures,0).replace('return Painted_(',`color*=.91+.13*fract(sin(dot(floor(c.local*94.),vec3f(1.,73.,179.)))*363.);return Painted_(`)
export function mesh(m,l,t){build(m,g=>{let k=t.harvester,C='#d6bb78',B='#1b1a1e',R='#434246',M='#b9bac0',box=(c,x,y,z,w,h,d)=>{g.color(c);g.box([x-w,y-h,z-d],[x+w,y+h,z+d],.013)},bar=(c,a,b,r)=>{g.color(c);g.cylinder(a,b,r,r,14)}
if(k>=2){let r=k===2?.74:.47;bar(B,[-.21,0,0],[.21,0,0],r);bar(C,[-.23,0,0],[.23,0,0],r*.56);bar(R,[-.26,0,0],[.26,0,0],r*.32);for(let j=0;j<26;j++){g.rotate(.24166,0,0);for(let s of [-1,1]){g.save();g.translate(s*.11,r,0);g.rotate(0,s*.48,0);box('#2d2b29',0,0,0,.137,.04,.047);g.restore()}}return}
if(k===1){for(let i=-3;i<=3;i++)box(i===-3?M:R,0,.47+i*.134,-2.52-.013*i*i,1.55,.076,.056);for(let s of [-1,1])box(C,s*1.5,.45,-2.68,.055,.42,.19);return}
box(C,0,.71,0,.58,.22,1.58);box(C,0,1.12,-.94,.44,.36,.81);box(B,0,1.08,-1.76,.39,.28,.025);box(B,0,1.23,.77,.67,.34,.78);box(B,0,2.64,.77,.74,.097,.84);box(B,0,1.59,.98,.34,.09,.29);bar(B,[.31,1.45,-.65],[.31,2.4,-.65],.06);bar(R,[0,1.52,.14],[0,1.95,.48],.034);g.color(B);g.torus([0,1.95,.48],[0,1,1],.18,.02,22)
for(let s of [-1,1]){for(let z of [.04,1.49])box(B,s*.63,2,z,.058,.59,.056);box(C,s*.71,1.49,-.86,.1,.112,1.21);bar(C,[s*.71,1.5,-1.94],[s*.71,.42,-2.48],.105);bar(B,[s*.61,.68,.1],[s*.61,1.22,-.6],.095);bar(M,[s*.61,1.22,-.6],[s*.61,1.51,-.99],.058);g.color(B);g.tube([[s*.71,1.58,.22],[s*.68,1.69,-1.9],[s*.71,.46,-2.4]],.021,8);g.color('#fff');g.texture('railName');g.quad([s*.812,1.58,-s-.84,0,0],[s*.812,1.58,s-.84,1,0],[s*.812,1.4,s-.84,1,1],[s*.812,1.4,-s-.84,0,1]);g.texture(null)}
})}
