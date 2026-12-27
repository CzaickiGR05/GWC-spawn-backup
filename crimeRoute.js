import {links,elevation} from './dcAtlas'
import {raycast} from 'lib/ray'
const {hypot:H,min,max,abs}=Math
// Use only 120m blocks that actually exist in both directions. No mission zones.
const paths=[],edges=new Set(),loops=[]
function edge(x,z,X,Z){return x+':'+z+':'+X+':'+Z}
for(let [u,w,U,W] of links){let L=H(U-u,W-w),dx=(U-u)/L,dz=(W-w)/L
 for(let j=0;j+120<=L;j+=120){let x=u+j*dx,z=w+j*dz,id=edge(x,z,x+120*dx,z+120*dz);if(edges.has(id))continue;edges.add(id);paths.push({x,z,dx,dz})}}
for(let {x,z,dx} of paths)if(dx&&edges.has(edge(x,z,x,z+120))&&edges.has(edge(x,z+120,x+120,z+120))&&edges.has(edge(x+120,z,x+120,z+120)))loops.push([x,z])
const rand=a=>a[Math.floor(Math.random()*a.length)]
function ground(x,z){let f=raycast([21,x,9.3,z],[0,-1,0],4);if(!f||f.y<5.94||f.y>6.33)return;return f.y+.005}
export function dispatchSite(a,last){let foot=[],road=[],pick=[]
 const ok=(x,z)=>{let d=H(a.x-x,a.z-z,a.y-7);return d>=92&&d<=215}
 if(ok(-300,96))pick.push(3)
 for(let {x,z,dx,dz} of paths){let u=x+60*dx,w=z+60*dz;if(!ok(u,w)&&H(a.x-u,a.z-w)>231||elevation(u,w)<5.94)continue
 for(let side of [-1,1]){let X=u+dz*13.08*side-8*dx,Z=w-dx*13.08*side-8*dz;if(ok(X,Z)&&elevation(X,Z)>5.94)foot.push({x:X,z:Z,dx,dz})}}
 for(let [x,z] of loops){let corners=[[x+3,z+3],[x+117,z+3],[x+117,z+117],[x+3,z+117]]
 for(let i=0;i<4;i++){let [u,w]=corners[i],[U,W]=corners[(i+1)%4],X=(u+U)/2,Z=(w+W)/2;if(!ok(X,Z))continue
 let dx=(U-u)/114,dz=(W-w)/114;road.push({x:X,z:Z,dx,dz,route:[1,2,3,4].map(j=>corners[(i+j)%4]),score:(a.x-X)*dx+(a.z-Z)*dz-abs((a.x-X)*dz-(a.z-Z)*dx)})}}
 if(foot.length)pick.push(1);if(road.length)pick.push(2)
 if(pick.length>1&&pick.includes(last))pick.splice(pick.indexOf(last),1)
 while(pick.length){let tier=rand(pick);pick.splice(pick.indexOf(tier),1)
 if(tier===3){let y=ground(-300,96);if(y)return {tier,x:-300,y,z:96,dx:1,dz:0,route:[[-243,117],[-243,3],[-357,3],[-357,117]]}}
 if(tier===2){road.sort((a,b)=>b.score-a.score);let item=rand(road.slice(0,4));return {...item,y:6.055,tier}}
 if(tier===1)for(let j=0;j<9;j++){let item=rand(foot),{x,z,dx,dz}=item,y=ground(x,z);if(!y||!ground(x+2*dx,z+2*dz)||!ground(x-2*dx,z-2*dz))continue
 if(!raycast([21,x-2*dx,6.93,z-2*dz],[dx,0,dz],4.5))return {...item,tier,y}}
 }
}
export function followRoad(m,route,drive,dt,cap,halt){let a=m.root.at,i=m.nextTurn||0,[x,z]=route[i],d=H(x-a.x,z-a.z),j=(i+1)%route.length,[u,v]=route[j],l=H(u-x,v-z)
 let cut=max(0,10-d);if(d<4.5||(a.x-x)*(u-x)+(a.z-z)*(v-z)>4*l)m.nextTurn=j
 let speed=min(cap,Math.sqrt(66+18*max(0,d-9)))
 drive(m,dt,x+cut*(u-x)/l,z+cut*(v-z)/l,speed,halt)
}
