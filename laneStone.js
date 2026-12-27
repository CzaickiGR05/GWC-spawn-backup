import {lane} from './ridgeDrive'
export function drive(g,{C,p,iron,lamp,box:b,S}){
 // Manor T: close the missing quadrant and taper into the single lane.
 g.save();g.translate(180,0,60)
 C('#545967','tarDC');b(0,-.34,0,24,.402,24)
 for(let side of [-1,1]){
  let prev
  for(let j=0;j<=16;j++){
   let t=j/16,x=-23+11*t,z=-.85*(1-t)+side*(2.54+1.25*t+8.21*t*t*t),v=[x,.077,z]
   if(prev){C('#535864','tarDC');g.quad(prev,v,[x,.077,0],[prev[0],.077,0]);C('#928679',S);g.hull([prev,v].flatMap(([X,Y,Z])=>[0,1].flatMap(u=>[-.42,.205].map(h=>[X-u*.32,h,Z+side*u*.48]))))}prev=v
  }
 }
 C('#8c8176',S);b(0,-.15,13,24,.33,2.96);b(0,.05,11.72,24,.18,.45)
 C('#e7e3d9');for(let i=-4;i<=4;i++)b(-12,.086,i*.92,.29,.015,.58)
 g.quad([-17,.091,-1.22],[-17,.091,1.22],[-16.74,.091,1.07],[-16.74,.091,-1.07]);for(let s of [-1,1])g.quad([-17,.091,s*1.22],[-14.6,.091,0],[-15.04,.091,0],[-17,.091,s*.96])
 C('#ffc235');for(let s of [-1,1])for(let j=0;j<16;j++){let f=(i,w)=>[12-(12+s*.18+w)*Math.cos(i*Math.PI/32),.08,-12+(12+s*.18+w)*Math.sin(i*Math.PI/32)];g.quad(f(j,-.07),f(j,.07),f(j+1,.07),f(j+1,-.07))}
 g.restore()
 function at(a,w,h){return [a.x+w*a.u,a.h+h,a.z+w*a.v]}
 for(let i=1;i<lane.length;i++){
 let a=lane[i-1],q=lane[i];if(a.x>160)continue;C('#706864','tarDC');g.quad(at(a,-a.w,.12),at(a,a.w,.12),at(q,q.w,.12),at(q,-q.w,.12))
 // Continuous stone bed below the crown, including the outside of bends.
 C('#574c46',S);g.hull([a,q].flatMap(e=>[-1,1].flatMap(s=>[at(e,s*(e.w+.32),.09),at(e,s*(e.w+.66),-1.72)])))
 for(let s of [-1,1]){
 let w=s*a.w,v=s*q.w;C(i%3?'#a49582':'#847c76',S);g.hull([a,q].flatMap(e=>[0,.38].flatMap(m=>[-.63,.21].map(h=>at(e,s*(e.w+m),h)))))
 if(i%8===3||i===2){let [x,y,z]=at(a,w+s*.51,0);b(x,y-.54,z,.81,1.47,.81,.06);C('#c1ac91',S);b(x,y+.9,z,1,.19,1,.04);iron();p(x,y+1,z,.14,.35);lamp();p(x,y+1.35,z,.22,.62,.28,6);iron();p(x,y+1.97,z,.41,.38,.02,6)}
 }
 }
}
