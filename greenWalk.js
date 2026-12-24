import {sound} from 'lib/sound'
let door,angle=0,sample
export function apothecary(add,block,lamp){
 const at=(x,y,z,d)=>add(-77+x,y,-25+z,d),solid=(x,z,w,h,d,y=0,r=0)=>block(x-77,y+h*.5,z-25,w,h,d,0,r),pi=Math.PI
 for(let k of [0,2,3])at(0,0,0,{groveHouse:k})
 door=at(.825,0,-.815,{groveHouse:1,rotation:[0,0,0]});angle=0
 solid(0,-7,20.8,.059,14);solid(0,-14,21,5.55,.28);solid(0,-7,20.88,.31,14,4.01);solid(0,-.08,21,2.72,.28,3.02);solid(0,.66,21.26,.38,1.97,3);solid(4,-6,3,1.25,3,4.32)
 for(let s of [-1,1]){solid(10.38*s,-7,.25,5.55,14);solid(s*8.32,0,4.16,3.05,.427);solid(s*8.32,.35,2.54,.8,.59);lamp(-77+8*s,2.81,-24,4,70);let x=1.57+s*.997,r=-s*.52;solid(x,-.407,.93,3,.132,0,r);at(x,1.568,-.406,{saleGlass:true,size:[.905,2.344,1],rotation:[0,r,0]})}
 solid(1.57,-.814,1.64,.5,.17,2.52);solid(9,-14.34,1.08,4.8,.8)
 for(let [x,w] of [[-2.94,6.56],[4.51,3.42]]){solid(x,-.023,w,3.03,.16);at(x,1.568,-.018,{saleGlass:true,size:[w,2.343,1],rotation:[0,0,0]})}
 for(let [x,z,w,h,d] of [[-3.18,-.571,5.31,.83,.77],[4.64,-.571,2.66,.83,.77],[-7.05,-8.53,1.24,2.07,1.12],[6.75,-4.021,1.22,2.07,.98],[-2.92,-9.38,1.22,2.07,.98],[0,-7,2.22,1.99,.75]])solid(x,z,w,h,d)
 function fixture(k,x,z,r=0){at(x,.06,z,{herbStock:k,rotation:[0,r,0]});if(k<2)solid(x,z,2.35,2.52,.48,0,r);else if(k===4)solid(x,z,4.01,1.14,1.01);else for(let j=0;j<2;j++)solid(x,z,1.76,1.13,1.76,0,j*pi/4)}
 at(0,.06,-7,{wishStock:true});
 // Local inspection copy of the exact shop mesh, isolated from all actors.
fixture(2,-4.33,-5);fixture(3,5.92,-8.47);fixture(4,.02,-10.72)
 for(let s of [-1,1])for(let j=0;j<5;j++)fixture((j+(s===-1?1:0))%2,s*9.939,-2.142-j*2.358,-s*pi/2)
 for(let j=0;j<5;j++)fixture(j>2?1:0,-8.89+j*2.362,-13.408)
 for(let j=0;j<2;j++)fixture(0,-6.57+j*2.369,-11.149)
 for(let x of [-8,-4,0,4,8])for(let z of [-3.7,-8,-11.8])lamp(-77+x,3.422,-25+z,x===0?4.2:3.2,x>4?290:72)
 lamp(-78.39,1.77,-35.68,1.22,184);lamp(-76.72,1.971,-31.19,1.02,62);lamp(-75.44,2.705,-24,5,71);lamp(-81.14,2.564,-30,2.41,53)
}
export function oakDoor(p,dt){if(!door?.at)return
 let close=false;for(let u of having('player','at'))if(u.at.space===13&&u.at.y<7.29&&Math.hypot(u.at.x+75.43,u.at.z+25.815)<2.75){close=true;break}
 let prev=angle;angle=Math.max(0,Math.min(1,angle+dt*(close?3.88:-2.47)));if(prev===angle)return
 door.rotation.y=angle*angle*(3-2*angle)*1.595
 if(!prev||!angle)sound('cdn/sfx-metal-latch-click.mp3',door,{gain:!prev?.26:.19,rate:!prev?.98:.81})
}

export function inspectCarton(until){
 if(!sample?.at)sample=spawn({at:[13,-77,68.06,-32],passable:true,wishStock:true,ends:until})
 else sample.ends=until
}
