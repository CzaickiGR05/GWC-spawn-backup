import {build,material} from 'lib/mesh'
import {textures as novelty,plates} from './stockPrint'
export const textures={...novelty,willowCarton:{source:'cdn/2855d4a9-56f5-4eb2-9f97-d9049a8688d6-u8a5po22c.webp'}}
export {attributes} from 'lib/mesh'
export const local=true,schema='bool',bounds=4
export const surfaces={caseWood:'cdn/texture-walnut.png.pbr.json',poppet:'cdn/texture-fabric.png.pbr.json'}
export const shader=material(surfaces,textures,0,{fragment:`
 if(c.at.y>64.){let q=c.local;let d=distance(q.xy,vec2f(-.11,1.46));let key=clamp(1.-d*.49,.4,.97);s.emissive+=s.color*vec3f(.75,.59,.46)*key*(.7+.28*max(0.,s.normal.z));}
`})
export function mesh(m){build(m,g=>{
 const cream='#f3dfb4',black='#28191a',red='#ae211a',gold='#b17d46',pine='#17514f',navy='#19323d',wood='#714734'
 function box(x,y,z,w,h,d,f,r=0){g.color(f);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],r)}
 function place(x,y,z,a,fn){g.save();g.translate(x,y,z);g.rotate(0,a,0);fn();g.restore()}
 function print(i,x,y,z,w,h){let [X,Y,W,H]=plates[i],l=(X+1)/2048,r=(X+W-1)/2048,t=(Y+1)/1536,b=(Y+H-1)/1536;g.save();g.texture('willowPress');g.color('#fff');g.quad([x-w/2,y,z,l,b],[x+w/2,y,z,r,b],[x+w/2,y+h,z,r,t],[x-w/2,y+h,z,l,t]);g.restore()}
 // Supplied 1398 x 528 label, edge to edge; no relettering or crop.
 function packet(width,z){let a=width/2,h=width*528/1398;g.save();g.texture('willowCarton').color('#ffffff');g.quad([-a,-h/2,z,0,1],[a,-h/2,z,1,1],[a,h/2,z,1,0],[-a,h/2,z,0,0]);g.restore()}
 g.surface('caseWood',1.35)
 box(0,.05,-.337,2.18,1.86,.055,wood,.007)
 for(let s of [-1,1]){box(1.072*s,0,0,.065,1.92,.728,wood,.008);box(s*1.068,.02,.344,.077,1.89,.059,'#633c2c',.007)}
 box(0,0,0,2.14,.12,.684,'#45281f')
 for(let y of [.165,.612,1.07,1.95]){box(0,y-.05,0,2.22,.05,.75,wood,.007);box(0,y-.067,.344,2.2,.025,.046,'#5d3526',.005)}
 g.surface(null);g.roughness(.69)
 for(let s of [-1,1]){box(s*1.068,0,.372,.012,1.9,.002,gold);if(s===1)for(let y of [.165,.612,1.07,1.95])box(0,y-.03,.375,2.205,.003,.001,gold)}
 // Hand cut crest: a folded double thickness of stock following the printed curl
 box(0,1.07,.146,.744,.087,.4,navy,.002);box(0,1.157,.344,.74,.17,.01,red,.001);print(1,0,1.157,.35,.739,.17)
 box(0,1.157,-.054,.74,.381,.01,red)
 for(let s of [-1,1])box(.366*s,1.157,.147,.008,.17,.395,red)
 const edge=[[0,139],[10,94],[31,62],[84,33],[154,14],[249,3],[334,4],[414,13],[497,31],[565,56],[648,98],[743,166],[783,198],[818,215],[846,217],[874,209],[904,192],[940,185],[971,190],[1007,211],[1038,240],[1067,288],[1080,344]]
 const v=(x,y,z)=>[(x/1080-.5)*.74,1.81-y*.272/700,z,(x+1)/2052,(y+1)/1540]
 for(let j=1;j<edge.length;j++){let [a,b]=edge[j-1],[u,t]=edge[j];g.save();g.texture('willowPress');g.color('#fff');g.quad(v(a,700,-.049),v(u,700,-.049),v(u,t,-.049),v(a,b,-.049));g.restore();g.color(cream);g.quad(v(a,b,-.049),v(u,t,-.049),v(u,t,-.06),v(a,b,-.06))}
 for(let j=0;j<4;j++)for(let i=-2;i<=2;i++){
 let z=.288-j*.096,y=1.158+.006*((j+i+3)%3);place(i*.141,y,z,Math.sin(i*23+j)*.046,()=>{
 box(0,0,0,.135,.394,.092,cream,.002);box(0,.388,0,.136,.005,.093,red);box(0,.394,0,.128,.001,.084,cream)
 g.translate(0,.197,0);g.rotate(0,0,-Math.PI/2);packet(.357,.0472)
 })}
 // Single readable horizontal carton in the front brass sample clip.
 box(0,.97,.416,.492,.021,.127,gold,.004)
 box(0,1.063,.384,.44,.033,.076,gold,.004)
 place(0,1.071,.429,0,()=>{box(0,-.08,0,.424,.16,.091,cream,.003);packet(.421,.0468)})
 // Flanking piles of games and the little handbills on the back panel
 for(let s of [-1,1]){
 let k=s<0?3:4,f=s<0?pine:navy,h=s<0?.21:.245
 print(k,s*.865,1.592,-.307,.211,h);box(s*.865,1.583,-.309,.229,h+.018,.002,cream)
 for(let i=0;i<3;i++)for(let j=0;j<(i===0?2:2+(i===1?1:0));j++){
 place(s*(i===2?.888:.507)+j*.008,1.07+j*h,i===0?(s<0?.237:.036):i===1?-.18:.108,Math.sin(i*3+j*2)*.094,()=>{
 box(0,0,0,.221,h,.203,f,.003);print(k,0,0,.1025,.219,h);box(0,h-.004,0,.218,.005,.2,cream);place(-s*.111,0,0,-s*1.571,()=>print(k,0,0,0,.197,h))
 })}
 }
 function ball(x,y,z,a,b,d,f,n=10){g.color(f);g.sphere([x,y,z],[a,b,d],n)}
 function stitch(a,b,r){g.color(black);g.cylinder(a,b,r,r,5)}
 for(let i=0;i<3;i++)place(.435+i*.181,1.07,.266,.24-i*.33,()=>{
 g.surface('poppet',.13);ball(0,.066,0,.057,.065,.047,cream);ball(0,.117,0,.031,.036,.029,cream)
 for(let s of [-1,1]){ball(s*.044,.024,.04,.024,.024,.03,cream);g.save();g.translate(s*.054,.075,0);g.rotate(0,0,s*.47);ball(0,0,0,.017,.055,.021,cream);g.restore()}
 g.save();g.translate(0,.179,.002);g.rotate(0,0,(1-i)*.18);ball(0,0,0,.069,.067,.062,cream,16);g.surface(null)
 for(let s of [-1,1]){ball(.03*s,.008,.056,.017,.017,.006,black);for(let q of [-1,1])ball(.03*s+.005*q,.008,.062,.0016,.002,.001,cream,6)}
 for(let j=-5;j<=5;j++){let x=j*.008,y=-.024+j*j*.0002,z=.059-j*j*.00054;stitch([x,y-.005,z],[x,y+.004,z],.001);if(j<5)stitch([x,y,z],[x+.008,-.024+(j+1)**2*.0002,.059-(j+1)**2*.00054],.0015)}
 g.restore();g.surface(null);for(let s of [-1,1]){ball(.017+s*.008,.098,.039,.009,.009,.003,red);ball(s*.028,.06-s*.014,.041,.009,.012,.003,'#654236')}
 g.color(red);g.tri([0,.097,.04],[.034,.097,.04],[.017,.078,.048])
 })
 for(let j=0;j<2;j++)for(let i=0;i<12;i++){
 let k=(i*5+j*3)%6,h=.201+.028*(i%4),w=.147
 place((i-5.5)*.17,j?.612:.165,.17+.043*Math.sin(i*3+j),.05*Math.sin(i*11),()=>{box(0,0,0,w,h,.237,[black,red,navy,pine,wood,navy][k]);print(5+k,0,0,.12,w,h);box(0,h-.006,0,w+.002,.008,.239,gold)})
 }
})}
