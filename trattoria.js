import {sound} from 'lib/sound'
let leaf,phase=0
export function supper(add,block,lamp){
 const pi=Math.PI,at=(x,y,z,data)=>add(21+x,y,-25+z,data),solid=(x,z,w,h,d,y=0)=>block(21+x,y+h/2,z-25,w,h,d),light=(x,y,z,n=2,h=66)=>lamp(21+x,y,z-25,n,h)
 at(0,0,0,{toniRoom:2});at(0,0,0,{toniRoom:3});leaf=at(-.796,0,0,{toniRoom:1,rotation:[0,0,0]});phase=0
 at(9.41,0,7.97,{toniRoom:0,rotation:[0,-.29,0]});solid(9.41,7.97,.33,7.27,.33);for(let y of [4.19,5.15,6.11,7.43])block(30.41,y,-17.03,y>7?4.71:4.31,y>7?1.32:.833,.445,0,-.29);light(9.41,6.5,8.63,3,25)
 solid(0,-7,20.92,.052,14);solid(0,-7,21,1.487,14,3.544);solid(0,-13.821,21,4.98,.56);solid(0,0,1.72,2.39,.44,2.59);solid(0,.679,21.44,.252,1.66,2.821);solid(0,.681,21.38,.864,.49,3);solid(0,1.068,3.38,.613,.245,3.18);solid(9,-14.41,1,4.89,.678)
 for(let s of [-1,1]){solid(5.66*s,-.169,9.72,4.94,.697);solid(10.24*s,-7,.6,4.96,14);for(let x of [1.985,9.721])solid(x*s,.63,1.28,.91,.779);for(let z of [-4.6,-.6,3.4]){solid(11.09*s,z*s*-1-7,.8,1.06,1.3);solid(11.75*s,-7-(z-1.12)*s,.163,1.04,.163);light(11.24*s,3.75,-7-z*s,4.2)}}
 for(let x of [-9,-5,-1.58,1.58,5,9])light(x,3.899,.97,4.29,78);for(let x of [-7,-2,0,2,7])light(x,2.65,1.13,x===0?4:2.1,69)
 at(4.75,.053,-3.65,{toniHost:true});solid(4.75,-3.65,5.6,1.27,.86);solid(4.75,-5.43,5.66,3.51,.18);light(4.84,1.61,-3.191,1.21,176);for(let x of [2.528,4.909,7.05])light(x,2.53,-3.61,2.65)
 for(let [x,z] of [[-3.588,-5.962],[-3.588,-8.651],[1.864,-5.408],[7.652,-5.408]])solid(x,z,.269,3.42,.27)
 let k=0;function seat(x,z,type){let booth=type!==2;at(x,.053,z,{toniTable:type,rotation:[0,x>0?pi:0,0]});solid(x,z,booth?1.86:1.41,booth?1.29:1.04,booth?2.44:2.05);if(booth){at(x,0,z,{toniRoom:4});light(x,1.952,z,1.14,68)}else light(x,2.39,z,1.35,67)}
 for(let x of [-9.055,-2.425,3.165,9.05])for(let z of [-2.208,-4.672,-7.329,-9.793,-12.257]){if(x>0&&z>-6)continue;seat(x,z,k++%2)}
 for(let x of [-6.93,-4.846,6.36])for(let z of [-2.396,-4.844,-8.13,-11.34])if(!(x>0&&z>-6))seat(x,z,2)
 for(let z of [-2.38,-6.64,-10.96])for(let x of [-5.85,0,6.43])if(z<-4||x<1)light(x,2.61,z,2.06,72)
 light(0,2.83,-12.82,2.56,68)
}
export function entry(dt){if(!leaf?.at)return;let nearDoor=false;for(let u of having('player','at'))if(u.at.space===13&&u.at.y<7.46&&Math.hypot(u.at.x-21,u.at.z+25)<3.15){nearDoor=true;break}
 const old=phase;phase=Math.min(1,Math.max(0,phase+dt*(nearDoor?3.99:-1.89)));if(old===phase)return;leaf.rotation.y=phase*phase*(3-2*phase)*1.591
 if(!old||!phase)sound('cdn/sfx-metal-latch-click.mp3',leaf,{gain:.19,rate:old?.74:.9})}
