import {sheets,swatches} from './skinCells'
// Rig faces -Z. Positive local X is the wearer's right, viewer's left.
export function wrapSkin(g,id,part){
 const sheet=sheets[id],legacy=sheet.length===2048,head=part===1,body=part===2,arm=part===3||part===6,left=part===4||part===6
 const w=head||body?8:arm&&id===1?3:4,d=head?8:4,h=head?8:12
 if(head)g.translate(0,8,0)
 if(legacy&&left)g.scale(-1,1,1)
 const limb=arm?40:0
 const [u,v]=head?[0,0]:body?[16,16]:left&&!legacy?[arm?32:16,48]:[limb,16]
 function layer(U,V,pad){
  function panel(x,y,W,H,point){
   for(let j=0;j<H;j++)for(let i=0;i<W;i++){
    let X=x+i,Y=y+j,c=swatches[sheet.charCodeAt(X+Y*64)-256]
    if(!c)continue
    const glow=id===4&&Y===12&&[9,10,13,14].includes(X)
    g.color(...c);g.emissive(...c,glow?1.45:.19)
    g.quad(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1))
   }
  }
  g.save();g.translate(0,-h/2,0);g.scale(1+pad*2/w,1+pad*2/h,1+pad*2/d);g.translate(0,h/2,0)
  const a=w/2,b=d/2
  panel(U,V+d,d,h,(i,j)=>[a,-j,b-i])
  panel(U+d,V+d,w,h,(i,j)=>[a-i,-j,-b])
  panel(U+d+w,V+d,d,h,(i,j)=>[-a,-j,i-b])
  panel(U+2*d+w,V+d,w,h,(i,j)=>[i-a,-j,b])
  panel(U+d,V,w,d,(i,j)=>[a-i,0,b-j])
  panel(U+d+w,V,w,d,(i,j)=>[a-i,-h,b-j])
  g.restore()
 }
 layer(u,v,0)
 if(head)layer(32,0,.5)
 else if(!legacy)layer(left?(arm?48:0):u,left?48:32,.25)
}
