import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8', local=true, pointerEvents='none', shader=material({}, {},0)
export function mesh(m,l,t){const mode=t.colliderShift;if(!mode)return;build(m,g=>{
 const pt=(a,r,y)=>[Math.sin(a)*r,y,Math.cos(a)*r]
 for(let i=0;i<2;i++){
 const hue=i?67:194
 g.color(.94,.11,hue);g.emissive(.91,.14,hue,3.6)
 if(mode===1){
 let line=[],width=[]
 for(let j=0;j<=48;j++){let u=j/48;line.push(pt(i*Math.PI+u*4.9,.47+.045*Math.sin(u*6.28),u-.5));width.push(.001+.018*Math.sin(u*Math.PI)**1.5)}
 g.tube(line,width,6)
 for(let j=0;j<18;j++){let y=(j*7%19)/19-.5,a=i*Math.PI+j*2.39,r=.44+.18*(j%6)/6;g.cylinder(pt(a,r,y),pt(a+.07,r,y+.035+(j%3)*.018),.008,.001,5)}
 }else for(let j=0;j<4;j++)g.tube(Array.from({length:14},(_,k)=>pt((i*4+j)*.785+k*.054,.49,0)),.005,5)
 }
 },{},{},l)}
let active=null
function clear(){if(active)for(const b of active.bits)destroy(b);active=null}
export function reveal(stage=false,preview=false){
 clear();active={stage:!!stage,age:0,duration:preview?.42:.72,bits:[]}
}
on('frame',(_,dt)=>{
 const s=active;if(!s)return
 const p=mainCamera?.eye?.own;if(!p?.at)return clear()
 const room=p.fittingRoom||p.prismStage,stage=s.stage||!!p.prismStage
 if(stage&&!room)return clear()
 let a=p.at,h=stage?room.i:p.voyage.hero
 if(!stage&&a.space===2){if((s.wait=(s.wait||0)+dt)>1)clear();return}
 const height=h===11?3.05:h===12?2.6:h===16?2.24:h===2?1.12:h===17?2:1.86
 const width=h===2?2.15:h===11?2.45:h===12?1.97:h===16?1.6:1.23
 const y=stage?60:a.y-p.size.y*.5,at=dy=>stage?[5,0,y+dy,0]:[a.space,a.x,y+dy,a.z]
 if(!s.bits.length)for(let i of [1,2,0])s.bits.push(spawn({at:at(.1),size:[.01,.01,.01],rotation:[0,0,0],passable:true,colliderShift:i,...(!i?{color:[.87,.13,191],'light/lamp':{range:3.8,intensity:0,castShadow:false}}:{})}))
 let u=s.age/s.duration;s.age+=dt;if(u>=1)return clear()
 const [helix,ring,lamp]=s.bits,fade=Math.min(1,(1-u)*3),r=width*(.86+.25*Math.sin(u*3.14))*fade,high=height*(.84-.7*u*u),rise=height*(.32+.84*u)
 helix.at=at(rise);helix.size=[r,high,r];helix.rotation.y=u*6.8
 let radius=width*(.55+1.24*(1-(1-u)**3));ring.at=at(.048);ring.size=[radius,.6*fade,radius];ring.rotation.y=-u*2.7
 lamp.at=at(Math.max(.46,rise));lamp.light.lamp.intensity=(stage?3:6)*(1-u)**2
})
