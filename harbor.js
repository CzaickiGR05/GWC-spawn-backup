import {populate} from './locals'
import {districts,westBank} from './districts'
export const schema='bool'
export const local=true
const docks=[
 [0,0,-17,0,0],
 [-6,0,-15,1.5708,1],
 [370,1.95,146,0,2],
 [375,1.82,153.6,1.57,3],
 [17,0,-2,0,5],
 [1.9,0,-33,0,6],
 [-6,0,-7,1.5708,7],
 [-6,0,-23,1.5708,7],
 [-26,0,19,3.14159,9],
 [-16,0,19,3.14159,10],
 [-6,0,19,3.14159,8],
 [22,0,19,3.14159,9],
 [32,0,19,3.14159,10],
 [42,0,19,3.14159,8],
 [-22,0,26,0,9],
 [-12,0,26,0,9],
 [-2,0,26,0,9],
 [8,0,26,0,9],
 [18,0,26,0,9],
 [28,0,26,0,9],
 [38,0,26,0,9],
]

export function setHarbor(enabled){
 if(enabled)for(let h of having("harbor","waterfront"))if(h.waterfront===2&&!h.colorsFlying){h.colorsFlying=true;spawn({harbor:true,ensign:true,at:[1,367.21,7.75,150.02],passable:true})}
 if(enabled){for(let d of having("harbor","waterfront"))if(d.waterfront===2&&!d.stationLit){d.stationLit=true;for(let o of having("harbor","motorArt"))if(o.motorArt===0&&o.at.x===375&&o.at.z===149)o.at.z=153.6;for(let [x,y,z] of [[-1,3.26,1],[.6,3.27,-4.4],[-1,6.56,-2.5],[-2,3,3.38]])spawn({harbor:true,at:[1,370+x,1.95+y,146+z],passable:true,color:[.96,.061,79],"light/lamp":{intensity:8,range:5,castShadow:false}})}for(let h of having('harbor','waterfront'))if(h.waterfront===1&&!h.berthLit){h.berthLit=true;spawn({harbor:true,passable:true,at:[1,-6,8.38,-17.12],color:[.92,.092,71],'light/lamp':{intensity:5,range:4,castShadow:false}})}for(let h of having('harbor','waterfront'))if(h.waterfront===1&&!h.litRoom){h.litRoom=true;for(let [x,z] of [[-10.6,-15],[-8,-16.2],[-8,-13]])spawn({harbor:true,at:[1,x,5.49,z],passable:true,color:[.94,.074,73],'light/lamp':{intensity:4,range:5,castShadow:false}})}
 for(let b of having("harbor","motorArt"))if(b.motorArt===1)destroy(b);for(const t of having('cape'))if(t.cape===27){if(!t.marketStreet){
 for(let d of having('harbor','strand'))if(marketD(d.at.x,d.at.z)<(d.strand>=6?10:6))destroy(d)
 for(let d of having('harbor','cape'))if(d.cape>=21&&d.cape<=23&&marketD(d.at.x,d.at.z)<10)destroy(d)
 for(let x=-22;x<=38;x+=10)spawn({harbor:true,passable:false,at:[1,x,0,30.5],cape:9})
 t.marketStreet=true
 }if(!t.season75){for(let d of having('harbor','cape'))if(d.cape>=18&&d.cape<=20&&d.at.x>=250){let i=Math.round((d.at.x-250)/3);if(i%7===3||i%11===2)destroy(d);else d.at.y=column(d.at.x,d.at.z,1)+4.4*(.91+.11*Math.cos(i*7))}t.season75=true}if(!t.summerLots){for(let d of having('harbor','cape'))if(d.cape===2){let i=Math.round((d.at.x-250)/3);d.rotation.y=.11*Math.sin(i*4);d.size.y=.91+.11*Math.cos(i*7);if(i%7===3||i%11===2){d.cape=3+i%3;d.size=[.87,.94,.87]}}t.summerLots=true}if(!t.gentleCape){for(let d of having('harbor','at')){let a=d.at;if(a.x< -68&&a.z>106&&(d.strand!==undefined||d.cape!==undefined)){a.y=column(a.x,a.z,1)+(d.cape===26?.2:d.strand!==undefined?-.05:0)}}for(let d of having('motorArt','at'))if(d.motorArt===0&&d.at.x< -68&&d.at.z>106){d.at.y=column(d.at.x,d.at.z,1);d.parked=false;d.sink=0}t.gentleCape=true}if(!t.townsfolk){populate();t.townsfolk=true}if(!t.westBankClear){
 for(const d of having('harbor','waterfront'))if(d.waterfront>=8&&d.at.x<=-32&&d.at.x>=-72&&d.at.z>=19&&d.at.z<=31)destroy(d)
 for(const d of having('harbor','strand'))if(d.strand>=6&&westBank(d.at.x,d.at.z))destroy(d)
 for(const d of having('harbor','cape'))if(d.cape>=21&&d.cape<=23&&westBank(d.at.x,d.at.z))destroy(d)
 t.westBankClear=true
 }if(!t.clearApproach){for(let d of having('harbor','strand'))if(roadsD(d.at.x,d.at.z)<(d.strand>=6?8:d.strand>=3?6:4.5))destroy(d);for(let d of having('harbor','cape'))if(d.cape>=21&&d.cape<=23&&roadsD(d.at.x,d.at.z)<8)destroy(d);t.clearApproach=true}if(!t.tide){for(let w of having('harbor','water/body')){w.water.body.clear=3.8;w.water.body.waves=[.33,.64]}t.tide=true}if(!t.curved){for(let d of having('cape'))if(d.at.x< -160&&d.at.z>210&&d.at.z<242&&(d.cape===16||d.cape===26)&&roadsD(d.at.x,d.at.z)<7)destroy(d);t.curved=true}if(!t.lanesCleared){for(let d of having('cape'))if(d.cape===24)destroy(d);for(let d of having('harbor','motorArt'))if(!d.motorArt&&d.at.x===375)d.at.z=149;t.lanesCleared=true}return;}for(const t of having('harbor'))destroy(t);shore();districts()}
 if(!enabled){for(let t of having('harbor'))destroy(t);return}
 spawn({harbor:true,passable:false,at:[1,140,-41.35,90],color:[.46,.075,211],size:[2600,80,2600],'water/body':{clear:3.8,waves:[.33,.64]}})
 for(let [x,y,z,yaw,k] of docks)if(k===3||k===4)spawn({harbor:true,motorArt:k-3,passable:false,at:[1,x,y,z],rotation:[0,yaw,0]});else spawn({harbor:true,passable:false,at:[1,x,y,z],rotation:[0,yaw,0],waterfront:k})
}
import {column,roadsD,marketD} from './land/ground'
function shore(){let n=123,r=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
function plant(k,x,z,d){if(marketD(x,z)<(k>=6?10:6))return;if(roadsD(x,z)<(k>=6?8:k>=3?6:4.5))return;let yaw=r()*6.28,id=k+Math.floor(r()*3);if(id>=6&&westBank(x,z))return;spawn({harbor:true,passable:id<3||id>=6,at:[1,x,column(x,z,1)-.055,z],rotation:[0,yaw,0],size:[d,d,d],strand:id})}
for(let i=0;i<108;i++){let x=r()*145-72,z=31+r()*14;if(i<29){x=(r()<.5?-1:1)*(48+r()*25);z=4+r()*29}plant(6,x,z,.77+r()*1.13)}
for(let i=0;i<175;i++){let x=r()*125-62,z=i<48?14.8+r()*.68:3.7+1.6*Math.sin(x*.41)+r()*1.3;if(Math.abs(x)<4||Math.abs(x-17)<2)continue;for(let j=0;j<4;j++)plant(0,x+r()*1.4,z+r()*.65,.42+r()*1.06);plant(3,x,z,.14+r()*.33)}
for(let i=0;i<58;i++){let x=r()*122-61;if(Math.abs(x)<7)continue;plant(3,x,-3-Math.min(14,.009*x*x)-1.4*Math.sin(x*.22)+r()*4,(Math.abs(x)>26?2:.47)*r()+.11)}
}
