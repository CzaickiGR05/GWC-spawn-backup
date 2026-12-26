import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='bool',shader=material()
export function mesh(m){build(m,g=>{
 g.metalness(.68).roughness(.26).color('#1a293f').lathe([[0,-.154],[.82,-.154],[.96,-.117],[.984,-.094],[.984,-.048],[.963,-.018],[.917,0],[0,0]],96)
 function hoop(r,y,b,tint,p){g.color(tint).emissive(tint,p).torus([0,y,0],[0,1,0],r,b,96)}
 hoop(.97,-.041,.014,'#68e5ff',2);hoop(.975,-.102,.009,'#92b8db',.38);hoop(.89,.001,.009,'#caf7ff',1.1);hoop(.79,.001,.004,'#73c6fa',.6);hoop(.61,.001,.003,'#789fca',.12)
 for(let i=0;i<96;i++){
 let major=i%8===0,c=i===0||i===1||i===95?'#ff625b':major?'#b0faff':'#6595bb'
 g.save().rotate(0,i*Math.PI/48,0).color(c).emissive(c,major?.95:.26).box([-.008,.001,major?.79:.839],[.008,.003,.865]).restore()
 }
})}
