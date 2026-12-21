import {column,roadsD,pathsD} from './land/ground'
import {bank,loop} from './geography'
const h=(x,z)=>column(x,z,1),P=Math.PI
export function westBank(x,z){return x< -42&&x> -84&&z>0&&z<48}
export function districts(){let seed=1234,r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
function put(k,x,z,a=0,y=h(x,z),s=1,type='cape',free=false){if(type==='cape'&&k>=21&&k<=23&&westBank(x,z))return;if((type==='strand'||k>=21&&k<=23)&&roadsD(x,z)<(type==='strand'?6:8))return;return spawn({harbor:true,passable:free&&!(type==='strand'&&k>=3&&k<6)&&!(type==='cape'&&[3,4,5,15].includes(k)),at:[1,x,y,z],rotation:[0,a,0],size:[s,s,s],[type]:k})}
function house(k,x,z,a=0,y=h(x,z)){return put(k,x,z,a,y,1,'waterfront')}
put(0,-201,224);for(let j=0;j<12;j++)put(26,-184-1.08*j,224,0,h(-184-1.08*j,224)+.13+.57*Math.sin(j*.62)**2);for(let j=0;j<9;j++)put(16,-179-3*j,216);put(1,-65,274,P);for(let i=0;i<14;i++)if(roadsD(-202+i*3,254)>7)put(16,-202+i*3,254)
for(let i=0;i<10;i++)put(7,380,43+i*4,0,0);for(let i=0;i<8;i++)put(8,445+i*4,156,P/2,0)
house(13,487,148);put(27,490,151).refined=true;put(13,487,148);for(let j=0;j<5;j++)put(8,450,171+j*4,0,0);house(7,496,169,P);house(4,463,145,.26,-1.35)
for(let x=340;x<=440;x+=10){for(let s of [-1,1]){if(x===390||x===410)continue;let z=156+s*10,a=s>0?P:0;if(x!==370||s>0)house((x===400&&s>0)?12:8+Math.floor(r()*4),x,z,a);if(x===400&&s>0)put(12,x,z,a);put(9,x,156+s*5,s<0?0:P).rotation.z=s*.026;if(s<0)put(10,x+4.8,151.6)} }
for(let x of [385,395,405,415])put(11,x,156)
for(let i=0;i<8;i++){let x=299+22*(i%2),z=-99+15*Math.floor(i/2);house(13,x,z,i%2?-1.57:1.57);if(roadsD(x,z+5)>6)put(16,x,z+5)}
for(let i=0;i<32;i++){let x=250+3*i,z=247+.043*(x-250);if(Math.abs(x-316)<3)continue;put(2,x,z+.34*Math.sin(i*7),.09*Math.cos(i*9));put(18+i%3,x,z,0,h(x,z)+4.4,1,'cape',true)}
for(let x of [181,239,316,363,401])put(6,x,255,0,0);for(let i=0;i<88;i++){let x=165+r()*231,z=253+r()*9;if((x>315&&x<333)||[181,239,316,363,401].some(a=>Math.abs(x-a)<3)||bank(x,z)<4)continue;put(i%7?3+i%3:15,x,z,r()*P,h(x,z),.78+r()*.32,'cape',true)}
for(let i=0;i<50;i++)if(i%8)put(16,191+i*4,244+.04*i);for(let i=0;i<9;i++)put(25,350,239+i*4,0,.19)
put(14,330,291,0,-1.35);let wreck=house(4,374,306,.67,-3.4);wreck.rotation.z=.91
for(let i=0;i<4;i++)spawn({harbor:true,passable:true,at:[1,-12+i*8,-.7,-28],color:[.86,.023,220],'fx/emit':{mist:.08,out:1.7,push:[1,.06,0],lasts:5}});for(let i=0;i<12;i++)put(17,0,0,0,12,1,'cape',true)
for(let i=0;i<135;i++){let x=20+r()*270,z=226+r()*58,d=bank(x,z);if(d>0&&d<2.6&&z<264)put(i%3,x,z,r()*6,h(x,z),2.5,"strand",true)}
for(let i=0;i<1100;i++){let x=-211+656*r(),z=-112+412*r();if(roadsD(x,z)<5||bank(x,z)<5||x>335&&z>122||z>239&&x>160||Math.abs(x)<60&&z<40)continue;put(i%3,x,z,r()*6,h(x,z)-.035,.63+r()*.87,'strand',true)}
for(let i=0;i<4800;i++){let x=r()*680-211,z=r()*410-130,d=bank(x,z);if(d<0||roadsD(x,z)<6||pathsD(x,z)<2.9||Math.abs(x)<70&&z<45||x>330&&z>110||x>285&&z< -38||z>244&&x>140)continue;if(x< -150||d<8&&i%6===0){put(3+i%3,x,z,r()*6,h(x,z),.31+r()*1.9,'strand',true)}else if(d>19&&z<237)put(21+i%3,x,z,r()*6,h(x,z),.7+r()*1.14,'cape',true);else put(i%3,x,z,r()*6,h(x,z),1.47,'strand',true)}
}
