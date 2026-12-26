import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=3,pointerEvents='none',shader=material({}, {},0)
export function mesh(m,l,t){const k=t.lastGear;if(!k)return
 build(m,g=>{
 const silver='#cedcee',blue='#2a3442',brass='#e3ad54',gold='#ffbe11',black='#15191c'
 function paint(c){return g.color(c).roughness(c===silver?.19:.36).metalness(c===gold||c===black?0:c===silver?.64:.78)}
 function box(c,x,y,z,a,b,d){paint(c).box([x-a/2,y-b/2,z-d/2],[x+a/2,y+b/2,z+d/2],Math.min(a,b,d,.024)*.2)}
 if(k===1){
  function ring(c,a,b,r,s=r){paint(c).cylinder([a,0,0],[b,0,0],r,s,28)}
  paint(silver).save().rotate(0,0,-Math.PI/2).lathe([[0,-.494],[.095,-.49],[.123,-.473],[.133,-.444],[.133,.263],[.13,.301],[.12,.334],[.099,.36],[.066,.377],[.048,.386],[.048,.399],[0,.4]],32).restore()
  ring(black,-.5,-.437,.137);ring(blue,-.451,-.446,.139)
  for(let a of [-.324,.156]){ring(blue,a-.012,a+.108,.134);ring(gold,a,a+.096,.135);ring(black,a+.019,a+.026,.136)}
  ring(brass,.394,.43,.042);ring(blue,.43,.493,.028)
  paint(brass).cylinder([.46,-.05,0],[.46,.074,0],.023,.022,14)
  paint(black).cylinder([.46,.064,0],[.46,.099,0],.041,.04,16)
  for(let i=0;i<10;i++){let u=i*.62832;box(blue,.46+.039*Math.cos(u),.082,.039*Math.sin(u),.01,.036,.01)}
  paint(brass).cylinder([.46,0,0],[.46,0,.052],.027,.027,16);paint(black).cylinder([.46,0,.052],[.46,0,.054],.016,.016,16)
 }else if(k===2){ // sprung steel clip
  for(let d of [-1,1]){box(blue,d*.019,0,0,.005,.057,.044);box(silver,d*.016,.026,0,.009,.004,.044)}box(blue,0,0,.02,.04,.057,.004)
 }else if(k===3){ // M1 fittings over the existing walnut rifle
  box(blue,0,.049,-.512,.045,.052,.125);paint(blue).cylinder([0,.048,-.565],[0,.048,-.697],.015,.014,16)
  for(let d of [-1,1]){box(blue,.017*d,.114,-.677,.006,.041,.031);box(blue,.022*d,.125,.014,.009,.039,.055)}
  paint(blue).torus([0,.137,.013],[0,0,1],.01,.004,16)
  paint(black).tube([[0,.001,.29],[0,-.079,.176],[0,-.114,-.127],[0,-.061,-.401],[0,.013,-.49]],.01,7)
 }
 },{},{},l)
}
