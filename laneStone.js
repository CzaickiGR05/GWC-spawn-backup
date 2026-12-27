import {lane} from './ridgeDrive'
export function drive(g,{C,p,iron,lamp,box:b,S}){
 function at(a,w,h){return [a.x+w*a.u,a.h+h,a.z+w*a.v]}
 for(let i=1;i<lane.length;i++){
 let a=lane[i-1],q=lane[i];C('#706864','tarDC');g.quad(at(a,-a.w,.12),at(a,a.w,.12),at(q,q.w,.12),at(q,-q.w,.12))
 // Continuous stone bed below the crown, including the outside of bends.
 C('#574c46',S);g.hull([a,q].flatMap(e=>[-1,1].flatMap(s=>[at(e,s*(e.w+.32),.09),at(e,s*(e.w+.66),-1.72)])))
 for(let s of [-1,1]){
 let w=s*a.w,v=s*q.w;C(i%3?'#a49582':'#847c76',S);g.hull([a,q].flatMap(e=>[0,.38].flatMap(m=>[-.63,.21].map(h=>at(e,s*(e.w+m),h)))))
 if(i%8===3||i===2){let [x,y,z]=at(a,w+s*.51,0);b(x,y-.54,z,.81,1.47,.81,.06);C('#c1ac91',S);b(x,y+.9,z,1,.19,1,.04);iron();p(x,y+1,z,.14,.35);lamp();p(x,y+1.35,z,.22,.62,.28,6);iron();p(x,y+1.97,z,.41,.38,.02,6)}
 }
 }
}
