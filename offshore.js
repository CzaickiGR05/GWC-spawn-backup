import {sites} from './atlas007'
export const local=true,schema='bool'
const groups={}
let refit=3
export function step(dt){
 let a
 if(refit){refit=false;for(let key of [0,1,2,39,40,41]){if(groups[key]){for(let o of groups[key])destroy(o);delete groups[key]}}}
 for(let p of having('player','voyage'))if(p.player===me&&p.voyage.inGame)a=p.voyage.seat?.at||p.at
 for(let i of [0,3,11,13]){
 let [,x,z,y]=sites[i],d=a?.space===15?Math.hypot(a.x-x,a.z-z+20):Infinity
 for(let level=0;level<3;level++){
 let key=i*3+level,list=groups[key]
 if(d>[2930,220,78][level]+(list?32:0)){if(list){for(let o of list)destroy(o);delete groups[key]}continue}
 if(list)continue
 list=groups[key]=[]
 function add(u,v,w,opt){list.push(spawn({offshore:true,at:[15,x+u,y+v,z+w],passable:true,...opt}))}
 function wall(u,v,w,l,h,b,angle=0){add(u,v+h/2,w,{size:[l,h,b],passable:false,rotation:[angle,0,0],'physics/body':{shape:'box',fixed:true}})}
 if(i===13){
  if(level===0)add(0,0,0,{dolphin:true,passable:false})
  if(level===1){
   for(let s of [-1,1])for(let z of [-42,-24,-6,7])add(s*7,z===7?11:5.4,z,{color:z===-42?[.76,.15,38]:[.84,.074,214],'light/lamp':{range:18,intensity:z===7?95:245,castShadow:false}})
   add(0,9.65,-27,{color:[.81,.085,206],'light/lamp':{range:16,intensity:167,castShadow:false}})
  }
  continue
 }
 if(!level){add(0,0,0,{pelagic:i});continue}
 if(level===2){if(i===0||i===11){add(0,0,0,{pelagic:i+20});for(let j of [0,1,2])add(0,4,-9-j*9,{color:[.9,.11,i?j===1?317:68:202], 'light/lamp':{range:16,intensity:92,castShadow:false}})}continue}
 if(i===0||i===11){for(let s of [-1,1]){wall(s*8,0,-6,10,10,.7);wall(s*13,0,-19,.55,10,26)}wall(0,0,-32,26,10,.6);wall(0,5,-6,6,5,.65);wall(0,10,-19,26,.5,26)}
 if(i===0){
 wall(0,-1,-.6,9,1,10);wall(0,-5.2,23,14,1,6);wall(0,-2.7,12,6,.6,16.7,.257)
 function radial(a,r,b,w,h,d,tilt=0){add(Math.sin(a)*r,b+h/2,Math.cos(a)*r-20,{size:[w,h,d],passable:false,rotation:[tilt,a,0],'physics/body':{shape:'box',fixed:true}})}
 for(let j=0;j<16;j++){let a=j*Math.PI/8;radial(a,11,-1.6,8,1.6,17.6);radial(a,17,21,11,4.55,20);if(j)radial(a,18.85,0,6.4,11,1);if(j%4===2)radial(a,27,25,3,9,2)}
 wall(0,-2,-20,7,2,7);wall(0,11,-20,30,12,30);wall(0,25,-20,9,7,9);wall(0,32,-20,15,9,15)
 for(let j=0;j<4;j++){let a=j*Math.PI/2+Math.PI/4;radial(a,56,-6,11,45,12,-.245);radial(a,35,21,8,6,27);radial(a,20,25,8,5,8);radial(a,7,40,14,1.75,11,.16)}
 }else if(i===3){wall(0,0,-23,46,14,28);wall(-28,0,-37,12,33,14);wall(19,0,-39,23,30,19);wall(0,0,-57,88,37,31)}else{wall(0,0,-49,60,27,33);for(let s of [-1,1])wall(s*23,0,-18,18,17,25)}
 }
 }
}
