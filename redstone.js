import {pavement} from './chassis'
import {raycast} from 'lib/ray'
export const schema={bend:'f32',slope:'f32',bank:'f32',distance:'f32',reach:'f32'},local=true,pointerEvents='none',bounds=6
export const attributes={ore:'float32x4'}
// Each tile is two metres. Extrude only exposed edges of the supplied pixels.
export function mesh(m){
 const rows=[[0, 0, 10790052, 6842472, 13205531, 0, 0, 0, 0, 0, 0, 13207581, 6842472, 10790052, 0, 0], [0, 8480576, 10790052, 6842472, 13207581, 13893890, 8996392, 10780746, 11888446, 10048052, 13893890, 13207581, 6842472, 10790052, 8480576, 0], [0, 5391144, 10790052, 6842472, 14462505, 11207425, 7418398, 6573866, 6573866, 4996389, 11207425, 14462505, 6842472, 10790052, 5391144, 0], [0, 0, 10790052, 6842472, 14462505, 0, 0, 13893890, 10485762, 0, 0, 14462505, 6842472, 10790052, 0, 0], [0, 0, 10790052, 6842472, 14462505, 0, 0, 10485762, 11207425, 0, 0, 14462505, 6842472, 10790052, 0, 0], [0, 8480576, 10790052, 6842472, 14462505, 13893890, 8875333, 11307090, 9335612, 8338464, 13893890, 14462505, 6842472, 10790052, 8480576, 0], [0, 5391144, 10790052, 6842472, 15974698, 11207425, 4996389, 7877916, 6573866, 7877916, 11207425, 15974698, 6842472, 10790052, 5391144, 0], [0, 0, 10790052, 6842472, 15974698, 0, 0, 9568258, 10485762, 0, 0, 15974698, 6842472, 10790052, 0, 0], [0, 0, 10790052, 6842472, 15974698, 0, 0, 10485762, 11207425, 0, 0, 14462505, 6842472, 10790052, 0, 0], [0, 8480576, 10790052, 6842472, 15974698, 13893890, 10048052, 9335612, 9335612, 11493688, 13893890, 15974698, 6842472, 10790052, 8480576, 0], [0, 5391144, 10790052, 6842472, 15974698, 11207425, 7155228, 5981733, 6573866, 8338464, 11207425, 14462505, 6842472, 10790052, 5391144, 0], [0, 0, 10790052, 6842472, 14462505, 0, 0, 10485762, 13893890, 0, 0, 14462505, 6842472, 10790052, 0, 0], [0, 0, 10790052, 6842472, 14462505, 0, 0, 11207425, 9568258, 0, 0, 13207581, 6842472, 10790052, 0, 0], [0, 8480576, 10790052, 6842472, 13207581, 13893890, 10048052, 11307090, 11307090, 10442541, 13893890, 14462505, 6842472, 10790052, 8480576, 0], [0, 5391144, 10790052, 6842472, 13207581, 11207425, 7155228, 7164719, 6573866, 8338464, 11207425, 14462505, 6842472, 10790052, 5391144, 0], [0, 0, 10790052, 6842472, 13207581, 0, 0, 0, 0, 0, 0, 13205531, 6842472, 10790052, 0, 0]]
 const linear=n=>Math.pow(n/255,2.2)
 const height=(x,z)=>{if(x<0||x>15||!rows[(z+16)%16][x])return 0;return (x>=2&&x<=4||x>=11&&x<=13)?.082:(x>=5&&x<=10?.059:.046)}
 for(let z=0;z<16;z++)for(let x=0;x<16;x++){
 let h=height(x,z);if(!h)continue
 let rgb=rows[z][x],r=rgb>>16,g=(rgb>>8)&255,b=rgb&255
 function quad(a,b1,c,d){for(let [i,y,j] of [a,b1,c,a,c,d])m.vertex((x+i-8)/8,y,(z+j-8)/8,linear(r),linear(g),linear(b),g<8?1:0)}
 let A=[0,h,0],B=[1,h,0],C=[1,h,1],D=[0,h,1];quad(A,D,C,B)
 for(let [a,e,i,j] of [[A,B,0,-1],[B,C,1,0],[C,D,0,1],[D,A,-1,0]]){let y=height(x+i,z+j);if(y<h)quad(a,e,[e[0],y,e[2]],[a[0],y,a[2]])}
 }}
export const shader=`struct VertexOutput{at:vec3f,ore:vec4f,live:f32}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let z=v.at.z;let d=abs(z+redstone_distance(k));let w=1.-smoothstep(redstone_reach(k)-3.6,redstone_reach(k),d);
 let x=v.at.x;let y=v.at.y+redstone_slope(k)*z+redstone_bank(k)*x-.105*(1.-w);
 return VertexOutput(toWorld(vec3f(x,y,z-x*z*redstone_bend(k)),k),v.ore,w);
}
fn keep(c:VertexOutput)->bool{return c.live>.002;}
fn fragment(c:VertexOutput)->Lit{let ink=c.ore.rgb;let ember=c.ore.w*c.live;return Lit(ink,c.at,c.normal,.7,0.,ink*.19+vec3f(3.3,.028,.009)*ember*(.46+ink.r));}`
const {sin,cos,hypot,abs,min,max}=Math
function ground(t,x,z){let h=pavement(x,z,t.at.y),hit=raycast([t.at.space,x,h+.65,z],[0,-1,0],1.24,o=>o===t||!!o.player||o.motorArt!==undefined||o.rolling!==undefined||o.pedestrian);return hit&&abs(hit.y-h)<.48?hit.y:h}
function lay(t,dt){let b=t.at,a=t.rotation.y,c=cos(a),s=sin(a),r=t.powerPath??={tiles:[],x:b.x,z:b.z,a,turn:0,phase:0,age:0}
 let travel=-(b.x-r.x)*s-(b.z-r.z)*c,da=Math.atan2(sin(a-r.a),cos(a-r.a))
 if(r.age>1&&r.x===b.x&&r.z===b.z&&a===r.a)return
 r.age+=dt;r.phase=(r.phase+travel)%2;r.x=b.x;r.z=b.z;r.a=a
 let curve=abs(travel)>.001?max(-.135,min(.135,-da/travel)):0
 r.turn+=(curve-r.turn)*(1-Math.exp(-dt*6))
 let k=r.turn,prev
 for(let i=-6;i<=7;i++){
 let d=i*2+r.phase-1,u=k*d,X=abs(k)<.00001?0:(1-cos(u))/k,Z=abs(k)<.00001?d:sin(u)/k,x=b.x+c*X+s*Z,z=b.z-s*X+c*Z
 let edge={x,z,y:ground(t,x,z)}
 if(prev){let j=i+5,p=r.tiles[j],mid=d-1,yaw=a+k*mid,at=[b.space,(x+prev.x)/2,(edge.y+prev.y)/2+.006,(z+prev.z)/2],rotation=[0,yaw,0],redstone={slope:(edge.y-prev.y)/2,bank:0,bend:k,distance:mid,reach:min(9.8,r.age*15)}
 if(!p?.at){r.tiles[j]=p=spawn({at,rotation,redstone,passable:true});p.cart=t}else{p.at=at;p.rotation=rotation;p.redstone=redstone}}
 prev=edge
 }}
export function step(dt){if(!mainCamera?.at)return;let a=mainCamera.at
 for(let p of having('redstone'))if(!p.cart?.at||p.cart.ruined||p.cart.at.space!==a.space||hypot(a.x-p.cart.at.x,a.z-p.cart.at.z)>95){if(p.cart?.at)p.cart.powerPath=null;destroy(p)}
 for(let t of having('motorArt','at'))if(t.motorArt===40&&!t.ruined&&t.at.space===a.space&&!t.coaster&&[1,4,7,9,10].includes(a.space)&&hypot(t.at.x-a.x,t.at.z-a.z)<94)lay(t,dt)
}
