import {inverse} from './puncture'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,pointerEvents='none',shader=material()
const kinds=['wood','stone','glass','road','metal','grass','sand'],width=[.126,.149,.31,.132,.094,.154,.168]
export function scar(m,h){
 let {x,y,z,nx,ny,nz,thing:t}=h,k=kinds.indexOf(m)
 if(k<0||!Number.isFinite(nx+ny+nz)||t?.broken)return
 let host=h.space||1
 if(t?.at&&t.rotation&&!t.at.parent){host=t;[x,y,z]=inverse(t.rotation,x-t.at.x,y-t.at.y,z-t.at.z);[nx,ny,nz]=inverse(t.rotation,nx,ny,nz)}
 let d=width[k]*(h.forceScale||1)*(.89+.22*Math.random()),roll=k===0?.32*(Math.random()-.5):Math.random()*6.28
 spawn({scars:k,at:[host,x+nx*.002,y+ny*.002,z+nz*.002],rotation:[-Math.atan2(ny,Math.hypot(nx,nz)),Math.atan2(nx,nz),roll],size:[d,d,d],ends:time.now+(k>4?32:155),passable:true})
}
export function mesh(m,l,t){build(m,g=>{
 let k=t.scars,glass=k===2,wood=k===0,lip=[[.71,.097,68],[.76,.011,78],[.91,.031,216],[.55,.015,83],[.78,.015,232],[.43,.07,75],[.69,.073,73]][k]
 function at(i,r,z){let a=i*Math.PI/16,f=r*(glass?.33:1)*(1+.12*Math.sin(i*42)+.073*Math.sin(i*76));return [f*Math.cos(a),f*Math.sin(a),z]}
 for(let i=0;i<32;i++){
 let j=(i+1)%32,a=at(i,.13,.008),b=at(j,.13,.008),c=at(i,.221,.026),d=at(j,.221,.026)
 g.color(k>=5?.28:.085,.011,60);g.tri([0,0,.006],a,b);g.color(.29,.041,63);g.quad(a,b,d,c);g.color(...lip);g.quad(c,d,at(j,.34,.001),at(i,.34,.001))
 if(glass&&i%3===0){let p=at(i,.31,.006);for(let n=1;n<5;n++){let q=at(i+(n%2)*.47,.31+n*(.19+.075*Math.cos(i)),.006);g.quad(p,[p[0]+.005,p[1]+.004,.006],[q[0]+.005,q[1]+.004,.006],q);p=q}}
 if(wood&&i%3===1)g.tri(c,d,[c[0]*.93,Math.sign(c[1])*(.32+.17*Math.abs(Math.cos(i))),.004]);else if(!glass&&i%4===1)g.tri(c,d,at(i,.422,.002))
 }
})}
