import {sites,roads,height,deckHeight,clearance,zoneAt} from './atlas007'
const {floor,sin,cos,hypot,abs,PI}=Math,zone=['scotland','alps','riviera','istanbul','udaipur','jungle','saigon','ocean']
export function reserve(x,z,p){return Math.abs(x+888)<65&&z>707&&z<855||Math.abs(x+2298)<72&&z>1024&&z<1181||sites.some(([,a,b],i)=>abs(x-a)<p+(i===2?107:i===28?102:i===6?133:65)&&abs(z-b+(i===28?75:i===6?127:34))<p+(i===28?249:i===6?184:59))}
// The skyline, planting and street collision have different lifetimes. Keep
// the original lot survey (including its RNG state at the first tree).
export const survey=new Map()
export function lotsAt(X,Z){let key=X*1024+Z,old=survey.get(key);if(old)return old
 let seed=10000000+(X+198)*14713+(Z+105)*7331,R=()=>((seed=seed*16807%2147483647)/2147483647),lots=[]
 for(let k=0;k<16;k++){let x=X*112+k%4*28+14,z=Z*112+floor(k/4)*28+14,y=height(x,z),b=zone.indexOf(zoneAt(x,z));if(y<3||y>159||reserve(x,z,13))continue
 let d=clearance(x,z),urban=b===3||b===6||b===4||b===5&&x< -1260&&x> -1840&&z<1050||b===2;if(d<23||d>(urban?147:54)||R()>(urban?.87:.27))continue
 let yaw=0,best=Infinity;for(let j=0;j<12;j++){let a=j*PI/6,q=clearance(x+16*sin(a),z+16*cos(a));if(q<best){best=q;yaw=a}}
 if([[-9,9],[9,9],[9,-9],[-9,-9]].some(([a,c])=>abs(y-height(x+a,z+c))>2.2))continue
 let n=floor(R()*4);if(b===6){let r=Math.round(yaw/(PI/2))*PI/2;lots.push([x,z,y,r,100+(x*7+z*11+13*n+98763)%24])}else lots.push([x,z,y,yaw,b*4+n])}
 // The sides of the square face inward. Leave room for the arch and the lanes behind it.
 function row(dx,dz,r,index){let x=1584+dx,z=480+dz;if(floor(x/112)===X&&floor(z/112)===Z)lots.push([x,z,height(x,z),r,index+100])}
 for(let s of [-1,1])for(let j=0;j<4;j++)row(s*52,1-25*j,-s*PI/2,11+j*2+s)
 row(-54,-102,0,32)
 for(let i=-1;i<=1;i++)row(i*25,-97,0,6+i)

 let data={seed,lots};survey.set(key,data);return data}
const cache=new Map()
function occupied(x,z){return lotsAt(floor(x/112),floor(z/112)).lots.some(([a,b])=>abs(a-x)<1&&abs(b-z)<1)}
export function plans(X,Z){let key=X*1024+Z;if(cache.has(key))return cache.get(key)
 let out=[];cache.set(key,out)
 for(let i=0;i<16;i++){
 let x=112*X+14+i%4*28,z=112*Z+14+floor(i/4)*28,y=height(x,z),d=clearance(x,z),b=zone.indexOf(zoneAt(x,z))
 if(y<3||d>138||reserve(x,z,14)||!(b===2||b===3||b===4||b===6||b===5&&x< -1250&&x> -1850&&z<1050||Math.hypot(x+1902,z+318)<240))continue
 let house=occupied(x,z),near=0
 for(let [a,c] of [[28,0],[-28,0],[0,28],[0,-28]])if(occupied(x+a,z+c))near++
 if(!house&&!near&&d>28)continue
 let slope=0,min=999;for(let u of [-13,0,13])for(let v of [-13,0,13]){slope=Math.max(slope,abs(y-height(x+u,z+v)));min=Math.min(min,clearance(x+u,z+v))}
 if(slope>3.3)continue
 let seed=abs(x*13+z*31+floor(x/28)*17),lot=!house&&min>10&&slope<.96&&d<78&&near>=1&&seed%5!==0,cars=[]
 if(lot){for(let k=-3;k<=3;k++)for(let sign of [-1,1]){if(((k+4)*7+seed+sign*7)%11<5)continue
 let u=k*2.85,v=sign*6.25;if(abs(height(x+u,z+v+2)-height(x+u,z+v-2))<.16)cars.push([u,v,sign>0?0:PI,(seed+k*3+sign+8)%4])}}
 out.push({x,z,lot,cars,b,house,d})
 }return out}
