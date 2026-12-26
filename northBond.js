import {sites} from './atlas007'
export const schema='bool',local=true
let zones=new Map()
function open(i,mode){let [,X,Z,Y]=sites[i],list=[]
 function add(x,y,z,o){let t=spawn({at:[15,X+x,Y+y,Z+z],northBond:true,passable:true,...o});list.push(t);return t}
 function solid(x,z,w,h,d,y=0){add(x,y+h/2,z,{size:[w,h,d],passable:false,'physics/body':{fixed:true,shape:'box'}})}
 if(mode===0){add(0,0,0,{northRange:i});if(i===17)add(0,0,-41,{northRange:30,rotation:[0,0,0]});if(i===7)add(0,0,0,{northRange:31,rotation:[0,0,0]})}
 if(mode===2){add(0,0,0,{northRange:i+100});for(let s of [-1,1]){add(s*6,5,-19,{color:i===1?[.8,.17,46]:[.93,.055,210],'light/lamp':{range:15,intensity:185,castShadow:false}});for(let z of [-13,-24])solid(s*9,z,3,i===1?5:1.3,6)}}
 if(mode===1&&i===15)for(let s of [-1,1])for(let x of [4.15,6.49,8.83])solid(x*s,-2.65,.41,1.18,1.62)
 if(mode===1){if([1,4,15].includes(i)){
 solid(0,-34,27,9,1);solid(0,-20,27,2,28,8);solid(0,-6,6,4,1,4)
 for(let s of [-1,1]){solid(s*13,-20,1,8,28);solid(s*8,-6,10,8,1)}
 if(i===15){solid(0,-39,68,27,49,9);solid(0,-44,46,24,31,36);for(let s of [-1,1])solid(s*23,-34,19,9,40)}
 if(i===4){solid(0,-33,72,13,37,10);solid(0,-45,56,10,20)}
 if(i===1){solid(0,-49,80,14,26);for(let s of [-1,1])solid(s*31,-25,19,12,21);for(let x of [-34,-9,16])add(x,49,-56,{'fx/emit':{smoke:3,out:2,push:[2,5,0],lasts:6}})}
 }else if(i===7){for(let x of [-13,13,36,-36])for(let z of (x===-36?[-54]:[-26,-55]))solid(x,z,15,9,14);solid(0,-73,102,82,10);add(0,3,-61,{'fx/emit':{mist:8,push:[0,3,2],out:4,lasts:3}})}
 else if(i===16){solid(-9,-34,39,11,17);solid(33,-58,10,9,19)}
 else if(i===12){solid(-23,-31,6,13,6);solid(0,-10,2,3,2)}
 else if(i===17){solid(0,-41,21,16,21);solid(0,-41,33,6,33,16)}
 else if(i===18){for(let s of [-1,1])solid(2*s,4,.18,1,6);solid(0,5,4,.5,7,-.44)}
 }return list}
export function step(){let a;for(let p of having('player','voyage'))if(p.player===me&&p.voyage.inGame)a=p.voyage.seat?.at||p.at
 for(let i of [1,4,7,12,15,16,17,18]){let [,x,z]=sites[i],r=a?.space===15?Math.hypot(a.x-x,a.z-z+32):Infinity
 for(let j=0;j<([1,4,15].includes(i)?3:2);j++){let id=i*3+j,b=zones.get(id),R=[2930,204,95][j];if(!b&&r<R){b=open(i,j);zones.set(id,b)}if(b&&r>R+32){for(let t of b)destroy(t);zones.delete(id);continue}if(j||!b)continue
 if(i===17)b[1].rotation.y=time.now*.035
 if(i===7){let t=.5+.48*Math.sin(time.now*.15);b[1].at=[15,x-45+90*t,sites[i][3]+14+72*t,z-40-38*t]}
 }}}
