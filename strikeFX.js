import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema={shape:'u8',speed:'vec3f',life:'f32'},local=true
export const shader=material()
export function mesh(m,l,t){build(m,g=>{
 let k=t.strikeFX.shape
 if(k===1)g.emissive(.9,.16,65,6)
 if(k===2||k===3){let prev,first;for(let i=0;i<=18;i++){let a=i*Math.PI/9,r=k===2?.5:.42+.066*Math.sin(i*14),s=k===2?.465:0,row=i===18?first:[r,s].map(u=>[u*Math.cos(a),u*Math.sin(a),0]);if(i===0)first=row;else if(k===2)g.quad(prev[0],row[0],row[1],prev[1]);else g.tri(prev[0],row[0],row[1]);prev=row}return}
 const a=[-.5,-.3,0],b=[.43,-.38,0],c=[.1,.5,0],d=[0,0,.56],e=[.12,0,-.44];for(let [p,q] of [[a,b],[b,c],[c,a]]){g.tri(p,q,d);g.tri(q,p,e)}
})}
export function step(t,dt){let f=t.strikeFX,u=f.speed,timeLeft=t.ends-time.now
 if(f.shape===2){t.size.x=t.size.y=.15+1.7*(f.life-timeLeft);return}
 if(f.shape===3)return
 t.at.x+=dt*u.x;t.at.y+=dt*u.y;t.at.z+=dt*u.z;u.y-=13*dt;if(!f.shape)t.rotation.x+=dt*10
 if(timeLeft<.14){let d=Math.max(0,timeLeft/(timeLeft+dt));t.size.x*=d;t.size.y*=d;t.size.z*=d}
}
