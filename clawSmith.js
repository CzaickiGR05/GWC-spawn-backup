// The back of each hand has three sockets. Blade vertices stay in hand space:
// y=-.112 is the moving root shared by the original sheathing animation.
export function claws(g,cut,{s,M,A,line,loft,paint}){
 for(let j=-1;j<=1;j++){
  let z=j*.04
  line(cut===13?[.674,.068,72]:M,[[s*.045,-.034,z*.8],[s*.057,-.116,z]],[.008,.014],12)
  g.flat()
  if(cut===13){loft(A,[[-.499,.001,.001,z*2,s*.031],[-.415,.013,.009,z*1.81,s*.068],[-.392,.018,.011,z*1.78,s*.063],[-.34,.012,.008,z*1.66,s*.079],[-.29,.021,.011,z*1.56,s*.074],[-.25,.014,.01,z*1.4,s*.082],[-.176,.018,.013,z*1.21,s*.065],[-.108,.011,.011,z,s*.057]],6)}else if(cut===3){
   // Broad, flaring cleavers. The ridge and edge converge at a chisel tip.
   loft(A,[[-.494,.034,.0008,z*2.1,s*.069],[-.49,.037,.003,z*2.09,s*.069],[-.457,.033,.006,z*2.03,s*.07],[-.36,.019,.006,z*1.66,s*.065],[-.205,.012,.005,z*1.3,s*.057],[-.108,.009,.004,z,s*.057]],6)
  }else if(cut===9){
   // Paired ion envelope and white spine. The envelope carries its own material tag.
   const fan=w=>[[-.538+Math.abs(j)*.025,.0002,.0002,z*2.18,s*.046],[-.435,.013*w,.009*w,z*1.9,s*.066],[-.24,.017*w,.012*w,z*1.38,s*.072],[-.108,.009*w,.007*w,z,s*.057]]
   loft(A,fan(.52),6);g.emissive(.7,.22,340,.24);loft(A,fan(1.3),8);g.emissive(0,0,0,0)
  }else if(cut===10){
   loft(A,[[-.54,.0001,.0001,z*2.22,s*.016],[-.486,.013,.004,z*2.06,s*.046],[-.432,.015,.006,z*1.91,s*.063],[-.29,.016,.007,z*1.55,s*.081],[-.108,.01,.004,z,s*.057]],4)
   for(let n=0;n<7;n++){
    let u=n/6,y=-.478+.298*u,x=u<.16?.05+u*.124:.075-.013*u,z0=z*(2.04-u*.91)
    let a=[s*x,y,z0],b=[s*(x-.039),y+.073,z0-.08*z],c=[s*(x-.004),y+.056,z0-.16*z],e=[s*(x-.011),y+.041,z0-.11*z+.0045],f=[e[0],e[1],e[2]-.009]
    paint(A);g.tri(a,b,e);g.tri(e,b,c);g.tri(a,f,b);g.tri(f,c,b);g.tri(a,e,c);g.tri(c,f,a)
   }
  }else loft(A,[[-.515+Math.abs(j)*.018,.0001,.0001,z*1.95,s*.042],[-.472,.007,.003,z*1.88,s*.057],[-.364,.011,.004,z*1.65,s*.073],[-.23,.011,.004,z*1.34,s*.074],[-.108,.009,.004,z,s*.057]],4)
  g.smooth(1.08)
 }
}
