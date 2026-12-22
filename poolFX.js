import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u8',pointerEvents='none',shader=material()
export function mesh(m,l,t){build(m,g=>{
 let k=t.poolFX,white=[.99,.015,75],fire=[.86,.145,61],light=[.81,.12,210],red=[.56,.23,19],violet=[.64,.25,306]
 function glow(a,n){g.color(...a);g.emissive(...a,n)}
 if(k===1){glow(white,5);g.sphere([0,0,0],[.04,.04,.066],10);glow(fire,4);for(let s=0;s<7;s++){let a=s*2.69;g.cylinder([0,0,0],[.086*Math.cos(a),.086*Math.sin(a),-.06-.044*s],.016,0,6)}}
 if(k===2||k===3){glow(k===2?light:violet,3);g.sphere([0,0,0],[.016,.016,.12],8)}
 if(k===4){for(let a=0;a<2;a++){
  glow(a?red:white,a?1.6:2.7);let tr=[];for(let n=0;n<25;n++){let b=(n-12)*.093;tr.push([1.52*Math.sin(b),a*.035,-1.48*Math.cos(b)])}g.tube(tr,tr.map((_,n)=>.001+(a?.014:.008)*Math.sin(n*.131)),5)
 }}
 if(k===5){for(let a=0;a<3;a++){
  glow(a===1?red:violet,3.5);let tr=[];for(let n=0;n<=120;n++){let b=n*Math.PI/60,r=1-.053*a;tr.push([r*Math.sin(b),.13*Math.sin(b*19+a)+.045*Math.cos(b*41)+.17*a,r*Math.cos(b)])}g.tube(tr,.008,5)
 }}
})}
export function sparks(at,cosmic=false){let [space,x,y,z]=at,n=cosmic?64:19
 for(let i=0;i<n;i++){
  let b=i*2.4,r=cosmic?2:.23,a=cosmic?.14+i%9*.069:.8+Math.sin(i*29)*.6,s=cosmic?18+i%11:3+i%4,h=.25+(i%8)*.19
  let o=spawn({poolFX:cosmic?3:2,at:[space,x+Math.sin(b)*r,y+(cosmic?.18:h-.65),z+Math.cos(b)*r],passable:true,rotation:[a,b+Math.PI,0],size:cosmic?[2,2,5]:[.65,.65,.9],ends:time.now+(cosmic?.68:.16)+i%5*.022})
  o.spark=[s*Math.sin(b),s*a,s*Math.cos(b)]
 }
}
export function step(t,dt){if(t.spark){let u=t.spark;t.at.x+=dt*u[0];t.at.y+=dt*u[1];t.at.z+=dt*u[2];u[1]-=dt*(t.poolFX===3?26:14);t.size.z*=Math.exp(-dt*4)}else if(t.poolFX===5){let r=1+35*(1-(t.ends-time.now)/.76);t.size=[r,1,r]}}
