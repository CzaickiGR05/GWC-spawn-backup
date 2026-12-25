import {sites} from './atlas007'
export const local=true,schema='bool'
const groups={}
let refit=true
export function step(dt){
 let a
 if(refit){refit=false;for(let key of [39,40,41]){if(groups[key]){for(let o of groups[key])destroy(o);delete groups[key]}}}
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
 if(i===0){let w=18
 wall(0,-4,-15,w*2,4,50);wall(0,-1,18,19,1,16)
 wall(0,-5.2,47,21,1,10);wall(0,-2.64,34,7,.72,16.65,.257)
 wall(0,0,-36,26,9,7);wall(0,10,-20,33,9,32)
 }else if(i===3){wall(0,0,-23,46,14,28);wall(-28,0,-37,12,33,14);wall(19,0,-39,23,30,19);wall(0,0,-57,88,37,31)}else{wall(0,0,-49,60,27,33);for(let s of [-1,1])wall(s*23,0,-18,18,17,25)}
 }
 }
}
