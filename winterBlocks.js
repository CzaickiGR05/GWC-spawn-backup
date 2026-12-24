import {routes,gap} from './lanes'
import {hill,stops} from './falls'
import {block} from './eastBlocks'
export function neighborhoods(add,box,detailAt,cream,green){
let homes=[],seed=32
function ok(x,z){return hill(x,z)===4&&Math.abs(x+600)+Math.abs(z)>106&&!stops.some(([,a,b])=>Math.abs(x-a)<52&&Math.abs(z-b+13)<57)&&gap(x,z)>20}
for(let r of routes){if(r[0][0]>0||r.length<6)continue;let dist=0;for(let i=1;i<r.length;i++){let [x,z]=r[i],[a,b]=r[i-1],l=Math.hypot(x-a,z-b);dist+=l;if(dist<27)continue;dist=0;for(let side of [-1,1]){let u=(x-a)/l*side,v=(z-b)/l*side;let X=x+v*23,Z=z-u*23;seed=(seed*16807)%2147483647;if(Math.hypot(X+804,Z-30)<33||Math.hypot(X+513,Z+34)<36||!ok(X,Z)||homes.some(([h,k])=>(h-X)**2+(k-Z)**2<625))continue;homes.push([X,Z]);let rot=Math.atan2(-v,u);add(X,0,Z,{maple:seed%21,rotation:[0,rot,0]});box(X,0,Z,12,seed%3?6.5:3.55,9,cream,0,true,rot).size=[11.9,seed%3?6.5:3.55,9];let tx=X+u*11-v*6,tz=Z+v*11+u*6;if(gap(tx,tz)>10)box(tx,0,tz,5,7+seed%6,5,green,5,false);}}}
for(let x=330;x<1020;x+=60)for(let z=-210;z<=330;z+=60){if((Math.abs(x-600)<60&&Math.abs(z+170)<67)||hill(x,z)!==4||gap(x,z)<26||stops.some(([,a,b])=>Math.abs(x-a)<63&&Math.abs(z-b+24)<62))continue;block(x,z,add,box,detailAt)}
}
