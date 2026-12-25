import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,pointerEvents='none',shader=material()
export function mesh(m,l,t){build(m,g=>{
 let k=t.qHardware,B=(c,x,y,z,w,h,d,b=.003)=>g.color(c).box([x-w,y-h,z-d],[x+w,y+h,z+d],b),D='#18181c',L='#48312c',G='#d6994d',S='#aab6c0',T=(c,p,r)=>g.color(c).tube(p,r,8)
 if(k===1){ // leather attaché
  B(L,0,0,0,.235,.155,.061,.017);B(D,0,0,0,.236,.156,.006)
  for(let s of [-1,1]){B('#684537',0,0,s*.057,.226,.146,.007,.006);for(let i of [-1,1])B(D,i*.19,0,s*.064,.018,.152,.004)}
  g.metalness(.75).roughness(.27);for(let s of [-1,1]){B(G,s*.14,.155,0,.024,.009,.031);B(D,s*.14,.164,0,.011,.003,.008);B(G,s*.074,.158,0,.013,.014,.012);for(let i of [-1,1])B(G,s*.219,i*.141,0,.017,.015,.062,.009)}
  g.metalness(0);T(D,[[-.074,.166,0],[-.065,.201,0],[-.055,.207,0],[.055,.207,0],[.065,.201,0],[.074,.166,0]],.011)
 }else if(k===2){ // enamel radiant heater
  g.metalness(.6).roughness(.3);B('#456064',0,0,0,.29,.17,.114,.028);B(S,0,0,.098,.278,.16,.025,.019);B(D,0,0,.119,.265,.149,.009)
  for(let s of [-1,1]){B(D,.19*s,-.174,0,.046,.018,.084);T(S,[[s*.226,.17,0],[s*.21,.22,0],[s*.17,.23,0],[0,.23,0]],.012)}
  T(D,[[-.1,.23,0],[.1,.23,0]],.019);T(D,[[.285,-.12,0],[.42,-.12,.03],[.5,-.16,.15],[.68,-.15,.21],[.8,-.12,.19]],.008)
  g.save().emissive('#ff2908',6);for(let i=-1;i<2;i++){T('#ff6b22',[[-.24,.083*i,.136],[.24,.083*i,.136]],.015)}g.restore()
  for(let i=-10;i<=10;i++)T(S,[[.024*i,-.14,.125],[.024*i,-.13,.162],[.024*i,.13,.162],[.024*i,.14,.125]],.003)
 }else if(k===3){g.emissive('#ffb14e',5).color('#fff');for(let i=0;i<5;i++)g.cylinder([0,0,0],[.06*Math.sin(i*5),.06*Math.cos(i*5),-.025*i],.014,.001,6)}
 else if(k===4){ // arcing discharge with branching leaders
  for(let i=0;i<11;i++){
   let a=i*2.4,pts=[[0,.14,0]];for(let n=1;n<=19;n++){let d=n*.05*(5+i%4),w=.3*Math.sin(i+n*13.87);pts.push([d*Math.sin(a)+w,.11+(n===19?0:Math.abs(Math.sin(n*1.2+i))*(i%3===0?1.7:.37)),d*Math.cos(a)-w])}
   g.emissive(i%2?'#ff3506':'#8edeff',7);T(i%2?'#ff6a11':'#fff',pts,.014);T('#fff',[pts[7],pts[10].map(x=>x+.3),pts[13].map(x=>x+.5)],.007)
  }
 }else if(k===5){g.metalness(.84).color(G).cylinder([0,0,0],[0,.019,0],.005,.005,10)}else if(k===6){B(D,0,0,0,.011,.051,.016);B('#393e47',0,-.051,0,.013,.006,.018)}
})}
