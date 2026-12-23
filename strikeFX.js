import {build,material} from 'lib/mesh'
import {level} from 'lib/water'
export {attributes} from 'lib/mesh'
export const schema={shape:'u8',speed:'vec3f',life:'f32'},local=true
export const shader=material()
export function mesh(m,l,t){build(m,g=>{
 const k=t.strikeFX.shape
 if(k===2)return
 if(k===1)g.emissive(.94,.14,68,4)
 if(k===3){
  // chipped outer edge, bruised lip, dark centre
  let first,prev
  for(let i=0;i<=32;i++){
   let a=i*Math.PI/16,outer=.38+.062*Math.sin(i*14)+.055*Math.cos(i*2.1),r=.21+.025*Math.cos(i*8),row=i===32?first:[outer,r,.14].map((v,j)=>[v*Math.cos(a),v*Math.sin(a),j*.12]);if(!i)first=row;else{
    g.color(null);g.quad(prev[0],row[0],row[1],prev[1]);g.color(.25,.02,54);g.quad(prev[1],row[1],row[2],prev[2]);g.color(.093,.01,61);g.tri(prev[2],row[2],[0,0,.25])
   }prev=row
  }return
 }
 if(k===4){g.roughness(.05);g.emissive(.81,.025,210,.38);let prev;for(let i=0;i<=6;i++){
  let row=[],a=i*Math.PI/6;for(let j=0;j<8;j++)row.push([.5*Math.sin(a)*Math.cos(.785398*j),.5*Math.sin(a)*Math.sin(.785398*j),.5*Math.cos(a)])
  if(prev)for(let j=0;j<8;j++){let b=(j+1)%8;g.quad(prev[j],prev[b],row[b],row[j])}prev=row
 }return}
 if(k===5){g.roughness(.08);g.metalness(.45)}
 const a=[-.5,-.3,-.12],b=[.43,-.38,.22],c=[.1,.5,0],d=[0,0,.56],e=[.12,0,-.44];for(let [p,q] of [[a,b],[b,c],[c,a]]){g.tri(p,q,d);g.tri(q,p,e)}
})}
export function step(t,dt){let f=t.strikeFX,u=f.speed,left=t.ends-time.now
 if(f.shape===2){t.at.y+=u.y*dt;return}
 if(f.shape===3)return
 let wet=f.shape===4,drag=Math.exp(-dt*(wet?1.65:f.shape===1?3:1.2))
 u.x*=drag;u.z*=drag;u.y=u.y*drag-10*dt;t.at.x+=dt*u.x;t.at.y+=dt*u.y;t.at.z+=dt*u.z
 if(wet||f.shape===1){t.rotation.x=-Math.atan2(u.y,Math.hypot(u.x,u.z));if(wet&&u.y<0&&t.at.y<level(t.at.space,t.at.x,t.at.z)){
 if(t.size.x>.016&&Math.abs(u.x)+Math.abs(u.z)>1.65&&Math.random()<.32){let a=t.at;spawn({strikeFX:{shape:2,speed:[0,-1.4,0],life:.09},at:[a.space,a.x,a.y+.055,a.z],size:[.13,.13,.13],passable:true,'water/wake':{wide:.13},ends:time.now+.09})}
 destroy(t);return}}
 else {t.rotation.x+=dt*16;t.rotation.y+=dt*8}
 if(left<=0){destroy(t);return}
 if(left<.13&&dt>0){let d=left/(left+dt);t.size.x*=d;t.size.y*=d;t.size.z*=d}
}
